// index.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const rateLimit = require("express-rate-limit");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Чтение API-ключа из окружения
const API_KEY = process.env.API_KEY;

// CORS и парсинг
app.use(cors());
app.use(bodyParser.json());

// Ограничение скорости
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут
  max: 100, // максимум 100 запросов с одного IP за окно
  message: { message: "Too many requests, please try again later." },
});
app.use(limiter);

// Тестовые данные (могут быть из БД или файла)
const catalog = [
  { id: 1, name: "Товар 1", price: 100 },
  { id: 2, name: "Товар 2", price: 200 },
  { id: 3, name: "Товар 3", price: 300 },
  { id: 4, name: "Товар 4", price: 400 },
];

// Middleware проверки API-ключа
const checkApiKey = (req, res, next) => {
  const key = req.headers["x-api-key"];
  if (API_KEY && key && key === API_KEY) {
    return next();
  }
  res.status(403).json({ message: "Доступ запрещен" });
};

// Эндпоинт каталога
app.get("/api/catalog", checkApiKey, (req, res) => {
  res.json(catalog);
});

// Старт сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
