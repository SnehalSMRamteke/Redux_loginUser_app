import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import { ToastContainer } from 'react-toastify'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import ProtectedRoutes from './components/ProtectedRoutes'


function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route path='/' element={<Login/>}></Route>
          <Route path='/register' element={<Register />}></Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoutes />}>
              <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          <Route path='*' element={<h1>404 not found</h1>}></Route>

        </Routes>
      </BrowserRouter>

        <ToastContainer />
    </>
  )
}

export default App
