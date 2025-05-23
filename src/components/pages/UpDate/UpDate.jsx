import React, { useContext } from 'react'
import { useLoaderData, useNavigate } from 'react-router'
import { AuthContext } from '../../../Provider/Context/AuthContext';
import Swal from 'sweetalert2';

function UpDate() {
    const {_id, title, budget, deadline, description, category } = useLoaderData()
    console.log(title)



    const { user } = useContext(AuthContext); // user.displayName, user.email
    const navigate = useNavigate();


    const handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target
        const forData = new FormData(form)
        const userData = Object.fromEntries(forData.entries())


        fetch(`http://localhost:3000/addTask/${_id}`, {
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
            console.log(data)
        })
    }


    return (
        <div className="max-w-3xl mx-auto bg-base-200 p-8 rounded-lg shadow-md my-10">
            <h2 className="text-3xl font-bold mb-6 text-center">Update Task </h2>
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Task Title */}
                <div>
                    <label className="label">Task Title</label>
                    <input
                        defaultValue={title}
                        type="text"
                        name="title"
                        required
                        className="input input-bordered w-full"
                        placeholder="Enter task title"

                    />
                </div>

                {/* Category Dropdown */}
                <div>
                    <label className="label">Category</label>
                    <select
                        defaultValue={category}
                        name="category"
                        required
                        className="select select-bordered w-full"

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
                    <label className="label">Description</label>
                    <textarea
                        defaultValue={description}
                        name="description"
                        required
                        className="textarea textarea-bordered w-full"
                        rows="4"
                        placeholder="Describe what needs to be done"

                    ></textarea>
                </div>

                {/* Deadline */}
                <div>
                    <label className="label">Deadline</label>
                    <input
                        defaultValue={deadline}
                        type="date"
                        name="deadline"
                        required
                        className="input input-bordered w-full"

                    />
                </div>

                {/* Budget */}
                <div>
                    <label className="label">Budget ($)</label>
                    <input
                        defaultValue={budget}
                        type="number"
                        name="budget"
                        required
                        className="input input-bordered w-full"
                        placeholder="e.g. 150"

                    />
                </div>

                {/* Read-only User Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="label">Your Name</label>
                        <input
                            type="text"
                            className="input input-bordered w-full"
                            value={user?.displayName}
                            readOnly

                        />
                    </div>

                    <div>
                        <label className="label">Your Email</label>
                        <input

                            type="email"
                            value={user?.email}
                            name="email"
                            readOnly
                            className="input input-bordered w-full"


                        />
                    </div>
                </div>

           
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
