// src/components/Header.jsx
import React, { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCurrentUser } from '../api';
import { setUser } from '../redux/authSlice';
import styled from 'styled-components';

// --- STYLES ---
const Nav = styled.nav` display: flex; gap: 20px; align-items: center; `;
const LogoutButton = styled.button`
  background: #F59256;
  border: none;
  color: white;
  padding: 10px 28px;
  border-radius: 40px;
  cursor: pointer;
  font-weight: bold;
  font-size: 16px;
  transition: background 0.3s;
  &:hover { background: #e08145; }
`;

// --- COMPONENT ---
const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  // Token kontrolü yine de yapılabilir ama user state'i asıl belirleyici olacak
  const hasToken = !!localStorage.getItem('token');

  useEffect(() => {
    // Sayfa yenilendiğinde user state boşsa ve token varsa kullanıcıyı çek
    if (hasToken && !user) {
      fetchCurrentUser()
        .then(data => dispatch(setUser(data)))
        .catch(() => {
          localStorage.removeItem('token');
        });
    }
  }, [hasToken, user, dispatch]);

  const handleLogout = () => {
    localStorage.removeItem('token'); // Anahtarı sil
    alert("Başarıyla çıkış yapıldı. Tekrar bekleriz! 🐾");
    dispatch(setUser(null)); // Redux state temizle
    navigate('/');
  };

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 50px', background: '#FDF7F2' }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold', cursor: 'pointer' }} onClick={() => navigate('/')}>pet<span>love</span></div>

      <Nav>
        <NavLink to="/news">Haberler</NavLink>
        <NavLink to="/notices">İlanlar</NavLink>
        <NavLink to="/friends">Arkadaşlar</NavLink>

        {hasToken ? (
          // GİRİŞ YAPILDIYSA GÖRÜNECEK KISIM (Tasarım: Logout Button | User Info)
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginLeft: '20px' }}>
            <LogoutButton onClick={handleLogout}>Çıkış Yap</LogoutButton>

            <NavLink to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
              {user?.avatarURL ? (
                <img src={user.avatarURL} alt={user.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#F59256', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
              )}
              <span style={{ fontWeight: '500', color: '#F59256', fontSize: '16px' }}>{user?.name || "Kullanıcı"}</span>
            </NavLink>
          </div>
        ) : (
          // GİRİŞ YAPILMADIYSA GÖRÜNECEK KISIM
          <>
            <NavLink to="/login">Giriş Yap</NavLink>
            <NavLink to="/register" style={{ background: '#F59256', color: 'white', padding: '8px 20px', borderRadius: '40px' }}>Kayıt Ol</NavLink>
          </>
        )}
      </Nav>
    </header>
  );
};

export default Header;