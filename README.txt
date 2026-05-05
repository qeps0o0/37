Практическая работа №3.7
«Подготовка проекта к деплою и работа с Git»

Перед запуском:
1. Создайте базу deploy_db в pgAdmin.
2. Выполните SQL из database.sql.
3. Создайте файл .env на основе .env.example.
4. Укажите свой пароль от PostgreSQL.

Запуск:
1. Откройте папку praktika_3_7_deploy_git в терминале.
2. Выполните:
   npm install
3. Запустите:
   npm start
   или:
   node server.js
4. Откройте:
   http://localhost:3000

Файлы:
- .env.example — пример настроек;
- .gitignore — исключает node_modules и .env;
- README.md — описание проекта для GitHub;
- server.js — сервер;
- db.js — подключение к PostgreSQL;
- database.sql — структура базы данных.

Git-команды:
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin ссылка_на_репозиторий
git push -u origin main

Важно:
Файл .env не включён в архив, так как содержит пароль.
Папка node_modules также не включена, её нужно восстановить командой npm install.
