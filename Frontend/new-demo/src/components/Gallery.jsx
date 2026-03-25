import React from "react";

function Gallery() {
  const crops = [
    {
      name: "🌾 Wheat / गहू",
      img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854",
      desc: "Wheat is a major cereal crop used worldwide.",
      marathi: "गहू हे भारतातील प्रमुख अन्नधान्य पीक आहे.",
    },
    {
      name: "🌽 Corn / मका",
      img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399",
      desc: "Corn is widely used for food and animal feed.",
      marathi: "मका हे पशुखाद्य व अन्नासाठी महत्त्वाचे पीक आहे.",
    },
    {
      name: "🍅 Tomato / टोमॅटो",
      img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
      desc: "Tomato is rich in vitamins and used in cooking.",
      marathi: "टोमॅटो जीवनसत्त्वांनी समृद्ध आहे आणि स्वयंपाकात वापरला जातो.",
    },
    {
      name: "🍎 Dalimb / डाळिंब",
      img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
      desc: "Pomegranate is highly profitable fruit crop.",
      marathi: "डाळिंब हे फायदेशीर फळपीक आहे.",
    },
  ];

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>🌿 Crop Information Gallery</h2>

      {crops.map((item, index) => (
        <div
          key={index}
          style={{
            ...styles.row,
            flexDirection: index % 2 === 0 ? "row" : "row-reverse",
          }}
        >
          <img src={item.img} style={styles.image} />

          <div style={styles.textBox}>
            <h3>{item.name}</h3>
            <p style={styles.eng}>{item.desc}</p>
            <p style={styles.mar}>{item.marathi}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    padding: "50px",
    background: "#ecfdf5",
  },

  heading: {
    textAlign: "center",
    marginBottom: "40px",
    fontSize: "28px",
    color: "#065f46",
  },

  row: {
    display: "flex",
    alignItems: "center",
    gap: "30px",
    marginBottom: "40px",
    background: "#ffffff",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
  },

  image: {
    width: "300px",
    height: "200px",
    objectFit: "cover",
    borderRadius: "15px",
  },

  textBox: {
    flex: 1,
  },

  eng: {
    fontSize: "16px",
    color: "#374151",
    marginBottom: "10px",
  },

  mar: {
    fontSize: "16px",
    color: "#16a34a",
    fontWeight: "bold",
  },
};

export default Gallery;