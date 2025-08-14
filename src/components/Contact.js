import React, { useState } from 'react';
import styled from 'styled-components';
import { FaPaperPlane } from 'react-icons/fa';

const FormWrap = styled.div`
  min-height: 58vh; display: flex; justify-content: center; align-items: center;
  background: #eeecff;
`;

const Form = styled.form`
  background: #fff;
  padding: 2rem 2.2rem;
  border-radius: 18px;
  box-shadow: 0 0 15px #a2b2ffd5;
  display: flex; flex-direction: column; gap: 1rem;
  width: 340px;
`;

const Input = styled.input`
  padding: 0.7rem;
  border-radius: 8px;
  border: 1.5px solid #5546ffa6;
  font-size: 1rem;
`;
const TextArea = styled.textarea`
  padding: 0.7rem; border-radius: 8px; border: 1.5px solid #5546ffa6;
  min-height: 78px; font-size: 1rem;
`;

const Button = styled.button`
  background: linear-gradient(90deg, #5546ff 0%, #00d4ff 100%);
  color: #fff;
  padding: 0.72rem;
  border: none;
  border-radius: 9px;
  font-size: 1.08rem;
  font-weight: 600;
  cursor: pointer;
  display: flex; align-items: center; gap: .5rem;
`;

function Contact() {
  const [msgSent, setMsgSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setMsgSent(true);
  }

  return (
    <FormWrap>
      <Form onSubmit={handleSubmit}>
        <h3>Contact Us</h3>
        <Input type="text" placeholder="Your Name" required />
        <Input type="email" placeholder="Your Email" required />
        <TextArea placeholder="Your Message" required />
        <Button type="submit"><FaPaperPlane /> Send</Button>
        {msgSent && <span style={{color:'#5546ff'}}>Thanks! We'll contact you soon.</span>}
      </Form>
    </FormWrap>
  );
}

export default Contact;
