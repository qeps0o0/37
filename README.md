# Практическая работа 3.7

## Подготовка проекта к деплою и работа с Git

Проект представляет собой простое веб-приложение на Node.js, Express и PostgreSQL.

## Используемые технологии

- Node.js
- Express
- PostgreSQL
- dotenv
- Bootstrap
- Git / GitHub

## Установка

```bash
npm install
```

## Настройка переменных окружения

Создайте файл `.env` в корне проекта и укажите:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=deploy_db
DB_USER=postgres
DB_PASSWORD=ваш_пароль
PORT=3000
```

## Запуск

```bash
npm start
```

После запуска сайт будет доступен по адресу:

```text
http://localhost:3000
```

## Файлы проекта

- `server.js` — основной сервер
- `db.js` — подключение к PostgreSQL
- `.env.example` — пример переменных окружения
- `.gitignore` — список файлов, которые не загружаются в GitHub
- `public/` — статические файлы сайта
- `database.sql` — SQL-структура базы данных

## Git-команды

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin ссылка_на_репозиторий
git push -u origin main
```
