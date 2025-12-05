import React, { useState } from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import LoginForm from './LoginForm';

const HeaderContainer = styled.header<{ theme: string }>`
  background-color: ${props => props.theme === 'light' ? '#ffffff' : '#1a1a1a'};
  color: ${props => props.theme === 'light' ? '#333333' : '#ffffff'};
  padding: 0.8rem 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(10px);
  background-color: ${props => props.theme === 'light' 
    ? 'rgba(255, 255, 255, 0.9)' 
    : 'rgba(26, 26, 26, 0.9)'
  };

  @media (max-width: 768px) {
    padding: 0.8rem 1rem;
  }

  @media (max-width: 480px) {
    padding: 0.6rem 0.8rem;
    flex-wrap: wrap;
  }
`;

const Logo = styled.h1<{ theme: string }>`
  margin: 0;
  font-size: 1.6rem;
  font-weight: 600;
  color: ${props => props.theme === 'light' ? '#4285f4' : '#64b5f6'};
  display: flex;
  align-items: center;
  gap: 0.5rem;

  @media (max-width: 768px) {
    font-size: 1.4rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
    width: 100%;
    margin-bottom: 0.5rem;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 0.8rem;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
    gap: 0.5rem;
  }
`;

const Button = styled.button<{ theme: string; variant?: 'primary' | 'secondary' }>`
  background-color: ${props => {
    if (props.variant === 'primary') {
      return props.theme === 'light' ? '#4285f4' : '#64b5f6';
    }
    return props.theme === 'light' ? '#f0f0f0' : '#444444';
  }};
  color: ${props => {
    if (props.variant === 'primary') {
      return '#ffffff';
    }
    return props.theme === 'light' ? '#333333' : '#ffffff';
  }};
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  font-size: 0.9rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  &:hover {
    background-color: ${props => {
      if (props.variant === 'primary') {
        return props.theme === 'light' ? '#3367d6' : '#4a9eda';
      }
      return props.theme === 'light' ? '#e0e0e0' : '#555555';
    }};
    transform: translateY(-1px);
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 480px) {
    padding: 0.5rem 0.8rem;
    font-size: 0.85rem;
  }
`;

const UserGreeting = styled.span<{ theme: string }>`
  margin-right: 1rem;
  font-weight: 500;
  color: ${props => props.theme === 'light' ? '#333333' : '#ffffff'};

  @media (max-width: 480px) {
    display: none;
  }
`;

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { user, logout, isAuthenticated } = useUser();
  const [showLogin, setShowLogin] = useState(false);

  const handleLoginClick = () => {
    setShowLogin(true);
  };

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <HeaderContainer theme={theme}>
        <Logo>
          <span>📋</span>
          <span>任务管理系统</span>
        </Logo>
        <Nav>
          {isAuthenticated ? (
            <>
              <UserGreeting theme={theme}>欢迎, {user?.name}!</UserGreeting>
              <Button theme={theme} variant="secondary" onClick={handleLogout}>登出</Button>
            </>
          ) : (
            <Button theme={theme} variant="primary" onClick={handleLoginClick}>登录</Button>
          )}
          <Button theme={theme} onClick={toggleTheme}>
            {theme === 'light' ? '🌙' : '☀️'}
          </Button>
        </Nav>
      </HeaderContainer>
      {showLogin && <LoginForm onClose={() => setShowLogin(false)} />}
    </>
  );
};

export default Header;
