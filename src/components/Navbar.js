import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import {
  FaStore,
  FaHome,
  FaBoxOpen,
  FaShoppingCart,
  FaInfoCircle,
  FaPhone,
  FaSignInAlt,
  FaCreditCard,
  FaSignOutAlt,
  FaBars,
  FaTimes,
  FaMoon,
  FaSun,
} from 'react-icons/fa';


const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: ${({ theme }) => theme.navBg};
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 150;
  box-shadow: 0 2px 14px rgba(60, 60, 90, 0.12);
  transition: background 0.3s ease;
`;


const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-family: 'Pacifico', cursive;
  font-size: 2rem;
  color: ${({ theme }) => theme.navText};
  letter-spacing: 1.5px;
  cursor: pointer;
  user-select: none;
`;


const MenuLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  a {
    color: ${({ theme }) => theme.navText};
    text-decoration: none;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    gap: 0.45rem;
    font-weight: 500;
    position: relative;
    transition: color 0.2s;

    &:hover {
      color: ${({ theme }) => theme.navHover};
    }

    &.hidden-on-mobile {
      @media (max-width: 600px) {
        display: none;
      }
    }
  }

  /* Hide link text on mobile, show icons only */
  @media (max-width: 600px) {
    a span {
      display: none;
    }
  }
`;

const CartCountBadge = styled.span`
  background: #fff;
  color: #5546ff;
  font-weight: 800;
  font-size: 0.89em;
  border-radius: 50%;
  padding: 0 7px;
  margin-left: 5px;
  position: absolute;
  top: -7px;
  right: -12px;
  min-width: 20px;
  text-align: center;
  pointer-events: none;
`;


const Button = styled.button`
  background: ${({ theme }) => theme.buttonBg};
  color: ${({ theme }) => theme.buttonColor};
  font-weight: bold;
  border: none;
  padding: 0.58rem 1.2rem;
  border-radius: 22px;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.43rem;
  box-shadow: 0 1px 7px rgba(85, 70, 255, 0.16);
  transition: background 0.18s, color 0.18s;

  &:hover {
    background: ${({ theme }) => theme.buttonHoverBg};
    color: ${({ theme }) => theme.buttonHoverColor};
  }

  &.hidden-on-mobile {
    @media (max-width: 600px) {
      display: none;
    }
  }
`;

const HamburgerIcon = styled.div`
  display: none;
  font-size: 1.5rem;
  color: ${({ theme }) => theme.navText};
  cursor: pointer;

  @media (max-width: 600px) {
    display: block;
  }
`;


const DropdownMenu = styled.div`
  position: fixed;
  top: 60px; // navbar height approx
  right: 0;
  background: ${({ theme }) => theme.dropdownBg};
  color: ${({ theme }) => theme.dropdownColor};
  width: 220px;
  border-radius: 8px 0 0 8px;
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.2);
  z-index: 200;
  padding: 1rem 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  a {
    color: ${({ theme }) => theme.dropdownColor};
    padding: 0.75rem 1.25rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.7rem;
    text-decoration: none;

    &:hover {
      background: ${({ theme }) => theme.buttonHoverBg + "33"}; /* semi-transparent */
      color: ${({ theme }) => theme.buttonHoverColor};
    }
  }

  button {
    background: none;
    border: none;
    text-align: left;
    color: ${({ theme }) => theme.dropdownColor};
    font-weight: 600;
    padding: 0.75rem 1.25rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.7rem;
    font-size: 1rem;

    &:hover {
      background: ${({ theme }) => theme.buttonHoverBg + "33"};
      color: ${({ theme }) => theme.buttonHoverColor};
    }
  }
`;


const ThemeToggleBtn = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.navText};
  font-size: 1.4rem;
  cursor: pointer;
  margin-left: 1rem;
  display: flex;
  align-items: center;
  transition: color 0.3s;
  &:hover {
    color: ${({ theme }) => theme.navHover};
  }

  @media (max-width: 600px) {
    margin-left: 0.6rem;
  }
`;

