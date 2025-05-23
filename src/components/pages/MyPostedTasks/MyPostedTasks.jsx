import React, { use, useContext, useEffect, useState } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../../../Provider/Context/AuthContext";
import { Link, useLoaderData } from "react-router";

const MyPostedTasks = () => {


    const { user } = use(AuthContext); // ✅ useContext, not use(AuthContext)
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    // ✅ Load user's posted tasks
    useEffect(() => {
      

        fetch(`http://localhost:3000/myTasks/${user.email}`)
            .then((res) => res.json())
            .then((data) => {
                setTasks(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, [user?.email]);

    // ✅ Handle delete task
    const handleDelete = (id) => {


        Swal.fire({
            title: "Are you sure?",
            text: "This task will be permanently deleted.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, delete it!",
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`http://localhost:3000/tasks/${id}`, {
                    method: "DELETE",
                })
                    .then((res) => res.json())
                    .then((data) => {
                        if (data.deletedCount > 0) {
                            setTasks((prev) => prev.filter((task) => task._id !== id));
                            Swal.fire("Deleted!", "Task has been deleted.", "success");
                        }
                    });
            }
        });
    };

    

    // if (loading) {
    //     return <div className="text-center mt-10">Loading your tasks...</div>;
    // }

    return (
        <div className="max-w-6xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold mb-6 text-center">My Posted Tasks</h2>

            {tasks.length === 0 ? (
                <p className="text-center text-gray-500">You haven't posted any tasks yet.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full border border-base-300">
                        <thead className="bg-base-200">
                            <tr>
                                <th>Title</th>
                                <th>Deadline</th>
                                <th>Budget</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.map((task) => (
                                <tr key={task._id}>
                                    <td>{task.title}</td>
                                    <td>{task.deadline}</td>
                                    <td>${task.budget}</td>
                                    <td className="flex flex-wrap gap-2 mt-1">
                                        <Link to={`/updatetask/${task._id}`}>
                                            <button className="btn btn-sm btn-outline btn-info">Update</button>
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(task._id)}
                                            className="btn btn-sm btn-outline btn-error"
                                        >
                                            Delete
                                        </button>

                                        <Link to={`/task/${task._id}/bids`}>
                                            <button className="btn btn-sm btn-outline btn-success">Bids</button>
                                        </Link>
                                    </td>

                                </tr>

                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default MyPostedTasks;
