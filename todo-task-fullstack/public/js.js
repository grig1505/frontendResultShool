const API_URL = '/api/todos';

const addTodoForm = document.getElementById('addTodoForm');
const todoTitle = document.getElementById('todoTitle');
const todoDescription = document.getElementById('todoDescription');
const todoContainer = document.getElementById('todoContainer');

document.addEventListener('DOMContentLoaded', function () {
    loadTodos();
    setupEventListeners();
});

function setupEventListeners() {
    addTodoForm.addEventListener('submit', handleAddTodo);
}

function renderTodos(todos) {
    // Очищаем контейнер
    todoContainer.innerHTML = '';

    if (todos.length === 0) {
        const emptyState = createEmptyState();
        todoContainer.appendChild(emptyState);
        return;
    }

    // Создаем элементы для каждой задачи
    todos.forEach(todo => {
        const todoElement = createTodoElement(todo);
        todoContainer.appendChild(todoElement);
    });
}

// Создание элемента пустого состояния
function createEmptyState() {
    const emptyDiv = document.createElement('div');
    emptyDiv.className = 'empty-state';

    const title = document.createElement('h3');
    title.textContent = 'Пока нет задач!';

    const description = document.createElement('p');
    description.textContent = 'Добавьте свою первую задачу, используя форму выше.';

    emptyDiv.appendChild(title);
    emptyDiv.appendChild(description);

    return emptyDiv;
}

// Создание элемента задачи
function createTodoElement(todo) {
    // Основной контейнер задачи
    const todoItem = document.createElement('div');
    todoItem.className = `todo-item ${todo.completed ? 'completed' : ''}`;
    todoItem.setAttribute('data-id', todo.id);

    // Заголовок задачи
    const todoHeader = document.createElement('div');
    todoHeader.className = 'todo-header';

    const todoTitleEl = document.createElement('h3');
    todoTitleEl.className = 'todo-title';
    todoTitleEl.textContent = todo.title;

    const statusBadge = document.createElement('span');
    statusBadge.className = `status-badge ${todo.completed ? 'status-completed' : 'status-pending'}`;
    statusBadge.textContent = todo.completed ? 'Выполнено' : 'В процессе';

    todoHeader.appendChild(todoTitleEl);
    todoHeader.appendChild(statusBadge);

    // Описание задачи (если есть)
    let todoDesc = null;
    if (todo.description) {
        todoDesc = document.createElement('p');
        todoDesc.className = 'todo-description';
        todoDesc.textContent = todo.description;
    }

    // Метаинформация и действия
    const todoMeta = document.createElement('div');
    todoMeta.className = 'todo-meta';

    const createdSpan = document.createElement('span');
    createdSpan.textContent = `Создано: ${formatDate(todo.createdAt)}`;

    const todoActions = document.createElement('div');
    todoActions.className = 'todo-actions';

    // Кнопка переключения статуса
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'btn btn-success';
    toggleBtn.textContent = todo.completed ? 'Отметить невыполненной' : 'Отметить выполненной';
    toggleBtn.onclick = () => toggleTodo(todo.id, !todo.completed);

    // Кнопка редактирования
    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-warning';
    editBtn.textContent = 'Редактировать';
    editBtn.onclick = () => editTodo(todo.id);

    // Кнопка удаления
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger';
    deleteBtn.textContent = 'Удалить';
    deleteBtn.onclick = () => deleteTodo(todo.id);

    todoActions.appendChild(toggleBtn);
    todoActions.appendChild(editBtn);
    todoActions.appendChild(deleteBtn);

    todoMeta.appendChild(createdSpan);
    todoMeta.appendChild(todoActions);

    // Собираем элемент
    todoItem.appendChild(todoHeader);
    if (todoDesc) {
        todoItem.appendChild(todoDesc);
    }
    todoItem.appendChild(todoMeta);

    return todoItem;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU') + ' ' + date.toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

function showError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error';
    errorDiv.textContent = message;
    todoContainer.prepend(errorDiv);
    setTimeout(() => errorDiv.remove(), 5000);
}


// ===============================================
// TODO: Реализуйте эти функции для работы с API
// ===============================================




/**
 * ЗАДАНИЕ: Реализуйте эту функцию
 * Загрузите все задачи с сервера и отобразите их
 * Выполните GET запрос на: /api/todos
 * При успехе: вызовите renderTodos(data) для отображения задач
 * При ошибке: вызовите showError('Не удалось загрузить задачи')
 */
