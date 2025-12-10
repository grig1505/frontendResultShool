import { TodoModel } from './model.js';
import { TodoView } from './view.js';

export function TodoController() {
	const model = TodoModel();
	const view = TodoView();

	function init() {
		console.log('TODO CONTROLLER INITIATED');
		// Рендерим все задачи
		renderAllTodos();
		// Привязываем события
		bindEvents();
	}

	function renderAllTodos() {
		view.clearTodoList();
		view.renderTodos(model.getTodos());
	}

	function handleListClick(event) {
		if (event.target.classList.contains('delete-btn')) {
			handleDeleteTodo(event.target.dataset.id);
		}
	}

	function bindEvents() {
		// Привязываем событие на кнопку добавления задачи

		const button = view.getTodoButton();
		const input = view.getTodoInput();
		const todoList = view.getTodoList();
		if (todoList) {
			todoList.addEventListener('click', handleListClick);
		}

		if (button && input) {
			button.addEventListener('click', handleAddTodo);
		}
	}

	function handleAddTodo() {
		const input = view.getTodoInput();
		const text = input.value.trim();

		model.addTodo(text);

		input.value = '';
		renderAllTodos();
	}

	function handleDeleteTodo(id) {
		model.deleteTodo(id);
		renderAllTodos();
	}

	// Возможность расширения:
	// function handleEditTodo(id, newTitle) { ... }
	// function handleCompleteToggle(id) { ... }

	return {
		init,
	};
}