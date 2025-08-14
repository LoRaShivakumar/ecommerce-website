import React from 'react';
import styled from 'styled-components';
import { FaStoreAlt } from 'react-icons/fa';

const Hero = styled.section`
  min-height: 60vh;
  background: ${({ theme }) => theme.bodyBg};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  color: ${({ theme }) => theme.textColor};
  transition: background 0.3s ease, color 0.3s ease;
`;

const Title = styled.h1`
  font-size: 2.8rem;
  font-weight: 700;
  letter-spacing: 1px;
  color: #5546ff;
  margin: 0 0 10px 0;
  display: flex; align-items: center; gap: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.3rem;
  max-width: 480px;
  margin: 0 auto 1.5rem;
  color: #333;
`;

function Home() {
  return (
    <Hero>
      <Title><FaStoreAlt /> Welcome to ShopEase</Title>
      <Subtitle>
        Your one-stop online shop for the latest gadgets, accessories, and must-have electronics—delivered lightning fast.
      </Subtitle>
    </Hero>
  );
}

export default Home;
