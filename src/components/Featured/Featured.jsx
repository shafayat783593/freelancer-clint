import React, { useEffect, useState } from 'react';

const Featured = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/recent-tasks') // Use your actual backend URL
            .then(res => res.json())
            .then(data => setTasks(data))
            .catch(err => console.error('Error fetching recent tasks:', err));
    }, []);

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold mb-6 text-center">Upcoming Deadlines</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tasks.map(task => (
                    <div key={task._id} className="border p-4 rounded shadow-md bg-white">
                        <h3 className="text-xl font-bold">{task.title}</h3>
                        <p className="text-gray-700">{task.description}</p>
                        <p className="text-sm text-gray-600">Deadline: {task.deadline}</p>
                        <p className="text-sm text-gray-600">Budget: ${task.budget}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Featured;
