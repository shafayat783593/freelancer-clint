import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout";
import Home from "../components/pages/Home/Home";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../components/pages/Login/Login";
import Register from "../components/pages/Register/Register";
import NotFound from "../components/NotFound/NotFound";
import AddTask from "../components/pages/AddTask/AddTask";
import BrowseTask from "../components/pages/BrowserTask/BrowserTask";
import PrivateProvider from "../Provider/PrivateProvider";
import Task from "../components/pages/Task/Task";
import MyPostedTasks from "../components/pages/MyPostedTasks/MyPostedTasks";
import UpDate from "../components/pages/UpDate/UpDate";
import Loading from "../components/Loader/Loading";
import ForgetPassword from "../components/ForgetPassword/ForgetPassword";
import TaskDetails from "../components/TaskDetails/TaskDetails";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: HomeLayout,
        children: ([
            {
                index: true,

                path: "/",
                Component: Home
            }, {
                path: "/addtask",
                element: <PrivateProvider>
                    <AddTask />
                </PrivateProvider>
            },
            {
                path: "browseetask",
                loader: () => fetch("https://freelance-server-site.vercel.app/addTask"),
                Component: BrowseTask,
                HydrateFallback: Loading
            }, {
                path: "task/:id",
                loader: ({ params }) => fetch(`https://freelance-server-site.vercel.app/task/${params.id}`),
                element: <PrivateProvider>
                    <Task />
                </PrivateProvider>,
                HydrateFallback: Loading

            }, {
                path: "mypostedtask",

                element: <PrivateProvider >
                    <MyPostedTasks />
                </PrivateProvider >

            },
            {
                path: "updatetask/:id",
                loader: ({ params }) => fetch(`https://freelance-server-site.vercel.app/updatetask/${params.id}`),
                element: <PrivateProvider>
                    <UpDate />
                </PrivateProvider>,
                HydrateFallback: Loading
            }, {
                path: "forgetpasswore",
                Component: ForgetPassword
            }, {
                path: "task/:id/bids",
                loader: ({ params }) => fetch(`https://freelance-server-site.vercel.app/task/${params.id}`),
                Component: TaskDetails
            }
        ])

    },
    {
        path: "/auth",
        Component: AuthLayout,
        children: ([
            {
                path: "/auth/login",
                Component: Login
            },
            {
                path: "/auth/register",
                Component: Register
            }
        ])
    }, {
        path: "/*",
        Component: NotFound
    },
]);
