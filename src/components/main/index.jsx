import "./style.css"
import React, { useState, useEffect } from "react";
import tickIcon from "../../assets/tick.svg"
import emptyIcon from "../../assets/empty.svg"
import deleteIcon from "../../assets/trash.svg"

function Main() {
    const [task, setTask] = useState("");            // Store input value
    const [tasks, setTasks] = useState([]);         // Store the list of tasks
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        const savedTasks = localStorage.getItem("tasks");
        if (savedTasks) {
            setTasks(JSON.parse(savedTasks));
        }
    }, []);

    // Save tasks to localStorage whenever tasks change
    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function Addtask() {
        if (task.trim() !== "") {
            const newTask = {
                id: Date.now(),
                text: task.trim(),
                done: false,
            };
            // Add task as object with done initially false
            setTasks([...tasks, newTask]);
            setTask("");
        }
    }

    function toggleDone(id) {
        const newTasks = tasks.map(task =>
            task.id === id ? { ...task, done: !task.done } : task
        );
        setTasks(newTasks);
    }

    function deleteTask(id) {
        const newTasks = tasks.filter(task => task.id !== id);
        setTasks(newTasks);
    }

    const filteredTasks = showAll ? tasks : [];

    return (
        <div className="top">
            <div className="inner">
                <h1>To-Do-List</h1>
                <div className="inside">
                    <input type="text" className="input" placeholder="Add a new task" value={task}
                        onChange={(e) => setTask(e.target.value)} />
                    <button className="button" onClick={Addtask}>Add</button>
                    <div >
                        <button className="all" onClick={() => setShowAll(!showAll)}>
                            {showAll ? "Hide" : "All"}
                        </button>
                    </div>
                    <br />

                    {showAll &&
                        filteredTasks.map(({ id, text, done }) => (
                            <div key={id} className="task-row">
                                <input
                                    type="text" className={`text ${done ? "done" : ""}`} 
                                    value={text} />
                                <img
                                    src={done ? tickIcon : emptyIcon}
                                    alt={done ? "Done" : "Not done"}
                                    className="tick-icon" onClick={() => toggleDone(id)} />

                                < img
                                    src={deleteIcon}
                                    alt="Delete task"
                                    className="delete-icon" onClick={() => deleteTask(id)} />
                            </div>
                        ))}
                </div>
            </div>
        </div>
    )
}

export default Main

