import React from "react";

function Consultancy() {
  const data = [
    {
      name: "Abhay Dale",
      phone: "1234567890",
      img: "kalaBhaiyya.png",
    },
    {
      name: "Karan Dale",
      phone: "9876543210",
      img: "karandale.png",
    },
    {
      name: "Dhanu Dale",
      phone: "9123456780",
      img: "ganpa.png",
    },
    {
      name: "Pratik Dale",
      phone: "9988776655",
      img: "pratikdale.png",
    },
  ];

  return (
    <div style={styles.container}>
      <h2>🍎 Dalimb Consultancy</h2>

      <div style={styles.grid}>
        {data.map((item, i) => (
          <div key={i} style={styles.card}>
            <img src={item.img} style={styles.img} alt="consultant" />
            <h3>{item.name}</h3>
            <p style={{ color: "green" }}>🌱 Dalimb Consultant</p>
            <p>📞 {item.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
    background: "#f0fdf4",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4,1fr)",
    gap: "20px",
  },
  card: {
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 5px 10px rgba(0,0,0,0.1)",
  },
  img: {
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "10px",
  },
};

export default Consultancy;