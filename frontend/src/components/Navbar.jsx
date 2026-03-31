function Navbar({ onAddLead }) {
  const handleLogout = () => {
    localStorage.removeItem("crm_token");
    window.location.href = "/login";
  };

  return (
    <header className="navbar">
      <div>
        <h1>Welcome, Admin</h1>
        <p className="muted">Mini CRM Dashboard</p>
      </div>
      <div className="navbar-actions">
        <button className="btn btn-primary" onClick={onAddLead}>
          Add New Lead
        </button>
        <button className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Navbar;

