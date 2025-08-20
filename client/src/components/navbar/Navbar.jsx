import "./navbar.css";
const Navbar = () => {
  return (
    <>
      <div className="nav-container">
        <div className="nav-content">
          <p style={{ fontWeight: "800" }}>Medicalist</p>
          <p>Add Users</p>
          <p>Get Users</p>
        </div>
      </div>
    </>
  );
};

export default Navbar;
