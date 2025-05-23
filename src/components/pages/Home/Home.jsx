import React from 'react'
import HireExperts from "../../../assets/Hire Experts for Any Task.jpg"
import BidSmart from "../../../assets/Bid Smart, Work Smart.webp"
function Home() {

  return (
    <>

<div className="px-4">
        {/* Slider Section */}
     
        <div className="carousel w-full h-[400px] rounded-lg shadow-lg mb-12">
      {/* Slide 1 */}
      <div id="slide1" className="carousel-item relative w-full">
        <img
          src={HireExperts}
          className="w-full object-cover"
          alt="Freelancer working"
        />
        <div className="absolute flex flex-col justify-center items-center h-full left-0 top-0 bg-black bg-opacity-40 w-full p-8 text-white">
          <h2 className="text-4xl font-bold">Hire Experts for Any Task</h2>
          <p className="text-lg mt-2">Connect with skilled freelancers and get things done faster and better.</p>
          <a href="/browse-tasks" className="btn btn-primary mt-4">Browse Tasks</a>
        </div>
        <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
          <a href="#slide3" className="btn btn-circle">❮</a>
          <a href="#slide2" className="btn btn-circle">❯</a>
        </div>
      </div>

      {/* Slide 2 */}
      <div id="slide2" className="carousel-item relative w-full">
        <img
          src={BidSmart}
          className="w-full object-cover"
          alt="Remote team collaboration"
        />
        <div className="absolute flex flex-col justify-center items-center h-full left-0 top-0 bg-black bg-opacity-40 w-full p-8 text-white">
          <h2 className="text-4xl font-bold">Turn Ideas into Reality</h2>
          <p className="text-lg mt-2">Post your task, set a deadline, and watch it come to life.</p>
          <a href="/add-task" className="btn btn-secondary mt-4">Post a Task</a>
        </div>
        <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
          <a href="#slide1" className="btn btn-circle">❮</a>
          <a href="#slide3" className="btn btn-circle">❯</a>
        </div>
      </div>

      {/* Slide 3 */}
      <div id="slide3" className="carousel-item relative w-full">
        <img
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
          className="w-full object-cover"
          alt="Freelancer bidding"
        />
        <div className="absolute flex flex-col justify-center items-center h-full left-0 top-0 bg-black bg-opacity-40 w-full p-8 text-white">
          <h2 className="text-4xl font-bold">Bid Smart, Work Smart</h2>
          <p className="text-lg mt-2">Freelancers can find relevant tasks and earn based on skills.</p>
          <a href="/login" className="btn btn-accent mt-4">Join as Freelancer</a>
        </div>
        <div className="absolute flex justify-between transform -translate-y-1/2 left-4 right-4 top-1/2">
          <a href="#slide2" className="btn btn-circle">❮</a>
          <a href="#slide1" className="btn btn-circle">❯</a>
        </div>
      </div>
    </div>
        {/* Featured Tasks */}
        <section className="mt-10">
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
        </section>

        {/* How It Works Section */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 bg-gray-100 rounded shadow">Post a task or find freelance work</div>
            <div className="p-4 bg-gray-100 rounded shadow">Bid on tasks or hire freelancers</div>
            <div className="p-4 bg-gray-100 rounded shadow">Collaborate and complete tasks</div>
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
