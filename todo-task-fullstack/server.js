const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_KEY;
	
const TODO_FILE = path.join(__dirname, 'todos.json');

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const checkApiKey = (req, res, next) => {
  const apiKey = req.headers["x-api-key"];
  if (apiKey && apiKey === API_KEY) {
    next();
  } else {
   return res.status(403).json({ message: "Доступ запрещен: неверный API ключ!" });
  }
};

async function initializeTodosFile() {
	try {
		await fs.access(TODO_FILE);
	} catch (error) {
		// File doesn't exist, create it with empty array
		await fs.writeFile(TODO_FILE, JSON.stringify([], null, 2));
	}
}

async function readTodos() {
	try {
		const data = await fs.readFile(TODO_FILE, 'utf8');
		return JSON.parse(data);
	} catch (error) {
		console.error('Error reading todos:', error);
		return [];
	}
}

async function writeTodos(todos) {
	try {
		await fs.writeFile(TODO_FILE, JSON.stringify(todos, null, 2));
	} catch (error) {
		console.error('Error writing todos:', error);
		throw error;
	}
}

app.get('/api/todos', checkApiKey, async (req, res) => {
	try {
		const todos = await readTodos();
		res.json(todos);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch todos' });
	}
});

app.get('/api/todos/:id',checkApiKey, async (req, res) => {
	try {
		const todos = await readTodos();
		const todo = todos.find((t) => t.id === parseInt(req.params.id));

		if (!todo) {
			return res.status(404).json({ error: 'Todo not found' });
		}

		res.json(todo);
	} catch (error) {
		res.status(500).json({ error: 'Failed to fetch todo' });
	}
});

app.post('/api/todos',checkApiKey, async (req, res) => {
	try {
		const { title, description, completed = false } = req.body;

		if (!title) {
			return res.status(400).json({ error: 'Title is required' });
		}

		const todos = await readTodos();
		const newTodo = {
			id: todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1,
			title,
			description: description || '',
			completed,
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString(),
		};

		todos.push(newTodo);
		await writeTodos(todos);

		res.status(201).json(newTodo);
	} catch (error) {
		res.status(500).json({ error: 'Failed to create todo' });
	}
});

app.put('/api/todos/:id',checkApiKey, async (req, res) => {
	try {
		const { title, description, completed } = req.body;
		const todos = await readTodos();
		const todoIndex = todos.findIndex((t) => t.id === parseInt(req.params.id));

		if (todoIndex === -1) {
			return res.status(404).json({ error: 'Todo not found' });
		}

		// Update only provided fields
		const updatedTodo = {
			...todos[todoIndex],
			...(title !== undefined && { title }),
			...(description !== undefined && { description }),
			...(completed !== undefined && { completed }),
			updatedAt: new Date().toISOString(),
		};

		todos[todoIndex] = updatedTodo;
		await writeTodos(todos);

		res.json(updatedTodo);
	} catch (error) {
		res.status(500).json({ error: 'Failed to update todo' });
	}
});

// DELETE /api/todos/:id - Delete a todo
app.delete('/api/todos/:id',checkApiKey, async (req, res) => {
	try {
		const todos = await readTodos();
		const todoIndex = todos.findIndex((t) => t.id === parseInt(req.params.id));

		if (todoIndex === -1) {
			return res.status(404).json({ error: 'Todo not found' });
		}

		const deletedTodo = todos.splice(todoIndex, 1)[0];
		await writeTodos(todos);

		res.json(deletedTodo);
	} catch (error) {
		res.status(500).json({ error: 'Failed to delete todo' });
	}
});

// Start server
async function startServer() {
	await initializeTodosFile();
	app.listen(PORT, () => {
		console.log(`Server is running on http://localhost:${PORT}`);
		console.log(
			`API endpoints available at http://localhost:${PORT}/api/todos`,
		);
	});
}

startServer().catch(console.error);
