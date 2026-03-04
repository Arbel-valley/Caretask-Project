import React from 'react'
import { useContext } from 'react'
import { WorkerContext } from '../../context/WorkerContext'
import { useEffect } from 'react'

const WorkerAppointments = () => {

  const {wToken, appointments, getAppointments} = useContext(WorkerContext) 

  useEffect(()=>{
    if (wToken) {
      getAppointments()
    }
  },[wToken])

  return (
    <div>Worker Appointment</div>
  )
}

export default WorkerAppointments