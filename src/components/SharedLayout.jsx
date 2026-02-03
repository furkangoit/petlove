// src/components/SharedLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import styled from 'styled-components';

const MainContainer = styled.main`
  padding: 20px;
  max-width: 1280px;
  margin: 0 auto;
`;

const SharedLayout = () => {
  return (
    <>
      <Header /> {/* Üst Menü Sabit */}
      <MainContainer>
         {/* Değişen sayfa içeriği buraya gelecek */}
        <Outlet />
      </MainContainer>
    </>
  );
};

export default SharedLayout;