import React, { useState } from 'react';
import { useLoaderData } from 'react-router';


const TaskDetails = () => {
    const task = useLoaderData();
    const { _id, title, description, budget, deadline, bidsCount: initialBidsCount = 0 } = task;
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
        <div className="max-w-4xl mx-auto px-4 py-10">
            <h2 className="text-2xl font-bold mb-6">You bid for <span className='text-green-300'>{bidsCount} </span>opportunities.</h2>

            <div className="bg-white p-6 shadow-md rounded-lg">
                <h3 className="text-xl font-semibold mb-2">{title}</h3>
                <p className="text-gray-700 mb-2">{description}</p>
                <p className="text-gray-600 mb-1">Budget: ${budget}</p>
                <p className="text-gray-600 mb-4">Deadline: {deadline}</p>

                <button
                    onClick={handleBid}
                    className="btn btn-outline btn-primary"
                >
                    Place Bid
                </button>
            </div>
        </div>
    );
};

export default TaskDetails;
