// server.js
const express = require("express");
const fetch = require("node-fetch"); // npm install node-fetch@2
const cors = require("cors");

const app = express();
const PORT = 3000;

// Разрешаем запросы с твоего фронтенда
app.use(
  cors({
    origin: "http://localhost:5173", // адрес твоего фронтенда
    credentials: true,
  }),
);

// Чтобы парсить JSON из тела запроса
app.use(express.json());

// Роут для логина
app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    // Проксируем запрос к dummyjson.com
    const response = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/refresh", async (req, res) => {
  try {
    const { refreshToken } = req.body;

    // Проксируем запрос к dummyjson.com
    const response = await fetch("https://dummyjson.com/auth/refresh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: refreshToken, expiresInMins: 30 }),
    });

    const data = await response.json();

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/product", async (req, res) => {

    const {page, filter, search} = req.query;

    console.log(search)

    try {
    const response = await fetch(
      `${search ? `https://dummyjson.com/products/search?q=${search}&limit=5` 
      : `https://dummyjson.com/products?limit=5&skip=${page * 5 - 5}&sortBy=${filter}`}`,
      {
        method: "GET",
      },
    );

    const data = await response.json();

    res.json(data);
  } catch (err) {
    console.error(err);
    alert("Упал dummyjson.com")
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
