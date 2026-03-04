import React from 'react'
import Login from './pages/Login'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useContext } from 'react';
import { AdminContext } from './context/AdminContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Admin/Dashboard';
import AllAppointments from './pages/Admin/AllAppointments';
import AddWorker from './pages/Admin/AddWorker';
import WorkerList from './pages/Admin/WorkerList';
import { WorkerContext } from './context/WorkerContext';
import WorkerAppointments from './pages/Worker/WorkerAppointments';
import WorkerDashboard from './pages/Worker/WorkerDashboard';
import WorkerProfile from './pages/Worker/WorkerProfile';


const App = () => {

  const {aToken} = useContext(AdminContext)
  const {wToken} = useContext(WorkerContext)

  return aToken || wToken ? (
    <div className='bg-[#F8F9FD]'>
      <ToastContainer/>
      <Navbar/>
      <div className='flex items-start'>
        <Sidebar/>
        <Routes>
          {/* Admin Route */}
          <Route path='/' element={<></>} />
          <Route path='/admin-dashboard' element={<Dashboard/>} />
          <Route path='/all-appointments' element={<AllAppointments/>} />
          <Route path='/add-worker' element={<AddWorker/>} />
          <Route path='/worker-list' element={<WorkerList/>} />

          {/* Worker Route */}
          <Route path='/worker-dashboard' element={<WorkerDashboard/>} />
          <Route path='/worker-appointments' element={<WorkerAppointments/>} />
          <Route path='/worker-profile' element={<WorkerProfile/>} />


        </Routes>
      </div>
    </div>
  ) : (
    <>
      <Login/>
      <ToastContainer/>
    </>
  )
}

export default App