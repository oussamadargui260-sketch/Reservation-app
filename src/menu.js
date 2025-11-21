import React, { useState } from "react";

export default function Menu() {
  const menu = [
    {
      category: "Appetizers",
      items: [
        { name: "Bruschetta", price: "50 MAD", image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f" },
        { name: "Chicken Wings", price: "75 MAD", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f" },
        { name: "Moroccan Hummus", price: "40 MAD", image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d" },
        { name: "Stuffed Peppers", price: "55 MAD", image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828" }
      ]
    },
    {
      category: "Pizza",
      items: [
        { name: "Margherita Pizza", price: "50 MAD", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591" },
        { name: "Pepperoni Pizza", price: "60 MAD", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e" },
        { name: "Vegetarian Pizza", price: "55 MAD", image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3" },
        { name: "BBQ Chicken Pizza", price: "65 MAD", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002" }
      ]
    },
    {
      category: "Burgers",
      items: [
        { name: "Beef Burger", price: "55 MAD", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
        { name: "Cheeseburger", price: "60 MAD", image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add" }, // Changed to a working cheeseburger image
        { name: "Veggie Burger", price: "50 MAD", image: "https://images.unsplash.com/photo-1520072959219-c595dc870360" },
        { name: "Shawarma", price: "55 MAD", image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d" }
      ]
    },
    {
      category: "Chicken",
      items: [
        { name: "Grilled Chicken", price: "65 MAD", image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6" },
        { name: "Chicken", price: "70 MAD", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1" },
        { name: "Chicken Nuggets", price: "45 MAD", image: "https://images.unsplash.com/photo-1562967914-608f82629710" },
        { name: "Chicken Curry", price: "60 MAD", image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe" }
      ]
    },
    {
      category: "Other Main Dishes",
      items: [
        { name: "Pasta Primavera", price: "75 MAD", image: "https://images.unsplash.com/photo-1551892376-2c0e7b8b8b8b" }, // Changed to a working pasta image
        { name: "Grilled Salmon", price: "150 MAD", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288" },
        { name: "Lamb Steak Plate", price: "85 MAD", image: "https://images.unsplash.com/photo-1544025162-d76694265947" },
        { name: "Vegetable Stir Fry", price: "60 MAD", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd" }
      ]
    },
    {
      category: "Desserts",
      items: [
        { name: "Chocolate Cake", price: "95 MAD", image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587" },
        { name: "Cheesecake", price: "28 MAD", image: "https://images.unsplash.com/photo-1478144592103-25e218a04891" },
        { name: "Tiramisu", price: "55 MAD", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9" },
        { name: "Orange Salad", price: "45 MAD", image: "https://images.unsplash.com/photo-1551024506-0bccd828d307" }
      ]
    },
    {
      category: "Drinks",
      items: [
        { name: "Berry Smoothie", price: "12 MAD", image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625" },
        { name: "Iced Coffee", price: "15 MAD", image: "https://images.unsplash.com/photo-1541167760496-1628856ab772" },
        { name: "Mint Tea", price: "10 MAD", image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc" },
        { name: "Fresh Juice", price: "14 MAD", image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8" }
      ]
    }
  ];

  // State to track which categories are open (using a Set for easy toggling)
  const [openCategories, setOpenCategories] = useState(new Set());

  // Function to toggle a category's open state
  const toggleCategory = (category) => {
    const newOpenCategories = new Set(openCategories);
    if (newOpenCategories.has(category)) {
      newOpenCategories.delete(category);
    } else {
      newOpenCategories.add(category);
    }
    setOpenCategories(newOpenCategories);
  };

  return (
    <>
      <style>
        {`
        @keyframes bgMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .menu-card:hover {
          transform: scale(1.05) !important;
          box-shadow: 0 12px 30px rgba(0,0,0,0.5) !important;
        }

        .category-title {
          cursor: pointer;
          transition: color 0.3s ease;
        }

        .category-title:hover {
          color: #ffa500 !important;
        }

        .items-container {
          overflow: hidden;
          transition: max-height 0.5s ease, opacity 0.5s ease;
        }

        .items-container.open {
          max-height: 2000px; /* Adjust based on content */
          opacity: 1;
        }

        .items-container.closed {
          max-height: 0;
          opacity: 0;
        }
        `}
      </style>

      <div style={styles.container}>
        <h1 style={styles.title}>CASA FOOD MENU</h1>

        {menu.map((cat, i) => (
          <div key={i} style={{ ...styles.categoryContainer, animation: "fadeIn 1s ease forwards" }}>
            <h2 
              style={{
                ...styles.categoryTitle,
                color: openCategories.has(cat.category) ? '#000' : '#fff' // Change color to black when selected (open)
              }} 
              className="category-title"
              onClick={() => toggleCategory(cat.category)}
            >
              {cat.category} {openCategories.has(cat.category) ? "▼" : "▶"}
            </h2>

            <div 
              className={`items-container ${openCategories.has(cat.category) ? "open" : "closed"}`}
              style={styles.itemsContainer}
            >
              <div style={styles.itemsGrid}>
                {cat.items.map((item, j) => (
                  <div key={j} style={styles.itemCard} className="menu-card">
                    <img
                      src={item.image}
                      alt={item.name}
                      style={styles.itemImage}
                      onError={(e) => { e.target.src = 'https://via.placeholder.com/220x140?text=Image+Not+Available'; }}
                    />
                    <div style={styles.itemDetails}>
                      <h4 style={styles.itemName}>{item.name}</h4>
                      <p style={styles.itemPrice}>{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: "40px 10%",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundImage: "url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
    minHeight: "100vh",
    color: "#fff",
    animation: "bgMove 18s ease-in-out infinite", 
  },
  title: {
    textAlign: "center",
    marginBottom: "40px",
    fontSize: "3em",
    color: "#ffa500",
    textShadow: "2px 2px 4px rgba(0,0,0,0.7)",
    fontWeight: "900",
  },
  categoryContainer: {
    marginBottom: "50px",
    width: "100%",
    maxWidth: "1400px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  categoryTitle: {
    marginBottom: "20px",
    borderBottom: "3px solid #ffa500",
    width: "fit-content",
    textAlign: "center",
    fontSize: "2em",
    textShadow: "1px 1px 3px rgba(0,0,0,0.5)",
    fontWeight: "700",
  },
  itemsContainer: {
    width: "100%",
  },
  itemsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)", // Changed to fixed 4 per row
    gap: "25px",
    width: "100%",
    justifyItems: "center",
  },
  itemCard: {
    width: "220px",
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: "15px",
    overflow: "hidden",
    boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
    textAlign: "center",
    transition: "0.3s",
    cursor: "pointer",
  },
  itemImage: {
    width: "100%",
    height: "140px",
    objectFit: "cover",
  },
  itemDetails: {
    padding: "15px",
  },
  itemName: {
    margin: "0 0 8px 0",
    fontSize: "1.2em",
    color: "#ffa500", // Changed from #333 to orange to match theme
    fontWeight: "600",
  },
  itemPrice: {
    color: "#ff5e00",
    fontWeight: "700",
    fontSize: "1.1em",
  },
};
