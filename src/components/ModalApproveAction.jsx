import React from 'react';
import styled from 'styled-components';

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContainer = styled.div`
  background: white;
  padding: 30px;
  border-radius: 20px;
  max-width: 400px;
  width: 90%;
  text-align: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
`;

const Title = styled.h3`
  margin-bottom: 20px;
  color: #111;
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-top: 20px;
`;

const CancelButton = styled.button`
  padding: 10px 20px;
  border-radius: 40px;
  border: 1px solid #F59256;
  background: white;
  color: #F59256;
  cursor: pointer;
  font-weight: bold;
  &:hover { background: #fafafa; }
`;

const ConfirmButton = styled.button`
  padding: 10px 20px;
  border-radius: 40px;
  border: none;
  background: #F59256;
  color: white;
  cursor: pointer;
  font-weight: bold;
  &:hover { background: #e08145; }
`;

const ModalApproveAction = ({ isOpen, onClose, onConfirm, title }) => {
    if (!isOpen) return null;

    return (
        <Overlay onClick={onClose}>
            <ModalContainer onClick={(e) => e.stopPropagation()}>
                <Title>{title}</Title>
                <p>Bu işlem geri alınamaz.</p>
                <ButtonGroup>
                    <CancelButton onClick={onClose}>İptal</CancelButton>
                    <ConfirmButton onClick={() => { onConfirm(); onClose(); }}>
                        Evet, Onaylıyorum
                    </ConfirmButton>
                </ButtonGroup>
            </ModalContainer>
        </Overlay>
    );
};

export default ModalApproveAction;