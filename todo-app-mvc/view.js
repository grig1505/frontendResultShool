export function TodoView() {
	console.log('TODO VIEW INITIATED');

	function getTodoList() {
		const todoList = document.getElementById('tasks-list');

		return todoList;
	}

	function getTodoInput() {
		const todoInput = document.getElementById('input');
		return todoInput;
	}

	function getTodoButton() {
		const todoButton = document.getElementById('button');
		return todoButton;
	}

	function clearTodoList() {
		const list = getTodoList();
		list.innerHTML = '';
		return list;
	}

	function renderTodos(tasks) {
		const todoList = document.getElementById('tasks-list');

		tasks.forEach((task) => {
			const todoItem = createTodoItem(todoList,task);
		});
	}

	function createTodoItem(mainconteiner,task) {
	/* 	const todoItem = document.createElement('li');
		todoItem.className = 'task';
		todoItem.dataset.id = task.id;

		const text = document.createElement('span');
		text.innerText = task.title;

		const deleteBtn = document.createElement('button');
		deleteBtn.className = 'delete-btn';
		deleteBtn.innerText = '×';
		deleteBtn.dataset.id = task.id;
		deleteBtn.title = 'Удалить задачу';
*/
		const res = mainconteiner.innerHTML +=`<div class="task-item" data-task-id="${task.id}">
		<div class="task-item__main-container">
			<div class="task-item__main-content">
				<form class="checkbox-form">
					<input class="checkbox-form__checkbox" type="checkbox" id="task-${task.id}">
					<label for="task-${task.id}"></label>
				</form>
				<span class="task-item__text">
				 ${task.title}
				</span>
			</div>
			<button class="task-item__delete-button default-button delete-button" modal-id="${task.id}">
				Удалить
			</button>
			
			<div class="modal-overlay modal-overlay_hidden">
				<div class="delete-modal">
					<h3 class="delete-modal__question">
						Вы действительно хотите удалить эту задачу?
					</h3>
					<div class="delete-modal__buttons">
						<button class="delete-modal__button delete-modal__cancel-button">
							Отмена
						</button>
						<button class="delete-modal__button delete-modal__confirm-button" modal-id="${task.id}">
							Удалить
						</button>
					</div>
				</div>
			</div>
	
		</div>
	</div>`;
	return res;
	}

	return {
		getTodoList,
		renderTodos,
		createTodoItem,
		getTodoInput,
		getTodoButton,
		clearTodoList,
	};
}
