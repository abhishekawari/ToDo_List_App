Todo List App

A full-stack To-Do List application built using React, Node.js, Express.js, and MongoDB.

Live Demo

["View Live Website" ((https://to-do-list-jbwzrcpjp-abhishek-awari.vercel.app))]

Features

- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks
- Mark tasks as Completed
- View Pending tasks
- Search tasks
- Store tasks in MongoDB
- Data remains saved after refreshing the page

Technologies Used

Frontend

- React.js
- Vite
- CSS
- Axios

Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

Project Structure

Todo_List_App/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── services/
│   │   └── taskService.js
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md

Installation and Setup

1. Clone Repository

git clone [ https://github.com/abhishekawari/ToDo_List_App.git]
cd Todo_List_App

2. Backend Setup

cd backend
npm install

Create a ".env" file inside the backend folder:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Start the backend:

npm start

3. Frontend Setup

Open another terminal:

cd frontend
npm install
npm run dev

API Endpoints

Method| Endpoint| Description
GET| /api/tasks| Get all tasks
GET| /api/tasks/:id| Get task by ID
POST| /api/tasks| Create a task
PUT| /api/tasks/:id| Update a task
DELETE| /api/tasks/:id| Delete a task

Deployment

- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

Author

Abhishek Awari