import React from 'react'
import slider1 from "../../../assets/slider 1.jpeg"
import slider2 from "../../../assets/slider 2.jpeg"
import { Link, useLoaderData } from 'react-router'
import Featured from '../../Featured/Featured'
import { Fade } from "react-awesome-reveal";
import { Slide } from "react-awesome-reveal";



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
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 bg-gray-100 dark:bg-gray-800  rounded shadow">Post a task or find freelance work</div>
            <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded shadow">Bid on tasks or hire freelancers</div>
            <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded shadow">Collaborate and complete tasks</div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="mt-12 mb-16">
          <h2 className="text-2xl font-bold mb-4">Why Choose Us</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 bg-green-100 rounded shadow">Vetted freelance professionals</div>
            <div className="p-4 bg-green-100 rounded shadow">Flexible pricing for every budget</div>
            <div className="p-4 bg-green-100 rounded shadow">Fast and reliable task completion</div>
          </div>
        </section>
      </div>

      
    </>
  )
}

export default Home
