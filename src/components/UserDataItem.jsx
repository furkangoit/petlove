// src/components/UserDataItem.jsx
import React, { useState, useEffect } from 'react';
import { updateUserInfo } from '../api';

const UserDataItem = ({ label, value, name, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentValue, setCurrentValue] = useState(value || '');

  // Prop value değişirse state'i güncelle (örn. sayfa yüklendiğinde)
  useEffect(() => {
    setCurrentValue(value || '');
  }, [value]);

  const handleToggleEdit = async () => {
    if (isEditing) {
      // Eğer onay ikonuna (save) basıldıysa backend'e gönder
      try {
        const formData = new FormData();
        formData.append(name, currentValue);
        await updateUserInfo(formData);
        onUpdate(name, currentValue); // Ana sayfadaki state'i güncelle
        setIsEditing(false);
      } catch (err) {
        alert("Güncelleme başarısız!");
        console.error(err);
      }
    } else {
      setIsEditing(true);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '15px', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}>
      <span style={{ fontWeight: 'bold', width: '120px', color: '#111' }}>{label}:</span>

      {isEditing ? (
        <input
          style={{ flex: 1, padding: '8px', borderRadius: '20px', border: '1px solid #F59256', outline: 'none' }}
          value={currentValue}
          onChange={(e) => setCurrentValue(e.target.value)}
        />
      ) : (
        <span style={{ flex: 1, color: '#555' }}>{value || 'Belirtilmemiş'}</span>
      )}

      <button
        onClick={handleToggleEdit}
        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', marginLeft: '10px' }}
        title={isEditing ? "Kaydet" : "Düzenle"}
      >
        {isEditing ? '✅' : '✏️'}
      </button>
    </div>
  );
};

export default UserDataItem;
