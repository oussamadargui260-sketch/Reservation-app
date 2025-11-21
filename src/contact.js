import React, { useState } from "react";

export default function Contact() {
  const [name, SetName] = useState("");
  const [email, SetEmail] = useState("");
  const [number, SetNumber] = useState("");
  const [heure, SetHeure] = useState("");
  const [date, SetDate] = useState("");
  const [message, SetMessage] = useState("");

  function Handlesubmit(e) {
    e.preventDefault();
    if (!name || !email || !number || !heure || !date) {
      alert("ERROR: all fields required");
      return false;
    }

    alert("Reservation sent!");
    return true;
  }

  return (
    <div style={styles.container}>
      <style>{keyframes}</style>

      <h1 style={styles.title}>Contact Us - Make a Reservation</h1>

      <form style={styles.formStyle} onSubmit={Handlesubmit}>
        <div style={styles.fieldStyle}>
          <label style={styles.labelStyle}>Full Name</label>
          <input
            type="text"
            style={styles.inputStyle}
            onChange={(e) => SetName(e.target.value)}
            value={name}
          />
        </div>

        <div style={styles.fieldStyle}>
          <label style={styles.labelStyle}>Email</label>
          <input
            type="email"
            style={styles.inputStyle}
            onChange={(e) => SetEmail(e.target.value)}
            value={email}
          />
        </div>

        <div style={styles.fieldStyle}>
          <label style={styles.labelStyle}>Number of Persons</label>
          <input
            type="number"
            style={styles.inputStyle}
            onChange={(e) => SetNumber(e.target.value)}
            value={number}
          />
        </div>

        <div style={styles.fieldStyle}>
          <label style={styles.labelStyle}>Hour</label>
          <input
            type="time"
            style={styles.inputStyle}
            onChange={(e) => SetHeure(e.target.value)}
            value={heure}
          />
        </div>

        <div style={styles.fieldStyle}>
          <label style={styles.labelStyle}>Date of Reservation</label>
          <input
            type="date"
            style={styles.inputStyle}
            onChange={(e) => SetDate(e.target.value)}
            value={date}
          />
        </div>

        <div style={styles.fieldStyle}>
          <label style={styles.labelStyle}>Message</label>
          <textarea
            style={{
              ...styles.inputStyle,
              resize: "vertical",
              minHeight: "80px",
            }}
            onChange={(e) => SetMessage(e.target.value)}
            value={message}
          />
        </div>

        <button style={styles.buttonStyle}>Send Reservation</button>
      </form>
    </div>
  );
}

const keyframes = `
  @keyframes fadeIn {
    from { opacity: 0 }
    to { opacity: 1 }
  }

  @keyframes slideDown {
    0% { opacity: 0; transform: translateY(-40px) }
    100% { opacity: 1; transform: translateY(0) }
  }

  @keyframes scaleIn {
    0% { transform: scale(0.7); opacity: 0 }
    100% { transform: scale(1); opacity: 1 }
  }

  @keyframes breathing {
    0% { box-shadow: 0 0 15px rgba(255,165,0,0.2) }
    50% { box-shadow: 0 0 25px rgba(255,165,0,0.4) }
    100% { box-shadow: 0 0 15px rgba(255,165,0,0.2) }
  }

  @keyframes pulse {
    0% { transform: scale(1) }
    50% { transform: scale(1.05) }
    100% { transform: scale(1) }
  }
`;

const styles = {
  container: {
    padding: "50px 10%",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    animation: "fadeIn 1.2s ease",
    color: "#fff",
  },

  title: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "2.7em",
    color: "#ffa500",
    textShadow: "2px 2px 4px rgba(0,0,0,0.8)",
    fontWeight: "900",
    animation: "slideDown 1s ease",
  },

  formStyle: {
    width: "480px",
    maxWidth: "90%",
    padding: "30px",
    background: "rgba(20, 20, 20, 0.95)",
    borderRadius: "20px",
    border: "2px solid #ffa500",
    boxShadow: "0 10px 35px rgba(0,0,0,0.7)",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    animation: "scaleIn 0.7s ease",
    animationFillMode: "forwards",
  },

  fieldStyle: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  labelStyle: {
    fontWeight: "700",
    color: "#ffa500",
    fontSize: "1.1em",
  },

  inputStyle: {
    padding: "12px",
    borderRadius: "10px",
    border: "2px solid #333",
    outline: "none",
    fontSize: "16px",
    transition: "0.3s",
    backgroundColor: "#2a2a2a",
    color: "#fff",
    boxShadow: "0 0 0px rgba(255,165,0,0)",
  },

  buttonStyle: {
    padding: "15px",
    backgroundColor: "#ffa500",
    color: "#000",
    border: "none",
    borderRadius: "10px",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "0.3s",
    animation: "breathing 3s infinite ease-in-out",
  },
};
