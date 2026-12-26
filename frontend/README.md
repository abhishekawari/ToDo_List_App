Todo List App

Live Demo

"Open Todo List App" (PASTE_YOUR_VERCEL_URL_HERE)

About

A full-stack To-Do List application built using React, Node.js, Express.js, and MongoDB.

Features

- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as Completed
- View Pending tasks
- Search tasks
- Data stored in MongoDB

Technologies Used

- React.js
- Vite
- CSS
- Node.js
- Express.js
- MongoDB
- Mongoose
- Axios

Project Structure

Todo_List_App/
├── frontend/
│   ├── src/
│   └── package.json
└── backend/
    ├── config/
    ├── controllers/
    ├── models/
    ├── routes/
    ├── services/
    ├── server.js
    └── package.json

How to Run Locally

Backend

cd backend
npm install

Create a ".env" file inside the backend folder:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Start backend:

npm start

Frontend

cd frontend
npm install
npm run dev

API Endpoints

Method| Endpoint| Description
GET| /api/tasks| Get all tasks
GET| /api/tasks/:id| Get task by ID
POST| /api/tasks| Create task
PUT| /api/tasks/:id| Update task
DELETE| /api/tasks/:id| Delete task

Author

Abhishek Awari