function loadTodos() {
    // ЗАГЛУШКА - Студенты должны реализовать это
   // console.log('ЗАДАНИЕ: Реализуйте функцию loadTodos()');
  //  console.log('Подсказка: Используйте fetch() для GET запроса на', API_URL);
  //  console.log('Затем вызовите renderTodos() с полученными данными');
  fetch(API_URL)
.then(response => {
    if (!response.ok) {
        throw new Error('не ok');
    }
    return response.json();
})
.then(data => {
    renderTodos(data);
})
.catch(error => {
    console.error('Ошибка получения данных:', error);
    renderTodos([]); 
});
    // Временная заглушка для демонстрации работы интерфейса
   // setTimeout(() => {
    //    renderTodos([]);
   // }, 1000);
}




/**
 * Обработайте отправку формы для добавления новой задачи
 * Выполните POST запрос на: /api/todos
 * Отправьте: { title: string, description: string }
 * При успехе: очистите форму и перезагрузите задачи
 * При ошибке: покажите сообщение об ошибке
 */
function handleAddTodo(event) {
    event.preventDefault();

    const todoData = {
        title: todoTitle.value,
        description: todoDescription.value
    };

    fetch(API_URL, {
        method: 'POST',
        headers: {
        'Content-Type': 'application/json'
    },
         body: JSON.stringify(todoData)
    })
    .then(response => {
        if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return response.json(); 
    })
    .then(data => {
        //console.log('Добавленная задача:', data); 
        loadTodos();
        clearForm('addTodoForm');
    })
    .catch(error => {
        console.error('Ошибка при добавлении задачи:', error); 
    }); 

}



/**
 * Очистка формы
 * 
 */
function clearForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.value = '';
        });
    } else {
        console.error('Форма не найдена');
    }
}



/**
 * Переключите статус выполнения задачи
 * Выполните PUT запрос на: /api/todos/{id}
 * Отправьте: { completed: boolean }
 * При успехе: перезагрузите задачи
 * При ошибке: покажите сообщение об ошибке
 */
function toggleTodo(id, completed) {
    /* console.log('Параметры:', {
        id,
        completed
    });
    console.log('Подсказка: Используйте fetch() для PUT запроса на', API_URL + '/' + id);
    console.log('Затем вызовите loadTodos() для обновления списка'); */
    const url = `${API_URL}/${id}`;
    const data = {
        completed: completed
    };

    fetch(url, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Ошибка при обновлении задачи');
        }
        return response.json();
    })
    .then(() => {
        loadTodos(); // Reload the list of todos after successful update
    })
    .catch(error => {
        console.error('Произошла ошибка:', error);
        alert(`Ошибка: ${error.message}`);
    });
    //alert(`ЗАДАНИЕ: Реализуйте функцию toggleTodo для ${completed ? 'выполнения' : 'отмены выполнения'} задачи #${id}`);
}




/**
 * Удалите задачу
 * Выполните DELETE запрос на: /api/todos/{id}
 * При успехе: перезагрузите задачи
 * При ошибке: покажите сообщение об ошибке
 * Запросите подтверждение перед удалением
 */
function deleteTodo(id) {
    /* console.log('Параметр:', {
        id
    });
    console.log('Подсказка: Используйте confirm() для запроса подтверждения');
    console.log('Затем используйте fetch() для DELETE запроса на', API_URL + '/' + id);
    console.log('Затем вызовите loadTodos() для обновления списка');
    console.log('ЗАДАНИЕ: Реализуйте функцию deleteTodo()');
    */

    if (confirm('Вы уверены, что хотите удалить эту задачу?')) {
        fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка при удалении задачи');
            }
            return response.json();
        })
        .then(() => {
            loadTodos(); // Reload the list of todos after successful deletion
        })
        .catch(error => {
            console.error('Произошла ошибка:', error);
            alert(`Ошибка: ${error.message}`);
        });
    }
}




/**
 * Редактирование задачи (дополнительная функция)
 * Можете реализовать это через простой prompt или создать модальное окно
 * Выполните PUT запрос на: /api/todos/{id}
 * Отправьте: { title: string, description: string }
 * При успехе: перезагрузите задачи
 * При ошибке: покажите сообщение об ошибке
 */
function editTodo(id) {
    /* console.log('ЗАДАНИЕ: Реализуйте функцию editTodo()');
    console.log('Параметр:', {
        id
    });
    console.log('Подсказка: Используйте prompt() для получения новых значений или создайте модальное окно');
    console.log('Затем используйте fetch() для PUT запроса на', API_URL + '/' + id);
    console.log('Затем вызовите loadTodos() для обновления списка'); */

    const title = prompt('Введите новое название задачи:');
    const description = prompt('Введите новое описание задачи:');

    if (title && description) {
        fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка при редактировании задачи');
            }
            return response.json();
        })
        .then(() => {
            loadTodos();
        })
        .catch(error => {
            console.error('Произошла ошибка:', error);
            alert(`Ошибка: ${error.message}`);
        });
    } else {
        alert('Название и описание задачи обязательны для заполнения.');
    }


}