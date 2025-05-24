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



