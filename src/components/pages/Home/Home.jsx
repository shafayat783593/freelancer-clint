import React from 'react'
import slider1 from "../../../assets/slider 1.jpeg"
import slider2 from "../../../assets/slider 2.jpeg"
import { Link, useLoaderData } from 'react-router'
import Featured from '../../Featured/Featured'
import { Fade } from "react-awesome-reveal";
import { Slide } from "react-awesome-reveal";
import { Briefcase, Handshake, CheckCircle } from "lucide-react";
import FeaturedTasks from '../../Featured/Featured'


function Home() {
  const lod = useLoaderData()
  console.log(lod)

  return (
    <>

<div className="px-4 dark:bg-gray-900 dark:text-white " > 
       
     
        <div className="carousel w-full h-[400px] rounded-lg shadow-lg mb-12">
          
          <div id="slide1" className="carousel-item relative w-full">
            <img
              src={slider1}
              className="w-full object-cover"
              alt="Freelancer working"
            />
            <div className="absolute flex flex-col justify-center items-center h-full left-0 top-0  bg-opacity-40 w-full p-8 text-white">
              <Slide direction="down" cascade > <h2 className="text-4xl font-bold">Hire Experts for Any Task</h2></Slide>
              <p className="text-lg mt-2">Connect with skilled freelancers and get things done faster and better.</p>
              <Slide direction="up" cascade >  <Link to="/browseetask" className="btn btn-primary mt-4">Browse Tasks</Link></Slide>
            
            </div>
            <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
              <a href="#slide3" className="btn btn-circle">❮</a>
              <a href="#slide2" className="btn btn-circle">❯</a>
            </div>
          </div>

       
          <div id="slide2" className="carousel-item relative w-full">
            <img
              src={slider2}
              className="w-full object-cover"
              alt="Remote team collaboration"
            />
            <div className="absolute flex flex-col justify-center items-center h-full left-0 top-0  bg-opacity-40 w-full p-8 text-white">
              <Slide direction="down" cascade > <h2 className="text-4xl font-bold">Turn Ideas into Reality</h2></Slide>
              <p className="text-lg mt-2">Post your task, set a deadline, and watch it come to life.</p>
              <Slide direction="up" cascade ><Link to="/addtask" className="btn btn-secondary mt-4">Post a Task </Link></Slide>
            </div>
            <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
              <a href="#slide1" className="btn btn-circle">❮</a>
              <a href="#slide3" className="btn btn-circle">❯</a>
            </div>
          </div>

        
          <div id="slide3" className="carousel-item relative w-full">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              className="w-full object-cover"
              alt="Freelancer bidding"
            />
            <div className="absolute flex flex-col justify-center items-center h-full left-0 top-0 bg-opacity-40 w-full p-8 text-white">
              <Slide direction="down" cascade > <h2 className="text-4xl font-bold">Bid Smart, Work Smart</h2></Slide>
              <p className="text-lg mt-2">Freelancers can find relevant tasks and earn based on skills.</p>
              <Slide direction="up" cascade > <Link to="/auth/login" className="btn btn-accent mt-4">Join as Freelancer</Link></Slide>
            </div>
            <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
              <a href="#slide2" className="btn btn-circle">❮</a>
              <a href="#slide1" className="btn btn-circle">❯</a>
            </div>
          </div>
        </div>

        {/* Featured Tasks */}


        <FeaturedTasks/>
        {/* <section className="mt-10">
          <h2 className="text-2xl font-bold mb-4">Featured Tasks</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {["Logo Design", "Web Dev", "Data Entry", "Social Media", "Writing", "Video Edit"].map((title, idx) => (
              <div key={idx} className="card bg-base-100 shadow-md p-4">
                <h3 className="font-semibold text-lg">{title}</h3>
                <p>$100</p>
                <p>Deadline: May {25 + idx}, 2025</p>
              </div>
            ))}
          </div>
        </section> */}
{/* <Featured/> */}
      

        {/* How It Works Section */}
      

        <section className="mt-16 px-4 md:px-8 lg:px-16">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800 dark:text-gray-100">
            How It Works
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-md text-center hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-center mb-4 text-indigo-600 dark:text-indigo-400">
                <Briefcase size={36} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100">Post or Find Tasks</h3>
              <p className="text-gray-600 dark:text-gray-400">Create tasks or browse freelance jobs that match your skills and interests.</p>
            </div>

            <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-md text-center hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-center mb-4 text-indigo-600 dark:text-indigo-400">
                <Handshake size={36} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100">Connect & Hire</h3>
              <p className="text-gray-600 dark:text-gray-400">Bid on tasks or hire the right freelancer to bring your ideas to life.</p>
            </div>

            <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-md text-center hover:shadow-lg transition-shadow duration-300">
              <div className="flex justify-center mb-4 text-indigo-600 dark:text-indigo-400">
                <CheckCircle size={36} />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-100">Collaborate & Complete</h3>
              <p className="text-gray-600 dark:text-gray-400">Work together seamlessly, deliver results, and mark tasks as complete.</p>
            </div>
          </div>
        </section>


        {/* Why Choose Us Section */}
        <section className="mt-12 mb-16  from-green-50 to-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8 dark:text-gray-300">
            Why People Love Working With Us
          </h2>
          <div className="grid gap-6 md:grid-cols-3 ">
            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 dark:bg-gray-700 dark:text-gray-100">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-green-500 text-3xl">
                  💼
                </div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Expert Freelancers</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Work with thoroughly vetted professionals ready to deliver top-tier results.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 dark:bg-gray-700 dark:text-gray-100">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-green-500 text-3xl">
                  💸
                </div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white ">Transparent Pricing</h3>
              </div>
              <p className="text-gray-600  dark:text-gray-400">
                Choose plans that suit your budget with no hidden costs or surprises.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 dark:bg-gray-700 dark:text-gray-100">
              <div className="flex items-center space-x-4 mb-4">
                <div className="text-green-500 text-3xl">
                  ⚡
                </div>
                <h3 className="text-lg font-semibold text-gray-800  dark:text-white">Swift Delivery</h3>
              </div>
              <p className="text-gray-600  dark:text-gray-400">
                Count on quick turnarounds and dependable results every time.
              </p>
            </div>
          </div>
        </section>

      </div>

      
    </>
  )
}

export default Home
