import { useState } from "react";
import AdminLogin from "./Pages/adminlogin";
import AdminDashboard from "./Pages/admindashboard";

export default function App() {
  // keep the admin signed in across page refreshes (the token lives in sessionStorage)
  const [isLoggedIn, setIsLoggedIn] = useState(!!sessionStorage.getItem("accessToken"));

  return isLoggedIn
    ? <AdminDashboard onLogout={() => setIsLoggedIn(false)} />
    : <AdminLogin onLogin={() => setIsLoggedIn(true)} />;
}