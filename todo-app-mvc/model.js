export function TodoModel() {
	console.log('TODO MODEL INITIATED');

	const tasks = [
		{
			id: '1',
			title: 'задача 1',
			isCompleted: false,
		},
		{
			id: '2',
			title: 'Задача 2',
			isCompleted: false,
		}
	];

	function getTodos() {
		return tasks;
	}

	function getTodo(id) {
		if (!id) {
			return null;
		}

		let task = null;

		for (let i = 0; i <= tasks.length; i++) {
			if (tasks[i]?.id === id) {
				task = tasks[i];
				break;
			}
		}

		return task;
	}

	function createTodo(title = '') {
		return {
			id: String(new Date().getTime()),
			title: title,
			isCompleted: false,
		};
	}

	function validateTodo(title) {
		if (title.length < 3) {
			console.error('Введен меньше 3 символов');
			return false;
		}

		if (title.length > 30) {
			console.error('Введено больше 30 символов');
			return false;
		}

		if (title === '') {
			console.error('Введено пустое значение');

			return false;
		}

		return true;
	}

	function addTodo(title = '') {
		if (validateTodo(title) === true) {
			getTodos().push(createTodo(title));
		}
		return tasks;
	}

	function deleteTodo(id) {
		const index = tasks.findIndex((task) => task.id === id);
		if (index !== -1) {
			tasks.splice(index, 1);
		}
		return tasks;
	}

	function editTodo(id, newTitle) {
		getTodo(id).title = newTitle;
		return tasks;
	}

	function completeTodo(id) {
		getTodo(id).isCompleted = !getTodo(id).isCompleted;
		return tasks;
	}

	function getCompletedTodos() {
		return tasks.filter((task) => {
			return task.isCompleted === true;
		});
	}

	return {
		getTodos,
		addTodo,
		getTodo,
		deleteTodo,
	};
}
