import React from "react";
import styled from "styled-components";
import { FaStar, FaCartPlus } from "react-icons/fa";

const Container = styled.div`
  display: flex; flex-wrap: wrap; gap: 2rem;
  justify-content: center; padding: 3rem 1rem; 
  background: ${({ theme }) => theme.bodyBg};
  transition: background 0.3s ease;
`;

const Card = styled.div`
  background: ${({ theme }) => theme.cardBg};
  border-radius: 22px;
  box-shadow: 0 2px 18px ${({ theme }) => theme.cardShadow};
  width: 260px; padding: 1.4rem 1rem; display: flex; flex-direction: column; align-items: center;
  transition: transform .2s, background 0.3s ease, box-shadow 0.3s ease;
  &:hover {
    transform: translateY(-7px) scale(1.05);
  }
`;

const Img = styled.img`
  width: 90%;
  border-radius: 14px;
`;

const ItemName = styled.h3`
  font-size: 1.25rem; margin: 0.7rem 0 0.3rem;
  color: ${({ theme }) => theme.buttonColor};
  display: flex; align-items: center; gap: 0.4rem;
  transition: color 0.3s ease;
`;

const Price = styled.p`
  color: ${({ theme }) => theme.textColor};
  font-size: 1.09rem; font-weight: bold; margin: 4px 0;
  transition: color 0.3s ease;
`;

const AddBtn = styled.button`
  background: linear-gradient(90deg, ${({ theme }) => theme.buttonColor} 70%, #00d4ff 100%);
  color: #fff;
  border: none;
  border-radius: 14px;
  padding: 0.55rem 1.2rem;
  font-size: 1.03rem;
  font-weight: 600;
  margin-top: 0.8rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  transition: background 0.18s;
  &:hover {
    background: ${({ theme }) => theme.buttonHoverBg};
  }
`;

function Products({ products, addToCart }) {
  return (
    <Container>
      {products.map((item) => (
        <Card key={item.id}>
          <Img src={item.img} alt={item.name} />
          <ItemName><FaStar color="#FFD700" /> {item.name}</ItemName>
          <span style={{ color: 'inherit' }}>{item.desc}</span>
          <Price>{item.price}</Price>
          <AddBtn onClick={() => addToCart(item)}>
            <FaCartPlus /> Add to Cart
          </AddBtn>
        </Card>
      ))}
    </Container>
  );
}

export default Products;
