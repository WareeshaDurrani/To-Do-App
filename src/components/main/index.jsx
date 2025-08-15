import "./style.css"
import React, { useState } from "react";
import tickIcon from "../../assets/tick.svg"
import emptyIcon from "../../assets/empty.svg"
import deleteIcon from "../../assets/trash.svg"

function Main() {
    const [task, setTask] = useState("");            // Store input value
    const [tasks, setTasks] = useState([]);         // Store the list of tasks
    const [showAll, setShowAll] = useState(false);

    function Addtask() {
        if (task.trim() !== "") {
            // Add task as object with done initially false
            setTasks([...tasks, { text: task.trim(), done: false }]);
            setTask("");
        }
    }

    function toggleDone(index) {
        const newTasks = [...tasks];
        newTasks[index].done = !newTasks[index].done;
        setTasks(newTasks);
    }

    function deleteTask(index) {
        const newTasks = [...tasks];
        newTasks.splice(index, 1);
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
                        <button className="all" onClick={() => setShowAll("All")}>All</button>
                    </div>
                    <br />

                    {showAll &&
                        filteredTasks.map(({ text, done }, index) => (
                            <div key={index} className="task-row">
                                <input
                                    type="text" className={`text ${done ? "done" : ""}`} value={text} />
                                <img
                                    src={done ? tickIcon : emptyIcon}
                                    alt={done ? "Done" : "Not done"}
                                    className="tick-icon" onClick={() => toggleDone(index)} />
                                    
                                < img
                                    src={deleteIcon}
                                    alt="Delete task"
                                    className="delete-icon" onClick={() => deleteTask(index)} />
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Main

