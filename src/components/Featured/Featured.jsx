import React, { useEffect, useState } from 'react';

const FeaturedTasks = () => {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        fetch('https://freelance-server-site.vercel.app/addTask/find')
            .then(res => res.json())
            .then(data => setTasks(data))

    }, []);

    return (
        <section className="my-10 px-4">
            <h2 className="text-3xl font-bold mb-6 text-center">Featured Tasks</h2>




            {
                tasks.length === 0 ? (
                    <p className=" text-gray-500  font-bold text-center  ">You haven't posted any tasks yet.</p>
                ) : (

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {
                            tasks.map(task => (
                                <div key={task._id} className="bg-white p-6 rounded-lg shadow-md dark:bg-gray-700">
                                    <h3 className="text-xl font-semibold dark:text-gray-200">{task.title}</h3>
                                    <p className="text-gray-600 mt-2 dark:text-gray-400">{task.description}</p>
                                    <p className="mt-2 text-sm dark:text-gray-400">Budget: ${task.budget}</p>
                                    <p className="text-sm dark:text-gray-400">Deadline: {task.deadline}</p>
                                </div>
                            ))
                        }
                    </div>
                )

            }


        </section>
    );
};

export default FeaturedTasks;
