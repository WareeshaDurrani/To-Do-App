import "./style.css"
import React, { useState } from "react";

function Main() {
    const [task, setTask] = useState("");      // to store current input value
    const [tasks, setTasks] = useState([]);    // to store the list of tasks
    const [showAll, setShowAll] = useState(false);

    function Addtask() {
        if (task.trim() !== "") {
            setTasks([...tasks, task.trim()]);
            setTask("");  // clear input
        }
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
                        filteredTasks.map((t, index) => (
                            <input type="text" className="type" value={t} />
                        ))}
                </div>
            </div>
        </div>
    )
}

export default Main
