import React, { use, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { motion } from "framer-motion"

import { ToastContainer, toast } from "react-toastify";
import { AuthContext } from '../../../Provider/Context/AuthContext';
import PageTitle from '../../pageTitle/PageTitle';
function Register() {

    const { createUser, updateUser, setuser } = use(AuthContext)
    const navagate = useNavigate()
    const [nameError, setnameError] = useState('')
    const [firebaseerror, setfirebaseerror] = useState("")
    const [success, setsuccess] = useState("")
    const [passworderror, setpassworderror] = useState("")

    const handelSubmit = (e) => {
        e.preventDefault()
        const name = e.target.name.value
        const photoUrl = e.target.url.value
        const email = e.target.email.value
        const password = e.target.password.value


        
        if (name.length < 5) {
            setnameError("Name should be more then 5 char")
            return
        } else {
            setnameError("")
        }



      


        if (password.length < 6) {
            setpassworderror("Password must contain at least six characters.");
            return
        }
        if (!/[A-Z]/.test(password)) {
            setpassworderror("Password must contain at least one uppercase letter.");
            return
        }
        if (!/[a-z]/.test(password)) {
            setpassworderror("Password must contain at least one lowercase letter.");
            return
        }



        createUser(email, password).then(res => {

            setsuccess("")
            setnameError("");
            setsuccess("you have successfully add ")
            toast.success('You are successfully registered!', {
                position: "top-right",
                autoClose: 3000,
                pauseOnHover: true,
                theme: "light",
            })
            navagate(`${location.state ? location.state : "/"}`)

            const user = res.user
            updateUser({ displayName: name, photoURL: photoUrl }).then(() => {
                setuser({ ...user, displayName: name, photoURL: photoUrl })


            }).catch((error) => {
                console.log(error)
                setuser(user)

            });


        }).catch(error => {
            const errorCode = error.code;


            setfirebaseerror(errorCode)
        })

    }

    return (
        <>
    <PageTitle title={"Register"}/>

            <div className='flex justify-center min-h-screen items-center '>

                <motion.div

                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}

                    className="card bg-base-100 dark:bg-gray-800 w-full max-w-sm shrink-0 shadow-2xl py-5">
                    <h1 className='text-center my-3.5 font-bold text-3xl text-[#9748FF]'>Register </h1>
                    <div className="card-body">
                        <form onSubmit={handelSubmit} className="fieldset">
                            <label className="label text-xl font-semibold">Your Name</label>
                            <input required name='name' type="text" className="input dark:bg-gray-700 dark:text-white" placeholder="Your Name" />
                            {nameError && <p className='text-red-500'>{nameError}</p>}
                            <label className="label text-xl font-semibold">Photo URL</label>
                            <input required name='url' type="url" className="input dark:bg-gray-700 dark:text-white" placeholder="Enter your photo" />
                            <label className="label text-xl font-semibold">Email</label>
                            <input required name='email' type="email" className="input dark:bg-gray-700 dark:text-white" placeholder="Email" />
                            <label className="label text-xl font-semibold">Password</label>
                            <input required name='password' type="password" className="input dark:bg-gray-700 dark:text-white" placeholder="Password" />
                            <p className='text-red-600 font-bold'>{passworderror}</p>
                            <button type='submit' className="btn btn-neutral mt-4">Register</button>
                        </form>
                        {firebaseerror && <p className='text-red-500'>{firebaseerror}</p>}
                        {
                            success && <p className='text-green-400 font-bold'>{success}</p>
                        }
                    </div>
                    <h2 className='text-center font-bold'>You Have An Account please login ?<Link to="/auth/login" className='text-[#9748FF]'> Login</Link></h2>
                </motion.div>
            </div>
            <ToastContainer />
        </>
    )
}

export default Register
