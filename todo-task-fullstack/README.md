# Todo List REST API

Простое приложение для управления списком дел с REST API на Node.js/Express и фронтендом на чистом JavaScript.

## Описание

Этот проект создан для обучения студентов работе с REST API. Бэкенд полностью реализован, студентам нужно реализовать функции для взаимодействия с API на фронтенде.

## Особенности

- ✅ Полнофункциональный REST API (CRUD операции)
- ✅ Современный и адаптивный интерфейс
- ✅ Использование `document.createElement()` для создания элементов
- ✅ Данные сохраняются в JSON файл
- ✅ Поддержка CORS
- ✅ Русскоязычный интерфейс
- ✅ Подробные инструкции для студентов

## API Endpoints

- `GET /api/todos` - Получить все задачи
- `GET /api/todos/:id` - Получить задачу по ID
- `POST /api/todos` - Создать новую задачу
- `PUT /api/todos/:id` - Обновить задачу
- `DELETE /api/todos/:id` - Удалить задачу

## Быстрый старт

1. Установите зависимости:
   ```bash
   npm install
   ```

2. Запустите сервер:
   ```bash
   npm start
   ```

3. Откройте http://localhost:3000 в браузере

## Для студентов

Смотрите файл `INSTRUCTIONS.md` для подробных инструкций по выполнению заданий.

### Функции для реализации:

1. **`loadTodos()`** - Загрузка и отображение всех задач
2. **`handleAddTodo(event)`** - Создание новой задачи
3. **`toggleTodo(id, completed)`** - Переключение статуса выполнения
4. **`deleteTodo(id)`** - Удаление задачи
5. **`editTodo(id)`** - Редактирование задачи (дополнительно)
4. **`deleteTodo(id)`** - Delete a todo
5. **`editTodo(id)`** - Edit a todo (bonus)

### API Request Examples:

The HTML file includes detailed examples of how to make each type of request using the `fetch()` API.

### Data Structure:

Each todo has the following structure:
```javascript
{
  "id": 1,
  "title": "Learn JavaScript",
  "description": "Study async/await and fetch API",
  "completed": false,
  "createdAt": "2025-06-18T10:30:00.000Z",
  "updatedAt": "2025-06-18T10:30:00.000Z"
}
```

### Request/Response Examples:

**GET /api/todos**
```
Response: Array of todo objects
```

**POST /api/todos**
```javascript
Request Body:
{
  "title": "New Task",
  "description": "Optional description"
}

Response: Created todo object
```

**PUT /api/todos/1**
```javascript
Request Body:
{
  "completed": true
}
// or
{
  "title": "Updated title",
  "description": "Updated description"
}

Response: Updated todo object
```

**DELETE /api/todos/1**
```
Response: Deleted todo object
```

## Learning Objectives

By completing this exercise, students will learn:
- How to make HTTP requests using the Fetch API
- Understanding of REST API conventions
- Working with JSON data
- Handling asynchronous operations
- Error handling in JavaScript
- DOM manipulation

## Tips for Students

1. Start with the `loadTodos()` function - it's the simplest
2. Use browser developer tools to debug network requests
3. Check the console for helpful hints and error messages
4. The examples in the HTML comments show exactly how to make each request
5. Don't forget to handle errors and show user feedback

## File Structure

```
todo-backend/
├── server.js          # Express server with REST API
├── package.json       # Dependencies and scripts
├── todos.json         # JSON file database
├── public/
│   └── index.html     # Frontend with student exercises
└── README.md          # This file
```

## CORS Configuration

The server is configured to allow all requests from anywhere (`cors()` middleware), so students don't need to worry about CORS issues.

Happy coding! 🚀





