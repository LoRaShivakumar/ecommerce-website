import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { FaSignInAlt } from 'react-icons/fa';

const LoginWrap = styled.div`
  min-height: 60vh; display: flex; justify-content: center; align-items: center;
  background: #f4f3ff;
`;
const LoginBox = styled.form`
  display: flex; flex-direction: column; gap: 1.2rem;
  padding: 2.3rem 2.7rem; background: #fff; border-radius: 24px;
  box-shadow: 0 0.5rem 1.5rem rgba(85,70,255,0.10);
  width: 330px;
`;

const Input = styled.input`
  padding: 0.82rem;
  border: 1.5px solid #5546ffc1; border-radius: 9px;
  font-size: 1rem;
`;
const Button = styled.button`
  padding: 0.85rem; background: linear-gradient(90deg,#5546ff 60%,#00d4ff 100%);
  color: #fff; border: none; border-radius: 10px; font-size: 1.1rem;
  font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 0.5rem;
`;

const Title = styled.h3` color: #5546ff; margin-bottom: .4rem; `;

function Login({ setLoggedIn }) {
    const [name, setName] = useState('');
    const [pwd, setPwd] = useState('');
    const [err, setErr] = useState('');
    const navigate = useNavigate();

    function submitLogin(e) {
        e.preventDefault();
        
        if (name === "user@example.com" && pwd === "123456") {
            setLoggedIn(true);
            navigate("/");
        } else {
            setErr("Invalid credentials. Hint: user / password");
        }
    }

    return (
        <LoginWrap>
            <LoginBox onSubmit={submitLogin}>
                <Title>Login to ShopEase</Title>
                <Input placeholder="Username" value={name} onChange={e => setName(e.target.value)} autoFocus />
                <Input placeholder="Password" type="password" value={pwd} onChange={e => setPwd(e.target.value)} />
                <Button type="submit"><FaSignInAlt /> Login</Button>
                {err && <span style={{ color: 'red' }}>{err}</span>}
            </LoginBox>
        </LoginWrap>
    )
}

export default Login;
