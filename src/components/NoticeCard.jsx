import React, { useState, useEffect } from 'react';
import ModalNotice from './ModalNotice';
import { toggleFavorite } from '../api';

const NoticeCard = ({ notice, isOwnNotice, onDeleteSuccess, onFavoriteUpdate, initialFav }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFav, setIsFav] = useState(initialFav || false);

  // Initialize fav state based on user's favorites (this needs user info passed down, 
  // but for now we might rely on a passed prop 'isFavorite' if available, 
  // or just default to false and let the modal handle it or fetch it)
  // Assuming 'notice.favorite' boolean might exist or we check user's array.
  // Simplifying: Just let toggle work. Correct implementation requires checking user favorites.

  const handleToggleFavorite = async () => {
    try {
      await toggleFavorite(notice._id, isFav);
      setIsFav(!isFav);
      if (onFavoriteUpdate) onFavoriteUpdate();
    } catch (err) {
      console.error("Favori işlemi hatası:", err);
    }
  };

  return (
    <>
      <div className="notice-card" style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '20px', display: 'flex', flexDirection: 'column', height: '100%' }}>
        <img src={notice.imgURL} alt={notice.title} style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '15px' }} />
        <h3 style={{ margin: '10px 0' }}>{notice.title}</h3>
        <div style={{ marginTop: 'auto', display: 'flex', gap: '10px', flexDirection: 'column' }}>
          <button onClick={() => setIsModalOpen(true)} style={{ padding: '8px', borderRadius: '20px', border: '1px solid #F59256', background: 'white', color: '#F59256', cursor: 'pointer' }}>
            Daha fazla
          </button>
          {isOwnNotice && <button onClick={() => onDeleteSuccess(notice._id)} style={{ padding: '8px', borderRadius: '20px', border: 'none', background: '#ccc', cursor: 'pointer' }}>Sil</button>}
        </div>
      </div>

      <ModalNotice
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        notice={notice}
        isFav={isFav}
        onToggleFavorite={handleToggleFavorite}
      />
    </>
  );
};

export default NoticeCard;