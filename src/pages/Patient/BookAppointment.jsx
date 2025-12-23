import { useState } from "react";
import API from "../../api/api";

export default function BookAppointment() {
  const [form, setForm] = useState({
    doctor: "",
    date: "",
    time: "",
    reason: "",
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    await API.post("/appointments", form);
    alert("Appointment booked");
  };

  return (
    <form onSubmit={submitHandler} className="p-6 bg-white rounded-xl">
      <input placeholder="Doctor ID" onChange={(e)=>setForm({...form,doctor:e.target.value})}/>
      <input type="date" onChange={(e)=>setForm({...form,date:e.target.value})}/>
      <input type="time" onChange={(e)=>setForm({...form,time:e.target.value})}/>
      <input placeholder="Reason" onChange={(e)=>setForm({...form,reason:e.target.value})}/>
      <button>Book</button>
    </form>
  );
}
