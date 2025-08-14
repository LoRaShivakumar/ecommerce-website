import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider, createGlobalStyle } from "styled-components";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Products from "./components/Products";
import Cart from "./components/Cart";
import About from "./components/About";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Payment from "./components/Payment";
import Footer from "./components/Footer";


const lightTheme = {
  bodyBg: "#fcfcff",
  navBg: "linear-gradient(90deg, #5546FF 0%, #00D4FF 100%)",
  navText: "#fff",
  navHover: "#000",
  buttonBg: "#fff",
  buttonColor: "#5546FF",
  buttonHoverBg: "#5546FF",
  buttonHoverColor: "#fff",
  cardBg: "#fff",
  cardShadow: "rgba(85,70,180,0.09)",
  textColor: "#353446",
  dropdownBg: "#fff",
  dropdownColor: "#5546FF",
};

const darkTheme = {
  bodyBg: "#121212",
  navBg: "linear-gradient(90deg, #222244 0%, #004466 100%)",
  navText: "#eee",
  navHover: "#0cf",
  buttonBg: "#333366",
  buttonColor: "#0cf",
  buttonHoverBg: "#0cf",
  buttonHoverColor: "#222",
  cardBg: "#1e1e3f",
  cardShadow: "rgba(0, 200, 255, 0.2)",
  textColor: "#ddd",
  dropdownBg: "#222244",
  dropdownColor: "#0cf",
};


const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    font-family: 'Nunito', Arial, sans-serif;
    background: ${({ theme }) => theme.bodyBg};
    color: ${({ theme }) => theme.textColor};
    transition: background 0.3s ease, color 0.3s ease;
  }

  a {
    color: ${({ theme }) => theme.navText};
    transition: color 0.25s ease;
  }

  a:hover {
    color: ${({ theme }) => theme.navHover};
  }
`;


const products = [
  {
    id: 1,
    name: "Smart Watch",
    desc: "Fitness tracking, AMOLED display",
    price: "₹4,999",
    img: "https://www.bhphotovideo.com/images/images2500x2500/ematic_esw454w_smart_watch_1039958.jpg",
  },
  {
    id: 2,
    name: "Wireless Earbuds",
    desc: "Long battery, noise cancelling",
    price: "₹2,299",
    img: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6501/6501045_sd.jpg",
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    desc: "Loud, water-resistant",
    price: "₹1,899",
    img: "https://ortizan.com/wp-content/uploads/2022/06/71W9bhREdoL._AC_SL1500_.jpg",
  },
  {
    id: 4,
    name: "Gaming Mouse",
    desc: "RGB, ergonomic grip",
    price: "₹1,599",
    img: "https://www.okschoolandoffice.com.au/assets/alt_2/10409684.jpg?20190605103054",
  },
];

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [theme, setTheme] = useState("light");
  const [cart, setCart] = useState([]);


  useEffect(() => {
    const savedTheme = localStorage.getItem("preferred-theme");
    if (savedTheme) setTheme(savedTheme);
  }, []);

  
  useEffect(() => {
    localStorage.setItem("preferred-theme", theme);
  }, [theme]);


  function addToCart(product) {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.id === product.id);
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx].qty += 1;
        return updated;
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  function updateQty(id, qty) {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: Math.max(1, qty) } : item))
    );
  }

  function clearCart() {
    setCart([]);
  }

 
  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
      <GlobalStyle />
      <Router>
        <Navbar
          loggedIn={loggedIn}
          setLoggedIn={setLoggedIn}
          cartCount={cart.reduce((a, c) => a + c.qty, 0)}
          toggleTheme={toggleTheme}
          currentTheme={theme}
        />
        <Routes>
          <Route path="/" element={loggedIn ? <Home /> : <Navigate to="/login" />} />
          <Route
            path="/products"
            element={loggedIn ? <Products products={products} addToCart={addToCart} /> : <Navigate to="/login" />}
          />
          <Route
            path="/cart"
            element={
              loggedIn ? (
                <Cart cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} clearCart={clearCart} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="/about" element={loggedIn ? <About /> : <Navigate to="/login" />} />
          <Route path="/contact" element={loggedIn ? <Contact /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
          <Route path="/payment" element={loggedIn ? <Payment /> : <Navigate to="/login" />} />
          <Route path="*" element={<Navigate to={loggedIn ? "/" : "/login"} />} />
        </Routes>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
