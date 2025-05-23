import React, { use } from 'react'
import { Navigate, useLocation } from 'react-router'
import Loading from '../components/Loader/Loading'
import { AuthContext } from './Context/AuthContext'


function PrivateProvider({ children }) {
    const location = useLocation()

    const { user, loading } = use(AuthContext)
    if (loading) {
        return <Loading />
    }

    if (user && user?.email) {
        return children
    }



    return <Navigate state={location.pathname} to="/auth/login" />
}

export default PrivateProvider