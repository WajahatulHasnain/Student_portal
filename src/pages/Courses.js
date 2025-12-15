function Courses() {
  const containerStyle = {
    padding: "40px",
    maxWidth: "1000px",
    margin: "0 auto"
  };

  const listStyle = {
    listStyle: "none",
    padding: 0
  };

  const itemStyle = {
    background: "white",
    padding: "15px",
    marginBottom: "10px",
    border: "1px solid #ddd"
  };

  return (
    <div style={containerStyle}>
      <h2>Available Courses</h2>
      <ul style={listStyle}>
        <li style={itemStyle}>Web Development</li>
        <li style={itemStyle}>Computer Networks</li>
        <li style={itemStyle}>Database Systems</li>
      </ul>
    </div>
  );
}

export default Courses;
