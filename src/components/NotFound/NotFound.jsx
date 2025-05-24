import React from 'react'
import errorpage from "../../././assets/error-page.json"
import { useNavigate } from 'react-router'
import { motion } from "framer-motion"
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Lottie from 'lottie-react';
function NotFound() {
    const nagavigat = useNavigate()

    return (
      <>
      
            <div className='h-[100vh] flex justify-center items-center flex-col gap-2.5  '>
                <Lottie className='w-1/4' animationData={errorpage}>

                </Lottie>
                        <button onClick={() => nagavigat("/")} className='btn bg-green-600 hover:bg-green-700 text-white'>Go Back Home </button>

</div>
      
      </>
    )
}

export default NotFound


//     < div className = 'h-[100vh]' >
//         <motion.div

//             initial={{ opacity: 0, scale: 0 }}
//             whileInView={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 1 }}



//             className='flex h-full justify-center items-center flex-col gap-2.5 my-7'>
//             <DotLottieReact
//                 src="path/to/animation.lottie"
//                 loop
//                 autoplay
//             />

//             {/* <img className='w-52 rounded-2xl shadow-2xl' src={notFound} alt="not Found" />
//     <h1 className='text-3xl text-pink-600 font-bold'>404 - Page Not Found</h1>
//     <h3>Oops! The page you are for does not exist </h3> */}

//             <button onClick={() => nagavigat("/")} className='btn bg-green-600 hover:bg-green-700 text-white'>Go Back Home </button>
//         </motion.div>

// </ >