import React, { useState } from 'react';
import styled from 'styled-components';
import { FaCreditCard } from 'react-icons/fa';

const PayWrap = styled.div`
  min-height: 58vh; display: flex; flex-direction: column; align-items: center; justify-content: center;
  background: #eff8fa;
`;

const PayBox = styled.form`
  background: #fff; box-shadow: 0 0 8px rgba(85,70,255,0.10);
  padding: 2.4rem; border-radius: 18px; width: 320px;
  display: flex; flex-direction: column; gap: 1.2rem; align-items: stretch;
`;

const Input = styled.input`
  padding: 0.74rem; border-radius: 9px; border: 1.5px solid #5546ffa3; font-size: 1rem;
`;
const Button = styled.button`
  background: linear-gradient(90deg, #5546ff 0%, #00d4ff 100%);
  color: #fff; padding: 0.8rem; border: none; border-radius: 9px; font-size: 1.09rem;
  cursor: pointer; font-weight: 600; display: flex; align-items: center; gap: 0.5rem;
`;

function Payment() {
  const [paid, setPaid] = useState(false);
  function handlePay(e) {
    e.preventDefault();
    setPaid(true);
  }
  return (
    <PayWrap>
      <PayBox onSubmit={handlePay}>
        <h3 style={{color:'#5546ff', marginBottom:'8px'}}><FaCreditCard /> Payment</h3>
        <Input placeholder="Card Number" required maxLength={16}/>
        <div style={{ display:'flex', gap:'0.5rem' }}>
          <Input placeholder="MM/YY" required maxLength={5} style={{width:'50%'}} />
          <Input placeholder="CVV" required maxLength={3} style={{width:'50%'}} />
        </div>
        <Input placeholder="Name on Card" required />
        <Button><FaCreditCard /> Pay ₹500</Button>
        {paid && <span style={{color:'#39b54a'}}>Payment Successful! Thank you.</span>}
      </PayBox>
    </PayWrap>
  );
}
export default Payment;
