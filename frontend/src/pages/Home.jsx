import "./Home.css";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Home() {

    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");
    const [editId, setEditId] = useState(null);

    const getTodos = async () => {
        const res = await API.get("/todos");
        setTodos(res.data);
    };

    const addTodo = async () => {

        if (title.trim() === "") {
            alert("Please enter a todo");
            return;
        }

        if (editId) {

            await API.put(`/todos/${editId}`, {
                title: title
            });

            setEditId(null);

        } else {

            await API.post("/todos", {
                title: title
            });

        }

        setTitle("");

        getTodos();
    };

    const deleteTodo = async (id) => {

        await API.delete(`/todos/${id}`);

        getTodos();
    };

    const editTodo = (todo) => {

        setTitle(todo.title);
        setEditId(todo.id);

    };

    useEffect(() => {
        getTodos();
    }, []);

    return (
        <div className="container">

            <h1 className="title">🌸 My Todo List 🌸</h1>

            <div className="input-section">
    <input
        type="text"
        placeholder="Enter Todo"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
    />

    <button onClick={addTodo}>
        {editId ? "Update" : "Add"}
    </button>
</div>

            <hr />

            {todos.map((todo) => (

                <div key={todo.id} className="todo-card">

                    <h3>{todo.title}</h3>

                    <button onClick={() => editTodo(todo)}>
                        Edit
                    </button>

                    {" "}

                    <button onClick={() => deleteTodo(todo.id)}>
                        Delete
                    </button>

                    {" "}

                    <Link to={`/todo?id=${todo.id}`}>
                        <button>
                            View
                        </button>
                    </Link>

                </div>

            ))}

        </div>
    );
}

export default Home;