import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';

const FooterContainer = styled.footer<{ theme: string }>`
  background-color: ${props => props.theme === 'light' ? '#f0f0f0' : '#333333'};
  color: ${props => props.theme === 'light' ? '#333333' : '#ffffff'};
  padding: 1rem 2rem;
  text-align: center;
`;

const Footer: React.FC = () => {
  const { theme } = useTheme();

  return (
    <FooterContainer theme={theme}>
      <p>© 2023 React TypeScript App. All rights reserved.</p>
    </FooterContainer>
  );
};

export default Footer;
