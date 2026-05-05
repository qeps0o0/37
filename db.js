const { Pool } = require('pg');

// Подключение к PostgreSQL через переменные окружения.
// Значения берутся из файла .env при локальном запуске
// или из настроек сервера при деплое.
const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: process.env.DB_SSL === 'true'
        ? { rejectUnauthorized: false }
        : false
});

// Проверка подключения
pool.connect((err, client, release) => {
    if (err) {
        console.error('Ошибка подключения к PostgreSQL:', err.stack);
    } else {
        console.log('Подключено к PostgreSQL');
        release();
    }
});

module.exports = pool;
