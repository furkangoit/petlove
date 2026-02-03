import React from 'react';
import Modal from 'react-modal';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 25px;
  justify-content: center;
`;

const AuthBtn = styled.button`
  padding: 10px 25px;
  border-radius: 40px;
  border: none;
  font-weight: bold;
  cursor: pointer;
  background: ${props => props.$primary ? '#F59256' : 'transparent'};
  color: ${props => props.$primary ? 'white' : '#F59256'};
  border: 1px solid #F59256;
`;

const ModalAttention = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  return (
    <Modal 
      isOpen={isOpen} 
      onRequestClose={onClose}
      style={{
        content: { top: '50%', left: '50%', transform: 'translate(-50%, -50%)', borderRadius: '40px', padding: '40px', maxWidth: '400px', textAlign: 'center' }
      }}
    >
      <h2>Dikkat! 🐾</h2>
      <p style={{ marginTop: '15px', color: '#888' }}>
        Bu özelliği kullanabilmek için giriş yapmalı veya yeni bir hesap oluşturmalısınız.
      </p>
      
      <ButtonGroup>
        <AuthBtn onClick={() => navigate('/login')}>Giriş Yap</AuthBtn>
        <AuthBtn $primary onClick={() => navigate('/register')}>Kayıt Ol</AuthBtn>
      </ButtonGroup>
    </Modal>
  );
};

export default ModalAttention;