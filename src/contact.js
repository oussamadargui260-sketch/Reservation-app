import React, { useState, useEffect } from "react";

export default function Contact() {
  const [name, SetName] = useState("");
  const [email, SetEmail] = useState("");
  const [number, SetNumber] = useState("");
  const [heure, SetHeure] = useState("");
  const [date, SetDate] = useState("");
  const [message, SetMessage] = useState("");

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");


  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("reservations")) || [];
    setReservations(stored);
  }, []);

  function Handlesubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

   
    if (!name || !email || !number || !heure || !date) {
      setErrorMsg("Please fill in all fields before submitting.");
      return;
    }

    
    const exists = reservations.some(
      (r) => r.name.toLowerCase() === name.toLowerCase() && r.email === email
    );

    if (exists) {
      setErrorMsg("A reservation with this name and email already exists.");
      return;
    }

    
    const newReservation = { name, email, number, heure, date, message };

    const updated = [...reservations, newReservation];
    setReservations(updated);
    localStorage.setItem("reservations", JSON.stringify(updated));

    setSuccessMsg("Reservation sent successfully! ✔");
    SetName("");
    SetEmail("");
    SetNumber("");
    SetHeure("");
    SetDate("");
    SetMessage("");
  }

  return (
    <>
      <style>
        {`
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>

      <div style={styles.container}>
        <div style={styles.glassBox}>
          <h1 style={styles.title}>Make a Reservation</h1>

         
          {errorMsg && <p style={styles.error}>{errorMsg}</p>}

          
          {successMsg && <p style={styles.success}>{successMsg}</p>}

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

            <div style={styles.smallRow}>
              <div style={{ ...styles.fieldStyle, flex: 1 }}>
                <label style={styles.labelStyle}>Hour</label>
                <input
                  type="time"
                  style={styles.inputStyle}
                  onChange={(e) => SetHeure(e.target.value)}
                  value={heure}
                />
              </div>

              <div style={{ ...styles.fieldStyle, flex: 1 }}>
                <label style={styles.labelStyle}>Date</label>
                <input
                  type="date"
                  style={styles.inputStyle}
                  onChange={(e) => SetDate(e.target.value)}
                  value={date}
                />
              </div>
            </div>

            <div style={styles.fieldStyle}>
              <label style={styles.labelStyle}>Message</label>
              <textarea
                style={{ ...styles.inputStyle, minHeight: "80px" }}
                onChange={(e) => SetMessage(e.target.value)}
                value={message}
              />
            </div>

            <button className="contactBtn" style={styles.buttonStyle}>
              Send Reservation
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    fontFamily: "'Segoe UI', sans-serif",
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    minHeight: "100vh",
    padding: "40px 5%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  glassBox: {
    width: "75%",
    maxWidth: "900px",
    padding: "40px",
    background: "rgba(255,255,255,0.12)",
    borderRadius: "20px",
    backdropFilter: "blur(12px)",
    boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
    animation: "fadeInUp 1.1s ease",
  },

  title: {
    fontSize: "45px",
    color: "white",
    textAlign: "center",
    fontWeight: "900",
  },

  error: {
    background: "rgba(255, 0, 0, 0.25)",
    padding: "10px",
    color: "#ff6b6b",
    borderRadius: "10px",
    textAlign: "center",
    marginBottom: "15px",
    fontSize: "18px",
    fontWeight: "700",
  },

  success: {
    background: "rgba(0, 255, 120, 0.25)",
    padding: "10px",
    color: "#4ef58c",
    borderRadius: "10px",
    textAlign: "center",
    marginBottom: "15px",
    fontSize: "18px",
    fontWeight: "700",
  },

  formStyle: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  fieldStyle: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },

  labelStyle: {
    color: "#fdf8f0",
    fontWeight: "700",
    fontSize: "1.1em",
  },

  inputStyle: {
    padding: "14px",
    borderRadius: "12px",
    border: "2px solid rgba(255,255,255,0.25)",
    background: "rgba(0,0,0,0.35)",
    color: "white",
    fontSize: "16px",
  },

  smallRow: {
    display: "flex",
    gap: "15px",
  },

  buttonStyle: {
    padding: "15px",
    backgroundColor: "#d4a017",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "20px",
    cursor: "pointer",
    fontWeight: "700",
    marginTop: "10px",
  },
};
