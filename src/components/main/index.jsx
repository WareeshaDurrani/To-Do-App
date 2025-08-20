import "./style.css"
import React, { useState, useEffect } from "react";
import tickIcon from "../../assets/tick.svg"
import emptyIcon from "../../assets/empty.svg"
import deleteIcon from "../../assets/trash.svg"

function Main() {
    const [task, setTask] = useState("");             // Store input value
    const [allTasks, setAllTasks] = useState([]);       // Store all tasks including deleted ones
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        const savedTasks = localStorage.getItem("allTasks");
        if (savedTasks) {
            setAllTasks(JSON.parse(savedTasks));
        }
    }, []);

    // Save all tasks permanently to localStorage
    useEffect(() => {
        localStorage.setItem("allTasks", JSON.stringify(allTasks));
    }, [allTasks]);

    function Addtask() {
        if (task.trim() !== "") {
            const newTask = {
                id: Date.now(),
                text: task.trim(),
                done: false,
                removed: false,  // track if user deleted this from visible list
            };
            setAllTasks([...allTasks, newTask]);
            setTask("");
        }
    }

    function toggleDone(id) {
        const newTasks = allTasks.map(task =>
            task.id === id ? { ...task, done: !task.done } : task
        );
        setAllTasks(newTasks);
    }

    // Mark task as removed instead of deleting permanently
    function deleteTask(id) {
        const newTasks = allTasks.map(task =>
            task.id === id ? { ...task, removed: true } : task
        );
        setAllTasks(newTasks);
    }

    // Show tasks which are not marked as removed
    const filteredTasks = showAll ? allTasks.filter(task => !task.removed) : [];

    return (
        <div className="top">
            <div className="inner">
                <h1>To-Do-List</h1>
                <div className="inside">
                    <input
                        type="text"
                        className="input"
                        placeholder="Add a new task"
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                    />
                    <button className="button" onClick={Addtask}>Add</button>
                    <div>
                        <button className="all" onClick={() => setShowAll(!showAll)}>
                            {showAll ? "Hide" : "All"}
                        </button>
                    </div>
                    <br />

                    {showAll &&
                        filteredTasks.map(({ id, text, done }) => (
                            <div key={id} className="task-row">
                                <input
                                    type="text"
                                    className={`text ${done ? "done" : ""}`}
                                    value={text}
                                    readOnly
                                />
                                <img
                                    src={done ? tickIcon : emptyIcon}
                                    alt={done ? "Done" : "Not done"}
                                    className="tick-icon"
                                    onClick={() => toggleDone(id)}
                                />
                                <img
                                    src={deleteIcon}
                                    alt="Delete task"
                                    className="delete-icon"
                                    onClick={() => deleteTask(id)}
                                />
                            </div>
                        ))}
                </div>
            </div>
        </div>
    )
}

export default Main;
