import React, { useContext } from "react";
import {AppContext} from '../context/AppContext'
import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { slotDateFormat } from "../../../admin/src/context/AppContext";

const MyAppointments = () => {

  const { backendUrl, token, getWorkersData } = useContext(AppContext)

  const [appointments,setAppointments] = useState([])
  

  

  const getUserAppointments = async () =>{
    try {

      const {data} = await axios.get(backendUrl+'/api/user/appointments',{headers:{token}})

      if (data.success) {
          setAppointments(data.appointments.reverse())
          console.log(data.appointments)
      }
      
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const handlePay = async (item) => {
  try {

    const price = item?.workData?.fees;

    if (!price) {
      toast.error("Harga layanan tidak ditemukan!");
      return;
    }

    console.log("💰 item.workData.fees:", item?.workData?.fees);
    console.log("📦 item full:", item);

    const response = await axios.post('http://localhost:4000/api/payment', {
      method: "QRIS",
      orderId: item._id,
      amount: item?.workData?.fees,
      name: "Testing User",
      email: "test@example.com",
      phone: "081234567890"
    })

    console.log("✅ Tripay Response:", response.data)

    if (response.data.success && response.data.data?.checkout_url) {
  window.open(response.data.data.checkout_url, '_blank')
} else {
  console.error("❌ Transaksi gagal:", response.data)
  toast.error("Transaksi gagal: " + response.data.message)
}


     window.open(response.data.data.checkout_url, '_blank')
  } catch (err) {
    console.error("Gagal bayar:", err.response?.data || err.message)
  }
}


  const cancelAppointment = async (appointmentId) => {
    try {

      const {data} = await axios.post(backendUrl+ '/api/user/cancel-appointment', {appointmentId},{headers:{token}})
      if (data.success) {
        toast.success(data.message)
        getUserAppointments()
        getWorkersData()
      } else {
        toast.error(data.message)
      }
      
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const handleMarkAsPaid = async (appointmentId) => {
  try {
    await axios.post(`${backendUrl}/api/user/mark-as-paid`, { appointmentId }, {
      headers: { token }
    });
    toast.success("Appointment ditandai sebagai PAID");
    getUserAppointments(); // refresh data
  } catch (err) {
    console.error(err);
    toast.error("Gagal tandai sebagai PAID");
  }
};


  useEffect(()=>{
      if (token) {
        getUserAppointments()
      }
  },[token])

  return (
  <div>
    <p className="pb-3 mt-12 font-medium text-zinc-700 border-b">My Appointment</p>
    <div>
      {appointments.map((item,index)=>(
        <div className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b" key={index}>
          <div>
            <img className="w-32 bg-indigo-50" src={item.workData.image} alt="" />
          </div>
          <div className="flex-1 text-sm text-zinc-600">
            <p className="text-neutral-800 font-semibold">{item.workData.name}</p>
            <p>{item.workData.speciality}</p>
            <p className="text-zinc-700 font-medium mt-1">Address:</p>
            <p className="text-xs">{item.workData.address.line1}</p>
            <p className="text-xs">{item.workData.address.line2}</p>
            <p className="text-xs mt-1"><span className="text-sm text-neutral-700 font-medium">Date & Time:</span> {slotDateFormat(item.slotDate)} | {item.slotTime} </p>
          </div>
          <div></div>
          <div className="flex flex-col gap-2 justify-end">
  {!item.cancelled && !item.isPaid && (
    <button
      onClick={() => handlePay(item)}
      className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-primary hover:text-white transition-all duration-300"
    >
      Pay Online
    </button>
  )}

  {!item.cancelled && !item.isPaid && (
    <button
      onClick={() => cancelAppointment(item._id)}
      className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border hover:bg-red-600 hover:text-white transition-all duration-300"
    >
      Cancel Appointment
    </button>
  )}

  {!item.isPaid && !item.cancelled && (
    <button
      onClick={() => handleMarkAsPaid(item._id)}
      className="sm:min-w-48 py-2 border rounded text-stone-500 bg-indigo-50"
    >
      Tandai sebagai PAID
    </button>
  )}

  {item.isPaid && !item.cancelled && (
    <p className="text-green-600 text-sm font-medium text-center">✅ Sudah Dibayar</p>
  )}

  {item.cancelled && (
    <button className="sm:mid-w-48 py-2 border border-red-500 rounded text-red-500">
      Appointment cancelled
    </button>
  )}
</div>
        </div>
      ))}
    </div>
  </div>
  )
}

export default MyAppointments;