function Navbar({ loggedIn, setLoggedIn, cartCount = 0, toggleTheme, currentTheme }) {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

 
  const handleLogout = () => {
    setLoggedIn(false);
    navigate('/login');
    setDropdownOpen(false);
  };

 
  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  
  const handleLinkClick = () => {
    setDropdownOpen(false);
  };

  return (
    <Nav>
      <Logo onClick={() => navigate('/')}>
        <FaStore /> ShopEase
      </Logo>

   
      <MenuLinks>
        {loggedIn && (
          <>
            <Link to="/" className="hidden-on-mobile" onClick={handleLinkClick}>
              <FaHome /> <span>Home</span>
            </Link>
            <Link to="/products" className="hidden-on-mobile" onClick={handleLinkClick}>
              <FaBoxOpen /> <span>Products</span>
            </Link>
            <Link to="/cart" className="hidden-on-mobile" style={{ position: 'relative' }} onClick={handleLinkClick}>
              <FaShoppingCart /> <span>Cart</span>
              {cartCount > 0 && <CartCountBadge>{cartCount}</CartCountBadge>}
            </Link>
            <Link to="/about" className="hidden-on-mobile" onClick={handleLinkClick}>
              <FaInfoCircle /> <span>About</span>
            </Link>
            <Link to="/contact" className="hidden-on-mobile" onClick={handleLinkClick}>
              <FaPhone /> <span>Contact</span>
            </Link>
            <Link to="/payment" className="hidden-on-mobile" onClick={handleLinkClick}>
              <FaCreditCard /> <span>Payment</span>
            </Link>
          </>
        )}
      </MenuLinks>

     
      {loggedIn ? (
        <>
         
          <ThemeToggleBtn
            onClick={() => {
              toggleTheme();
              setDropdownOpen(false);
            }}
            title={`Switch to ${currentTheme === 'light' ? 'dark' : 'light'} theme`}
            aria-label="Toggle dark/light theme"
            className="hidden-on-mobile"
          >
            {currentTheme === 'light' ? <FaMoon /> : <FaSun />}
          </ThemeToggleBtn>

       
          <Button onClick={handleLogout} className="hidden-on-mobile">
            <FaSignOutAlt /> Logout
          </Button>
        </>
      ) : (
        <Link to="/login" className="hidden-on-mobile">
          <Button>
            <FaSignInAlt /> Login
          </Button>
        </Link>
      )}

      
      {loggedIn && (
        <HamburgerIcon
          onClick={toggleDropdown}
          aria-label="Toggle menu"
          role="button"
          tabIndex={0}
          onKeyPress={(e) => e.key === 'Enter' && toggleDropdown()}
        >
          {dropdownOpen ? <FaTimes /> : <FaBars />}
        </HamburgerIcon>
      )}

      
      {dropdownOpen && (
        <DropdownMenu>
          <Link to="/" onClick={handleLinkClick}>
            <FaHome /> Home
          </Link>
          <Link to="/products" onClick={handleLinkClick}>
            <FaBoxOpen /> Products
          </Link>
          <Link to="/cart" style={{ position: 'relative' }} onClick={handleLinkClick}>
            <FaShoppingCart /> Cart
            {cartCount > 0 && (
              <CartCountBadge style={{ position: 'static', marginLeft: '6px', padding: '0 5px' }}>
                {cartCount}
              </CartCountBadge>
            )}
          </Link>
          <Link to="/about" onClick={handleLinkClick}>
            <FaInfoCircle /> About
          </Link>
          <Link to="/contact" onClick={handleLinkClick}>
            <FaPhone /> Contact
          </Link>
          <Link to="/payment" onClick={handleLinkClick}>
            <FaCreditCard /> Payment
          </Link>

          
          <button onClick={handleLogout} aria-label="Logout">
            <FaSignOutAlt /> Logout
          </button>

         
          <button
            onClick={() => {
              toggleTheme();
              setDropdownOpen(false);
            }}
            aria-label="Toggle dark/light theme"
          >
            {currentTheme === 'light' ? <FaMoon /> : <FaSun />}{' '}
            {currentTheme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </DropdownMenu>
      )}
    </Nav>
  );
}

export default Navbar;
