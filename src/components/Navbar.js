import { Link } from "react-router-dom";

function Navbar() {
  const navStyle = {
    background: "#2c3e50",
    padding: "15px 30px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
  };

  const linkStyle = {
    color: "white",
    textDecoration: "none",
    marginRight: "25px",
    fontSize: "16px"
  };

  return (
    <nav style={navStyle}>
      <Link to="/home" style={linkStyle}>Home</Link>
      <Link to="/courses" style={linkStyle}>Courses</Link>
      <Link to="/profile" style={linkStyle}>Profile</Link>
    </nav>
  );
}

export default Navbar;
