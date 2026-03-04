import { createContext, useState } from "react";
import axios from 'axios'
import {toast} from 'react-toastify'

export const WorkerContext = createContext()

const WorkerContextProvider = (props) => {

    const backendUrl = import.meta.env.VITE_BACKEND_URL

    const [wToken, setWToken] = useState(
    localStorage.getItem("wToken")?localStorage.getItem("wToken") : ""
  );

    const [appointments, setAppointments] = useState([])

    const getAppointments = async () => {
        try {

            const {data} = await axios.get(backendUrl+'/api/worker/appointments', {headers:{wToken}})
            if (data.success) {
                setAppointments(data.appointments.reverse())
                
                
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            console.log(error);
            toast.error(error.message)
            
        }
    }


    const value = {
        wToken,setWToken,
        backendUrl,appointments,
        getAppointments, 
    }

    return (
        <WorkerContext.Provider value={value}>
            {props.children}
        </WorkerContext.Provider>
    )

}

export default WorkerContextProvider