import { useEffect, useState } from "react";
import API from "../../api/api";

export default function PatientAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    API.get("/appointments/patient").then((res) =>
      setAppointments(res.data)
    );
  }, []);

  return (
    <div>
      {appointments.map((a) => (
        <div key={a._id}>
          {a.doctor.name} – {a.date} – {a.status}
        </div>
      ))}
    </div>
  );
}
