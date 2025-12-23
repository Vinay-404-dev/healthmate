import { useEffect, useState } from "react";
import API from "../../api/api";

export default function DoctorAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    API.get("/appointments/doctor").then((res) =>
      setAppointments(res.data)
    );
  }, []);

  const updateStatus = (id, status) => {
    API.put(`/appointments/${id}`, { status });
  };

  return (
    <div>
      {appointments.map((a) => (
        <div key={a._id}>
          {a.patient.name}
          <button onClick={() => updateStatus(a._id, "confirmed")}>
            Confirm
          </button>
        </div>
      ))}
    </div>
  );
}
