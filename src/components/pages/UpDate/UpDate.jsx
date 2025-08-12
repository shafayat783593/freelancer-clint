import React, { useContext } from 'react'
import { useLoaderData, useNavigate } from 'react-router'
import { AuthContext } from '../../../Provider/Context/AuthContext';
import Swal from 'sweetalert2';

function UpDate() {
    const { _id, title, budget, deadline, description, category } = useLoaderData()




    const { user } = useContext(AuthContext); // user.displayName, user.email
    const navigate = useNavigate();


    


    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target
        const forData = new FormData(form)
        const userData = Object.fromEntries(forData.entries())


        fetch(`https://freelance-server-site.vercel.app/addTask/${_id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData),
        }).then(res => res.json()).then(data => {
            Swal.fire({
                position: "center",
                icon: "success",
                title: "Task Update successfully",
                showConfirmButton: false,
                timer: 1500
            });
            navigate("/mypostedtask");

        })
    }


    return (
        <div className="max-w-3xl mx-auto bg-base-200 dark:bg-gray-700 text-black p-8 rounded-lg shadow-md my-10">
            <h2 className="text-3xl font-bold mb-6 dark:text-gray-300  text-center">Update Task now</h2>
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Task Title */}
                <div>
                    <label className="label dark:text-gray-200 ">Task Title</label>
                    <input
                        defaultValue={title}
                        type="text"
                        name="title"
                        required
                        className="input input-bordered w-full dark:bg-gray-900 dark:text-white"
                        placeholder="Enter task title"

                    />
                </div>

                {/* Category Dropdown */}
                <div>
                    <label className="label dark:text-gray-200">Category</label>
                    <select
                        defaultValue={category}
                        name="category"
                        required
                        className="input input-bordered w-full dark:bg-gray-900 dark:text-white"

                    >
                        <option value="">Select Category</option>
                        <option>Web Development</option>
                        <option>Design</option>
                        <option>Writing</option>
                        <option>Marketing</option>
                        <option>Video Editing</option>
                    </select>
                </div>

                {/* Description */}
                <div>
                    <label className="label dark:text-gray-200">Description</label>
                    <textarea
                        defaultValue={description}
                        name="description"
                        required
                        className="input input-bordered w-full dark:bg-gray-900 dark:text-white"
                        rows="4"
                        placeholder="Describe what needs to be done"

                    ></textarea>
                </div>

                {/* Deadline */}
                <div>
                    <label className="label dark:text-gray-200">Deadline</label>
                    <input
                        defaultValue={deadline}
                        type="date"
                        name="deadline"
                        required
                        className="input input-bordered w-full dark:bg-gray-900 dark:text-white"

                    />
                </div>

                {/* Budget */}
                <div>
                    <label className="label dark:text-gray-200">Budget ($)</label>
                    <input
                        defaultValue={budget}
                        type="number"
                        name="budget"
                        required
                        className="input input-bordered w-full dark:bg-gray-900 dark:text-white"
                        placeholder="e.g. 150"

                    />
                </div>

                {/* Read-only User Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="label dark:text-gray-200">Your Name</label>
                        <input
                            type="text"
                            className="input input-bordered w-full dark:bg-gray-900 dark:text-white"
                            value={user?.displayName}
                            readOnly
                            name="name"

                        />
                    </div>

                    <div>
                        <label className="label dark:text-gray-200">Your Email</label>
                        <input

                            type="email"
                            value={user?.email}
                            name="email"
                            readOnly
                            className="input input-bordered w-full dark:bg-gray-900 dark:text-white"


                        />
                    </div>
                </div>

                {/* Submit */}
                <div className="text-center">
                    <button type="submit" className="btn btn-primary mt-4">
                        Update Task
                    </button>
                </div>
            </form>
        </div>
    )
}

export default UpDate
