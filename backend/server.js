const express = require("express");
const cors = require("cors");
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = 5000;
const FILE = "./data/todos.json";

app.use(cors());
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.send("Todo Backend Running");
});

// Get All Todos
app.get("/todos", (req, res) => {
    const data = fs.readFileSync(FILE, "utf8");
    const todos = JSON.parse(data);
    res.json(todos);
});

// Get Single Todo
app.get("/todos/:id", (req, res) => {
    const data = fs.readFileSync(FILE, "utf8");
    const todos = JSON.parse(data);

    const todo = todos.find(t => t.id === req.params.id);

    if (!todo) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    res.json(todo);
});

// Add Todo
app.post("/todos", (req, res) => {
    const data = fs.readFileSync(FILE, "utf8");
    const todos = JSON.parse(data);

    const newTodo = {
        id: uuidv4(),
        title: req.body.title,
        completed: false
    };

    todos.push(newTodo);

    fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));

    res.status(201).json(newTodo);
});

// Update Todo
app.put("/todos/:id", (req, res) => {
    const data = fs.readFileSync(FILE, "utf8");
    let todos = JSON.parse(data);

    const index = todos.findIndex(t => t.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            message: "Todo not found"
        });
    }

    todos[index] = {
        ...todos[index],
        ...req.body
    };

    fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));

    res.json(todos[index]);
});

// Delete Todo
app.delete("/todos/:id", (req, res) => {
    const data = fs.readFileSync(FILE, "utf8");
    let todos = JSON.parse(data);

    todos = todos.filter(t => t.id !== req.params.id);

    fs.writeFileSync(FILE, JSON.stringify(todos, null, 2));

    res.json({
        message: "Todo deleted successfully"
    });
});

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

