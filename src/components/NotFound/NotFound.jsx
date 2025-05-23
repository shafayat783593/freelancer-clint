import React from 'react'
import notFound from "../../././assets/404-notFound.jpg"
import { useNavigate } from 'react-router'
import { motion } from "framer-motion"

function NotFound() {
    const nagavigat = useNavigate()

    return (
        <div>
            <motion.div

                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}



                className='flex justify-center items-center flex-col gap-2.5 my-7'>

                <img className='w-52 rounded-2xl shadow-2xl' src={notFound} alt="not Found" />
                <h1 className='text-3xl text-pink-600 font-bold'>404 - Page Not Found</h1>
                <h3>Oops! The page you are for does not exist </h3>

                <button onClick={() => nagavigat("/")} className='btn bg-green-600 hover:bg-green-700 text-white'>Go Back Home </button>
            </motion.div>

        </div>
    )
}

export default NotFound