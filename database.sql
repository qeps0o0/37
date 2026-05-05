CREATE DATABASE deploy_db;

-- После создания базы подключитесь к deploy_db и выполните:

CREATE TABLE IF NOT EXISTS messages (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    text TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO messages (name, text) VALUES
('Администратор', 'Проект подготовлен к деплою'),
('GitHub', 'Файл .gitignore исключает node_modules и .env'),
('Node.js', 'Порт берётся из переменной окружения PORT');
