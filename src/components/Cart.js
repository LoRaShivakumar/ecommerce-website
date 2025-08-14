import React from 'react';
import styled from 'styled-components';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

const CartWrap = styled.div`
  min-height: 57vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.bodyBg};
  transition: background 0.3s ease;
`;

const CartBox = styled.div`
  background: ${({ theme }) => theme.cardBg};
  border-radius: 16px;
  padding: 2rem 1.5rem;
  box-shadow: 0 0 14px ${({ theme }) => theme.cardShadow};
  min-width: 360px;
  max-width: 98vw;
  color: ${({ theme }) => theme.textColor};
  transition: background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
`;

const CartItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid ${({ theme }) => theme.buttonHoverBg}44; /* semi-transparent */
  padding: 1rem 0;
`;

const QtyBtns = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  button {
    border: none;
    background: ${({ theme }) => theme.bodyBg};
    border-radius: 4px;
    color: ${({ theme }) => theme.buttonColor};
    padding: 4px;
    cursor: pointer;
    transition: background 0.25s ease, color 0.25s ease;

    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.buttonHoverBg};
      color: ${({ theme }) => theme.buttonHoverColor};
    }
  }
`;

const ClearBtn = styled.button`
  margin-top: 1.3rem;
  background: none;
  border: 1.5px solid ${({ theme }) => theme.buttonColor};
  color: ${({ theme }) => theme.buttonColor};
  border-radius: 9px;
  padding: 0.43rem 1.1rem;
  font-size: 1rem;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.14s ease, color 0.14s ease;

  &:hover {
    background: ${({ theme }) => theme.buttonHoverBg};
    color: ${({ theme }) => theme.buttonHoverColor};
  }
`;

const PlaceOrderBtn = styled.button`
  margin-top: 1rem;
  background: linear-gradient(90deg, ${({ theme }) => theme.buttonColor} 0%, #00d4ff 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 0.8rem 1.4rem;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 3px 8px ${({ theme }) => theme.buttonColor}88;
  transition: background 0.25s ease;

  &:hover {
    background: ${({ theme }) => theme.buttonHoverBg};
  }
`;

const ItemImg = styled.img`
  width: 52px;
  border-radius: 6px;
  margin-right: 1rem;
`;

function Cart({ cart, removeFromCart, updateQty, clearCart }) {
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price.replace(/[^0-9]/g, "")) * item.qty,
    0
  );

  const handlePlaceOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty! Please add products before placing an order.");
      return;
    }
    navigate("/payment");
  };

  return (
    <CartWrap>
      <CartBox>
        <h3>Your Cart</h3>
        {cart.length === 0 ? (
          <p>Your cart is empty!</p>
        ) : (
          <>
            {cart.map((item) => (
              <CartItem key={item.id}>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <ItemImg src={item.img} alt={item.name} />
                  <strong>{item.name}</strong>
                </div>
                <QtyBtns>
                  <button
                    aria-label="Decrease"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    disabled={item.qty <= 1}
                  >
                    <FaMinus />
                  </button>
                  <span
                    style={{
                      minWidth: 18,
                      display: "inline-block",
                      textAlign: "center",
                      color: "inherit",
                    }}
                  >
                    {item.qty}
                  </span>
                  <button
                    aria-label="Increase"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                  >
                    <FaPlus />
                  </button>
                  <button
                    aria-label="Remove"
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#fd5454",
                      marginLeft: 10,
                      fontSize: "1.05em",
                      cursor: "pointer",
                      transition: "color 0.3s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#ff2a2a")}
                    onMouseLeave={(e) => (e.target.style.color = "#fd5454")}
                  >
                    <FaTrash />
                  </button>
                </QtyBtns>
              </CartItem>
            ))}
            <div style={{ textAlign: "right", marginTop: "1.2rem", color: "inherit" }}>
              <b>Total: ₹{total.toLocaleString()}</b>
            </div>
            <PlaceOrderBtn onClick={handlePlaceOrder}>Place Order</PlaceOrderBtn>
            <ClearBtn onClick={clearCart}>Clear Cart</ClearBtn>
          </>
        )}
      </CartBox>
    </CartWrap>
  );
}

export default Cart;
