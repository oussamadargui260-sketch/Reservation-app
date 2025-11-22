import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const styles = {
    container: {
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      backgroundImage:
        "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1552566626-52f8b828add9')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "40px 5%",
      backgroundAttachment: "fixed",
      animation: "fadeIn 1.2s ease forwards",
      opacity: 0,
    },

    glassBox: {
      width: "75%",
      maxWidth: "950px",
      padding: "45px",
      background: "rgba(255,255,255,0.12)",
      borderRadius: "20px",
      backdropFilter: "blur(10px)",
      boxShadow: "0 15px 40px rgba(0,0,0,0.3)",
      color: "white",
      textAlign: "center",
      animation: "fadeInUp 1.4s ease forwards",
      opacity: 0,
    },

    title: {
      fontSize: "55px",
      fontWeight: "900",
      marginBottom: "25px",
      color: "#fff",
      textShadow: "0 0 10px rgba(255,255,255,0.35)",
    },

    subtitle: {
      fontSize: "24px",
      lineHeight: "1.8",
      marginBottom: "35px",
      color: "#eaeaea",
      fontStyle: "italic",
    },

    textBlock: {
      fontSize: "20px",
      lineHeight: "1.8",
      color: "#f1f1f1",
      marginBottom: "35px",
      padding: "0 10px",
    },

    btn: {
      padding: "15px 40px",
      background: "#d4a017",
      color: "white",
      fontSize: "22px",
      fontWeight: "700",
      border: "none",
      borderRadius: "15px",
      cursor: "pointer",
      marginTop: "20px",
      boxShadow: "0 4px 25px rgba(0,0,0,0.3)",
      transition: "0.3s",
    },
  };
  const navigate = useNavigate();


  return (
    <>
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(25px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .homeBtn:hover {
            transform: scale(1.07);
            background: #b58912; 
            box-shadow: 0 6px 25px rgba(0,0,0,0.35);
          }
        `}
      </style>

      <div style={styles.container}>
        <div style={styles.glassBox}>
          
          {/* Main Title */}
          <h1 style={styles.title}>Welcome to CASA FOOD</h1>

         
          <p style={styles.subtitle}>
            Discover the rich flavors of Morocco blended with modern gastronomy,
            served with passion in the heart of Casablanca.
          </p>

          
          <p style={styles.textBlock}>
            At <strong>CASA FOOD</strong>, we take pride in offering a refined 
            dining experience inspired by Morocco’s most iconic culinary traditions.
            From the comforting warmth of <em>Harira</em> to the famous 
            <em> Tanjia Marrakchia</em>, every dish is prepared using authentic 
            ingredients and slow-cooked techniques passed down through generations.
          </p>

          <p style={styles.textBlock}>
            Our chefs combine classic Moroccan recipes with a modern touch, 
            creating a unique experience similar to the country’s top restaurants 
            such as <strong>Al Fassia</strong>, <strong>Le Riad</strong>, and 
            <strong> Dar Yacout</strong>.  
            Whether you're joining us for a family dinner or a special celebration, 
            we promise unforgettable flavors and warm Moroccan hospitality.
          </p>


          <button className="homeBtn" style={styles.btn}
            onClick={() => navigate("/menu")}

          
          >
            Explore Menu 🍽️
          </button>

        </div>
      </div>
    </>
  );
}
