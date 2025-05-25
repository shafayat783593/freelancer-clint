import React, { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";

const BrowseTask = () => {
    const Alltask = useLoaderData()




    return (
        <div className="max-w-6xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold mb-8 text-center">Browse Tasks</h2>

            
                {
                Alltask.length === 0 ? (<p className="text-gray-500  font-bold text-center">You haven't posted any tasks yet.</p>)
                        : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                          {
                            Alltask.map((task) => (

                                <div
                                    key={task._id}
                                    className="card bg-base-100 dark:bg-gray-700 dark:border-gray-600 shadow-md border border-base-300"
                                >
                                    <div className="card-body">
                                        <h3 className="text-xl font-semibold">{task.title}</h3>
                                        <p className="text-sm text-gray-500">{task.category}</p>
                                        <p className="mt-2 line-clamp-3">{task.description}</p>
                                        <p className="text-sm mt-2">
                                            <span className="font-medium">Deadline:</span> {task.deadline}
                                        </p>
                                        <p className="text-sm">
                                            <span className="font-medium">Budget:</span> ${task.budget}
                                        </p>

                                        <div className="card-actions justify-end mt-4">
                                            <Link to={`/task/${task._id}`}>
                                                <button className="btn btn-outline dark:text-white btn-primary btn-sm">
                                                    See Details
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                          }
                        </div>
                        )
                }



        

            {Alltask.length === 0 && (
                <p className="text-center mt-10 text-gray-500">No tasks found.</p>
            )}
        </div>
    );
};

export default BrowseTask;
