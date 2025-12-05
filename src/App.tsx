import React from 'react';
import styled from 'styled-components';
import { ThemeProvider } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';
import { TaskProvider } from './contexts/TaskContext';
import Header from './components/Header';
import Content from './components/Content';
import Footer from './components/Footer';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  max-width: 100%;
  overflow-x: hidden;

  @media (max-width: 768px) {
    font-size: 14px;
  }

  @media (max-width: 480px) {
    font-size: 12px;
  }
`;

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <TaskProvider>
          <AppContainer>
            <Header />
            <Content />
            <Footer />
          </AppContainer>
        </TaskProvider>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
