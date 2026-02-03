// src/components/UserData.jsx
import React, { useRef } from 'react';
import UserDataItem from './UserDataItem';
import { updateUserInfo } from '../api';
import { useDispatch } from 'react-redux';
import { setUser as setReduxUser } from '../redux/authSlice';
import styled from 'styled-components';



// --- Avatar Component (Ayrıştırılmış) ---
const UserAvatar = ({ avatarURL, onAvatarUpdate }) => {
    const fileInputRef = useRef(null); // Gizli input'a erişmek için

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Backend'e göndermek için FormData hazırlıyoruz
        const formData = new FormData();
        formData.append('avatar', file); // 'avatar' ismi backend'in beklediği isim olmalı

        try {
            const updatedUser = await updateUserInfo(formData);
            onAvatarUpdate(updatedUser.avatarURL); // Profil sayfasındaki resmi güncelle
            alert("Profil fotoğrafın başarıyla güncellendi! ✨");
        } catch (err) {
            console.error("Yükleme hatası:", err);
            // alert("Fotoğraf yüklenirken bir hata oluştu."); // Kullanıcı bazen alert istemeyebilir, konsol yeterli
        }
    };

    return (
        <div style={{ textAlign: 'center', position: 'relative', marginBottom: '20px' }}>
            {/* Profil Resmi */}
            <img
                src={avatarURL || 'https://via.placeholder.com/150'}
                alt="Profil"
                style={{ width: '150px', height: '150px', borderRadius: '40px', objectFit: 'cover' }}
            />

            {/* Görünmez Input */}
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{ display: 'none' }}
                accept="image/*"
            />

            {/* Tetikleyici Buton/Yazı */}
            <button
                onClick={() => fileInputRef.current.click()} // Resme tıklandığında input'u aç
                style={{
                    display: 'block', margin: '10px auto', background: 'none',
                    border: 'none', color: '#F59256', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold'
                }}
            >
                📷 Fotoğrafı Değiştir
            </button>
        </div>
    );
};

// --- Main Component ---
const UserData = ({ user, setUser }) => {
    const dispatch = useDispatch();

    const handleStateUpdate = (name, newValue) => {
        setUser({ ...user, [name]: newValue });
        // Redux'ı da güncelle ki Header'da değişiklik görünsün
        dispatch(setReduxUser({ ...user, [name]: newValue }));
    };

    const handleAvatarUrlUpdate = (newUrl) => {
        handleStateUpdate('avatarURL', newUrl);
    };



    return (
        <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '40px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
            {/* Profil Fotoğrafı Bölümü */}
            <UserAvatar avatarURL={user?.avatarURL} onAvatarUpdate={handleAvatarUrlUpdate} />

            <div style={{ marginTop: '30px' }}>
                <UserDataItem label="İsim" value={user?.name} name="name" onUpdate={handleStateUpdate} />
                <UserDataItem label="E-posta" value={user?.email} name="email" onUpdate={handleStateUpdate} />
                <UserDataItem label="Telefon" value={user?.phone} name="phone" onUpdate={handleStateUpdate} />
                <UserDataItem label="Doğum T." value={user?.birthday} name="birthday" onUpdate={handleStateUpdate} />
                <UserDataItem label="Şehir" value={user?.city} name="city" onUpdate={handleStateUpdate} />
            </div>


        </div>
    );
};

export default UserData;