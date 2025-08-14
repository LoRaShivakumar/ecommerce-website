import React from 'react';
import styled from 'styled-components';
import { FaStore, FaHeart } from 'react-icons/fa';
const FooterBar = styled.footer`
  background: ${({ theme }) => theme.navBg};
  color: ${({ theme }) => theme.navText};
  padding: 1rem 0;
  text-align: center;
  font-size: 1rem;
  transition: background 0.3s ease, color 0.3s ease;
`;



function Footer() {
  return (
    <FooterBar>
      <span>
        <FaStore /> LoRa SHOP &nbsp;|&nbsp; Crafted with <FaHeart color="#fd5b99" style={{verticalAlign:'middle'}}/> 
      </span>
      
    </FooterBar>
  );
}
export default Footer;
