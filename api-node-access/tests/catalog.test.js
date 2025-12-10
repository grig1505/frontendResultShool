const request = require("supertest");
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

// Быстрый минимальный сервер для тестов
function createApp(apiKey) {
  const app = express();
  app.use(cors());
  app.use(bodyParser.json());

  const catalog = [
    { id: 1, name: "Товар 1", price: 100 },
    { id: 2, name: "Товар 2", price: 200 },
  ];

  const checkApiKey = (req, res, next) => {
    const key = req.headers["x-api-key"];
    if (key && key === apiKey) {
      return next();
    }
    res.status(403).json({ message: "Доступ запрещен: неверный API-ключ." });
  };

  app.get("/api/catalog", checkApiKey, (req, res) => {
    res.json(catalog);
  });

  return app;
}

describe("GET /api/catalog", () => {
  const validKey = "valid_key";
  const app = createApp(validKey);

  test("должен возвращать каталог при правильном ключе", async () => {
    const res = await request(app)
      .get("/api/catalog")
      .set("x-api-key", validKey);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test("должен возвращать 403 при неверном ключе", async () => {
    const res = await request(app)
      .get("/api/catalog")
      .set("x-api-key", "wrong_key");
    expect(res.statusCode).toBe(403);
  });

  test("должен возвращать 403 если ключ не передан", async () => {
    const res = await request(app).get("/api/catalog");
    expect(res.statusCode).toBe(403);
  });
});
