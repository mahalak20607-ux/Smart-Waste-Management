import { useState } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ReportGarbage from "./pages/ReportGarbage";
import MyReports from "./pages/MyReports";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );
  const [page, setPage] = useState("login");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setPage("login");
  };

  if (!user) {
    return page === "register" ? (
      <Register setPage={setPage} />
    ) : (
      <Login setUser={setUser} setPage={setPage} page={page} />
    );
  }

  return (
    <div className="app">
      <Navbar user={user} setPage={setPage} logout={logout} />
      {user.role === "Admin" ? (
        <AdminDashboard />
      ) : page === "report" ? (
        <ReportGarbage />
      ) : page === "reports" ? (
        <MyReports />
      ) : (
        <UserDashboard setPage={setPage} />
      )}
    </div>
  );
}

export default App;

