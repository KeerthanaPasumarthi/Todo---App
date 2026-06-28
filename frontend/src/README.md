# 🌸 Todo Application
## Project Description
This is a Full Stack Todo Application developed using React for the frontend and Node.js with Express.js for the backend. The application allows users to add, edit, delete, and view todos. All todo data is stored in a JSON file.

## Features
- Add a new todo
- Edit an existing todo
- Delete a todo
- View all todos
- View details of a single todo
- Data is stored in todos.json
- Simple pastel-themed user interface

## Technologies Used
### Frontend
- React
- React Router DOM
- Axios
- CSS
- Vite

### Backend
- Node.js
- Express.js
- UUID
- CORS
- File System (fs)
## Folder Structure
TODO-APP
│
├── backend
│   ├── data
│   │   └── todos.json
│   ├── server.js
│   └── package.json
│
├── frontend
│   ├── src
│   │   ├── pages
│   │   │   ├── Home.jsx
│   │   │   ├── Home.css
│   │   │   ├── TodoDetails.jsx
│   │   │   └── TodoDetails.css
│   │   ├── services
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
│
└── README.md
## Backend Setup

Open the backend folder and run:

bash
cd backend
npm install
npm start

Backend runs on:
http://localhost:5000

## Frontend Setup
Open the frontend folder and run:

bash
cd frontend
npm install
npm run dev

Frontend runs on:
http://localhost:5173

## API Endpoints
### Get All Todos
GET /todos
### Get Single Todo
GET /todos/:id

### Add Todo
POST /todos
### Update Todo
PUT /todos/:id
### Delete Todo
DELETE /todos/:id

## Functionalities

- Display all todos
- Add a new todo
- Update an existing todo
- Delete a todo
- View a single todo on a separate page
- Data persists using a JSON file
- Responsive and simple pastel-themed interface

---

## Author

**Pasumarthi Keerthana**