import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const containerStyle = {
    padding: "40px",
    maxWidth: "1000px",
    margin: "0 auto"
  };

  const buttonStyle = {
    background: "#3498db",
    color: "white",
    border: "none",
    padding: "10px 20px",
    cursor: "pointer",
    marginTop: "15px"
  };

  return (
    <div style={containerStyle}>
      <h2>Welcome to Student Portal</h2>
      <p>Access your courses, profile, and academic information.</p>
      <button style={buttonStyle} onClick={() => navigate(-1)}>
        Go Back
      </button>
    </div>
  );
}

export default Home;
