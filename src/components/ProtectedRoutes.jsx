import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoutes = ({children}) => {

    const { isAuthenticated } = useSelector((state) => state.auth); 
    const dispatch = useDispatch();


   const token  = localStorage.getItem("token");

   useEffect(()=>{
        if (token && !isAuthenticated) {
            dispatch(getUserinfo())
        }
   } , [token , isAuthenticated , dispatch])

   if (!token) {
        return <Navigate to="/" />
   }

    //return children

    // Outlet is the placeholder that renders the Dashboard component
    return <Outlet />
  
}

export default ProtectedRoutes