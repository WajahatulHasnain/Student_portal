import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const containerStyle = {
    padding: "40px",
    maxWidth: "1000px",
    margin: "0 auto"
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
    background: "white"
  };

  const cellStyle = {
    padding: "12px",
    border: "1px solid #ddd",
    textAlign: "left"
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
      <h2>Student Profile</h2>
      <table style={tableStyle}>
        <tbody>
          <tr>
            <td style={{...cellStyle, fontWeight: "bold", width: "30%"}}>Name</td>
            <td style={cellStyle}>Wajahat Ul Hasnain</td>
          </tr>
          <tr>
            <td style={{...cellStyle, fontWeight: "bold"}}>Student ID</td>
            <td style={cellStyle}>2023-CS-001</td>
          </tr>
          <tr>
            <td style={{...cellStyle, fontWeight: "bold"}}>Department</td>
            <td style={cellStyle}>Computer Science</td>
          </tr>
          <tr>
            <td style={{...cellStyle, fontWeight: "bold"}}>Email</td>
            <td style={cellStyle}>Airuniversity.edu</td>
          </tr>
        </tbody>
      </table>
      <button style={buttonStyle} onClick={() => navigate(-1)}>
        Go Back
      </button>
    </div>
  );
}

export default Profile;
