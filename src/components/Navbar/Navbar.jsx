import React, { use } from 'react'
import { AuthContext, ThemContext } from '../../Provider/Context/AuthContext';
import { Link, NavLink } from 'react-router';
import { CiMenuBurger } from "react-icons/ci";
import logo from "../.././assets/logo.png"
import { FaMoon } from "react-icons/fa6";
import { GoSun } from "react-icons/go";
function Navbar() {
    const { darkMode, setdarkMode } = use(ThemContext)

    const { user, logOut } = use(AuthContext)
    console.log(user)


    const handleLogout = () => {
        logOut().then(() => {

        }).catch((error) => {
            console.log(error)
        });
    }

    const link =
        <>

            <NavLink className={({ isActive }) => `${isActive ? "underline text-[#72bbf6] " : " text-black"} dark:text-white m-2 font-medium text-xl hover:text-[#378acf]`} to="/"> Home</NavLink>

            <NavLink className={({ isActive }) => `${isActive ? "underline text-[#72bbf6]" : " text-black"} dark:text-white m-2 font-medium text-xl hover:text-[#378acf]`} to="/addtask"> Add Task</NavLink>

            <NavLink className={({ isActive }) => `${isActive ? "underline text-[#72bbf6]" : " text-black"} dark:text-white m-2 font-medium text-xl hover:text-[#378acf]`} to="/browseetask"> Browse Tasks</NavLink>
            <NavLink className={({ isActive }) => `${isActive ? "underline text-[#72bbf6]" : " text-black"} dark:text-white m-2 font-medium text-xl hover:text-[#378acf]`} to="/mypostedtask"> My Posted Tasks</NavLink>

        </>
    return (


        <>

            <div className="navbar bg-base-100 dark:bg-gray-900 dark:text-white shadow-sm w-full mx-auto flex justify-around  ">
                <div className=" flex gap-6 justify-between ">
                    <div className="dropdown ">

                        <div tabIndex={0} role="button" className=" text-blue-400 btn btn-ghost lg:hidden ">
                            <CiMenuBurger className='text-2xl' />
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow space-y-12   dark:bg-gray-700">
                            {link}
                            <div className='text-2xl cursor-pointer ml-4' onClick={() => setdarkMode(!darkMode)}>
                                {
                                    darkMode ? <span> <GoSun /></span> : <span> <FaMoon /></span>
                                }

                            </div>
                         
                        </ul>
                    </div>
                    <Link className=' flex font-bold text-center items-center' to="/">
                        <img className='w-[70px]' src={logo} alt="Logo" />
                        <h1  className='text-xl hidden md:block'>Freelance Task</h1>
                    </Link>

                </div>


                <ul className="items-stretch hidden space-x-3 lg:flex ">
                    {link}
                </ul>


                <div className="items-center flex-shrink-0    lg:flex gap-4">

                    <div className='login-btn flex items-center gap-3'>


                        {

                            user && <div className="dropdown dropdown-hover">


                                <img tabIndex={0} className=' w-12 rounded-full' src={`${user ? user.photoURL : "https://img.icons8.com/?size=96&id=80976&format=png"} `} alt="" />
                                <ul tabIndex={0} className=" dark:bg-gray-800 space-y-4 dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                                    <li className='font-bold  text-xl'> {user.displayName}</li>
                                    <button onClick={handleLogout} className="text-center justify-center flex items-center w-40 h-12 bg-white cursor-pointer rounded-3xl border-2 border-[#9748FF] shadow-[inset_0px_-2px_0px_1px_#9748FF] group hover:bg-[#9748FF] transition duration-300 ease-in-out">
                                        <span className="font-medium text-[#333] group-hover:text-white">LogOut</span>
                                    </button>


                                </ul>
                            </div>

                        }
                    </div>
                    {
                        !user ? <Link to="/auth/login" className="text-center justify-center flex items-center w-40 h-12 bg-white cursor-pointer rounded-3xl border-2 border-[#9748FF] shadow-[inset_0px_-2px_0px_1px_#9748FF] group hover:bg-[#9748FF] transition duration-300 ease-in-out">
                            <span className="font-medium text-[#333] group-hover:text-white ">LogIn</span>
                        </Link> : null
                    }

                    {
                        !user ? <Link to="/auth/register" className="text-center justify-center flex items-center w-40 h-12 bg-white cursor-pointer rounded-3xl border-2 border-[#9748FF] shadow-[inset_0px_-2px_0px_1px_#9748FF] group hover:bg-[#9748FF] transition duration-300 ease-in-out">
                            <span className="font-medium text-[#333] group-hover:text-white ">Register</span>
                        </Link> : null
                    }


                    <div className='text-2xl cursor-pointer ml-4 hidden md:block' onClick={() => setdarkMode(!darkMode)}>
                        {
                            darkMode ? <span> <GoSun /></span> : <span> <FaMoon /></span>
                        }

                    </div>


                </div>

            </div>

        </>
    )
}

export default Navbar
