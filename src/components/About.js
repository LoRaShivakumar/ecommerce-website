import React from 'react';
import styled from 'styled-components';
import { FaInfoCircle } from 'react-icons/fa';

const Section = styled.section`
  min-height: 57vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.bodyBg};
  text-align: center;
  padding: 2rem 0;
  color: ${({ theme }) => theme.textColor};
  transition: background 0.3s ease, color 0.3s ease;
`;

const Head = styled.h2`
  color: ${({ theme }) => theme.buttonColor};
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  transition: color 0.3s ease;
`;

const Desc = styled.p`
  max-width: 640px;
  font-size: 1.15rem;
  color: ${({ theme }) => theme.textColor};
  transition: color 0.3s ease;
`;

function About() {
  return (
    <Section>
      <Head>
        <FaInfoCircle /> About ShopEase
      </Head>
      <Desc>
        ShopEase is dedicated to bringing you the best in technology and lifestyle, at pocket-friendly prices.
        <br />
        Our passion is making online shopping easy, fun, and secure for everyone—enjoy exclusive deals and speedy delivery powered by tech.
      </Desc>
    </Section>
  );
}

export default About;
