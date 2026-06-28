import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import API from "../services/api";

function TodoDetails() {

    const [searchParams] = useSearchParams();
    const [todo, setTodo] = useState(null);

    const id = searchParams.get("id");

    useEffect(() => {

        const getTodo = async () => {

            const res = await API.get(`/todos/${id}`);
            setTodo(res.data);

        };

        getTodo();

    }, []);

    if (!todo) {
        return <h2>Loading...</h2>;
    }

    return (

        <div style={{ padding: "20px" }}>

            <h1>Todo Details</h1>

            <h2>Title : {todo.title}</h2>

            <h3>
                Status :
                {todo.completed ? " Completed" : " Not Completed"}
            </h3>

            <Link to="/">
                <button>Back</button>
            </Link>

        </div>

    );

}

export default TodoDetails;