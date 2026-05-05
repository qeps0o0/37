require('dotenv').config();

const express = require('express');
const path = require('path');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Подключение статической папки
app.use(express.static(path.join(__dirname, 'public')));

// Инициализация таблицы для проверки работы приложения
async function initDatabase() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS messages (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            text TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
    `);

    const countResult = await pool.query('SELECT COUNT(*) FROM messages');

    if (Number(countResult.rows[0].count) === 0) {
        await pool.query(`
            INSERT INTO messages (name, text) VALUES
            ('Администратор', 'Проект подготовлен к деплою'),
            ('GitHub', 'Файл .gitignore исключает node_modules и .env'),
            ('Node.js', 'Порт берётся из переменной окружения PORT');
        `);
    }
}

// Главная страница
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Проверка состояния приложения
app.get('/api/status', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Сервер работает',
        port: PORT
    });
});

// Получение записей из базы данных
app.get('/api/messages', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM messages ORDER BY id');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка при получении данных' });
    }
});

// Добавление записи
app.post('/api/messages', async (req, res) => {
    const { name, text } = req.body;

    if (!name || !text) {
        return res.status(400).json({ error: 'Заполните все поля' });
    }

    try {
        const result = await pool.query(
            'INSERT INTO messages (name, text) VALUES ($1, $2) RETURNING *',
            [name, text]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка при добавлении данных' });
    }
});

// Запуск сервера
initDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Сервер запущен на http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Ошибка инициализации базы данных:', err);
    });
