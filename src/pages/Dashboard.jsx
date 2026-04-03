import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get("/users/me")
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {
        console.log(err);
        alert("No autorizado ❌");
      });
  }, []);

  return (
    <div>
      <h2>Dashboard</h2>

      {user ? (
        <p>Bienvenido {user.email}</p>
      ) : (
        <p>Cargando...</p>
      )}
    </div>
  );
}

export default Dashboard;