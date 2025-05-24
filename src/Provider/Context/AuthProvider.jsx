import React, { useEffect, useState } from 'react'
import { createUserWithEmailAndPassword, onAuthStateChanged, signOut, signInWithEmailAndPassword, updateProfile, sendPasswordResetEmail, GoogleAuthProvider, signInWithPopup, GithubAuthProvider } from "firebase/auth";
import { auth } from '../../components/Firebase/Firebase_init';
import { AuthContext, ThemContext } from './AuthContext';

function AuthProvider({ children }) {




    const [loading, setloading] = useState(true)
    const [user, setuser] = useState(null)
    const [darkMode, setdarkMode] = useState(
        localStorage.getItem("theme") === "dark")

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark")
            localStorage.setItem("theme", "dark")
        } else {
            document.documentElement.classList.remove("dark")
            localStorage.setItem("theme", "light")
        }
    }, [darkMode])
          




    const createUser = (email, password) => {
        setloading(true)
        return createUserWithEmailAndPassword(auth, email, password)

    }
    const updateUser = (updateDate) => {
        updateProfile(auth.currentUser, updateDate)
    }

    const loginUser = (email, password) => {
        setloading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    // logOut ................
    const logOut = () => {

        return signOut(auth)

    }
    // forget passwordd................
    const forgetPassword = (email) => {
        return sendPasswordResetEmail(auth, email)


    }
    useEffect(() => {

        const unSuscribe = onAuthStateChanged(auth, (currentUser) => {
            setuser(currentUser)
            setloading(false)

            return () => {
                unSuscribe()

            }
        })


    }, [])

    //  google Login............................


    const provider = new GoogleAuthProvider()
    const googleLogin = () => {

        return signInWithPopup(auth, provider)
    }


    const Gitprovider = new GithubAuthProvider();

    const gitLogin = () => {
        return signInWithPopup(auth, Gitprovider)
    }



    const userData = {

        user,
        setuser,
        createUser,
        loginUser,
        logOut,
        loading,
        setloading,
        updateUser,
        forgetPassword,
        googleLogin,
        gitLogin,
        darkMode,
        setdarkMode

    }




    return (
        <AuthContext.Provider value={userData}>
            <ThemContext.Provider value={{ darkMode, setdarkMode }}>

                {children}
            </ThemContext.Provider>
        </AuthContext.Provider>
    )
      
    
}

export default AuthProvider
