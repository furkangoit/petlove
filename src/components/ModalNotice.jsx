import React from 'react';
import Modal from 'react-modal';
import styled from 'styled-components';

const ImageContainer = styled.div`
  position: relative;
  border-radius: 0px 0px 40px 40px;
  overflow: hidden;
  margin-bottom: 20px;
  @media (min-width: 768px) {
    width: 288px;
    border-radius: 0;
  }
`;

const CategoryTag = styled.div`
  position: absolute;
  top: 20px;
  left: 0;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(2px);
  padding: 6px 20px;
  border-radius: 0 40px 40px 0;
  font-weight: 500;
  font-size: 12px;
  color: #111111;
`;

const ModalContent = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  @media (min-width: 768px) {
    flex-direction: row;
    gap: 20px;
    padding: 0;
  }
`;

const DataList = styled.ul`
  margin-bottom: 28px;
  list-style: none;
  padding: 0;
`;

const DataItem = styled.li`
  display: flex;
  margin-bottom: 8px;
  font-size: 14px;
`;

const Label = styled.span`
  width: 120px;
  font-weight: 600;
`;

const Value = styled.span`
  font-weight: 400;
`;

const ContactBtn = styled.a`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 8px 20px;
  border: 2px solid #F59256;
  border-radius: 40px;
  color: #F59256;
  font-weight: 500;
  text-decoration: none;
  margin-top: 10px;
  cursor: pointer;
  &:hover {
    background: #F59256;
    color: white;
  }
`;

const FavBtn = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  padding: 8px 20px;
  border: 2px solid #F59256;
  border-radius: 40px;
  background: ${props => props.$isFav ? '#F59256' : 'white'};
  color: ${props => props.$isFav ? 'white' : 'black'};
  font-weight: 500;
  margin-top: 10px;
  cursor: pointer;
`;

const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
        borderRadius: '20px',
        maxWidth: '704px',
        width: '90%',
        padding: '32px',
        maxHeight: '90vh',
        overflowY: 'auto'
    },
    overlay: {
        backgroundColor: 'rgba(17, 17, 17, 0.6)',
        backdropFilter: 'blur(10px)',
        zIndex: 1300
    }
};

const ModalNotice = ({ isOpen, onClose, notice, isFav, onToggleFavorite }) => {
    if (!notice) return null;

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            style={customStyles}
            contentLabel="Notice Details"
        >
            <div style={{ position: 'relative' }}>
                <button
                    onClick={onClose}
                    style={{ position: 'absolute', top: -20, right: -20, background: 'transparent', border: 'none', fontSize: '24px', cursor: 'pointer' }}
                >
                    &times;
                </button>

                <ModalContent>
                    <ImageContainer>
                        <img src={notice.imgURL} alt={notice.title} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '0 0 40px 40px' }} />
                        <CategoryTag>{notice.category}</CategoryTag>
                    </ImageContainer>

                    <div style={{ flex: 1 }}>
                        <h2 style={{ marginBottom: '20px', width: '250px' }}>{notice.title}</h2>
                        <DataList>
                            <DataItem><Label>Adı:</Label><Value>{notice.name || 'Belirtilmemiş'}</Value></DataItem>
                            <DataItem><Label>Doğum günü:</Label><Value>{notice.birthday ? new Date(notice.birthday).toLocaleDateString() : 'Belirtilmemiş'}</Value></DataItem>
                            <DataItem><Label>Tür:</Label><Value>{notice.species}</Value></DataItem>
                            <DataItem><Label>Konum:</Label><Value>{notice.location}</Value></DataItem>
                            <DataItem><Label>Cinsiyet:</Label><Value>{notice.sex}</Value></DataItem>
                            <DataItem><Label>Email:</Label><Value>{notice.owner?.email || 'Gizli'}</Value></DataItem>
                            <DataItem><Label>Tel:</Label><Value>{notice.owner?.phone || 'Gizli'}</Value></DataItem>
                            {notice.price && <DataItem><Label>Fiyat:</Label><Value>{notice.price}$</Value></DataItem>}
                        </DataList>
                    </div>
                </ModalContent>

                <div style={{ marginTop: '20px' }}>
                    <p style={{ fontWeight: 600, marginBottom: '10px' }}>Yorumlar: <span style={{ fontWeight: 400 }}>{notice.comments}</span></p>

                    <div style={{ display: 'flex', gap: '10px', marginTop: '20px', flexDirection: 'column' }}>
                        <ContactBtn href={`tel:${notice.owner?.phone}`}>İletişime Geç (Tel)</ContactBtn>
                        <FavBtn onClick={onToggleFavorite} $isFav={isFav}>
                            {isFav ? 'Favorilerden Çıkar' : 'Favorilere Ekle'} ❤️
                        </FavBtn>
                    </div>
                </div>
            </div>
        </Modal>
    );
};

export default ModalNotice;
