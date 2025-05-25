import React, { use, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../../../Provider/Context/AuthContext";


const Task = () => {

    const task = useLoaderData()


    const { _id, bidsCount: initialBidsCount = 0 } = task;
    const [bidsCount, setBidsCount] = useState(initialBidsCount);


    const handleBid = () => {
        fetch(`https://freelance-server-site.vercel.app/tasks/${_id}/bid`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
        })
            .then(res => res.json())
            .then(data => {
                if (data.modifiedCount > 0) {
                    setBidsCount(bidsCount + 1);
                }
            })

    };



    return (
        <div className="max-w-3xl mx-auto px-4 py-10">

            <h2 className="text-2xl font-bold mb-6">You bid for <span className='text-green-300'>{bidsCount} </span>opportunities.</h2>

            <div className="bg-base-100 dark:bg-gray-700 shadow-lg border dark:border-none border-base-300 rounded-lg p-6">
                <h2 className="text-3xl font-bold mb-4">{task.title}</h2>
                <p className="badge badge-secondary mb-2">{task.category}</p>

                <p className="mt-4 text-gray-700 dark:text-gray-200">
                    <span className="font-semibold">Description:</span> <br />
                    {task.description}
                </p>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm dark:text-gray-300 text-gray-600">
                    <div>
                        <span className="font-medium">Deadline:</span> {task.deadline}
                    </div>
                    <div>
                        <span className="font-medium">Budget:</span> ${task.budget}
                    </div>
                    <div>
                        <span className="font-medium">Posted By:</span> {task.name}
                    </div>
                    <div>
                        <span className="font-medium">Email:</span> {task.email}
                    </div>
                </div>

                <div className="mt-6 flex justify-between items-center">
                    <Link to="/browseetask" className="btn btn-outline btn-sm">
                        ← Back to Browse
                    </Link>

                    <button onClick={handleBid} className="btn btn-primary btn-sm">Bid Now</button> {/* Optional action */}
                </div>
            </div>
        </div>
    );
};

export default Task;
