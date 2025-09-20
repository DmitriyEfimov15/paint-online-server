# 🎨 Paint-Online

**Paint-Online** — веб-приложение для совместного рисования в реальном времени.  
Пользователи подключаются к общему холсту, и все действия мгновенно синхронизируются между клиентами через WebSocket.

---

## 🚀 Стек технологий

**Frontend**
- Vite
- React + TypeScript
- Redux Toolkit
- WebSocket

**Backend**
- NestJS
- WebSocket

---

## ✨ Возможности
- Совместное рисование в реальном времени
- Поддержка множества одновременных пользователей
- Мгновенная синхронизация
- Подключение новых пользователей без потери текущего контекста

---

## 📁 Репозитории
- Backend: https://github.com/DmitriyEfimov15/paint-online-server  
- Frontend: https://github.com/DmitriyEfimov15/paint-online-client

---

## ⚙ Установка и запуск (Backend)

> Пример для локальной разработки. Предполагается, что у вас установлен Node.js и npm/yarn.

1. Клонировать репозиторий:
```bash
git clone https://github.com/DmitriyEfimov15/paint-online-server.git
cd paint-online-server
```

2. Установить зависимости:
```bash
npm install
# или
yarn
```

3. Создать в корне проекта .env.development.local файл и заполнить в соответствии с .env.example

4. Запустить проект
```bash
npm run start:dev
```

5. Запустить client проекта