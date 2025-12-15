import { useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  const containerStyle = {
    padding: "60px",
    textAlign: "center"
  };

  const buttonStyle = {
    background: "#3498db",
    color: "white",
    border: "none",
    padding: "10px 20px",
    cursor: "pointer",
    marginTop: "20px"
  };

  return (
    <div style={containerStyle}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <button style={buttonStyle} onClick={() => navigate("/home")}>
        Go to Home
      </button>
    </div>
  );
}

export default NotFound;
