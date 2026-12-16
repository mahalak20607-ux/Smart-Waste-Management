function Navbar({ user, setPage, logout }) {
  return (
    <nav className="navbar">
      <div className="brand">
        <span>{"\u267B"}</span> Smart Waste Management
      </div>

      <div className="nav-links">
        {user.role === "User" && (
          <>
            <button onClick={() => setPage("dashboard")}>Dashboard</button>
            <button onClick={() => setPage("report")}>Report Garbage</button>
            <button onClick={() => setPage("reports")}>My Reports</button>
          </>
        )}

        {user.role === "Admin" && (
          <button onClick={() => setPage("dashboard")}>Admin Dashboard</button>
        )}

        <span className="welcome">Hi, {user.name}</span>
        <button className="logout-btn" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;

