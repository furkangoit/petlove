// src/pages/LoginPage.jsx
import React from 'react';
import { useFormik } from 'formik';
import { loginUser } from '../api';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const AuthContainer = styled.div` display: flex; justify-content: center; align-items: center; min-height: 80vh; `;
const AuthCard = styled.div` background: white; width: 100%; max-width: 450px; padding: 40px; border-radius: 40px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); position: relative; z-index: 100; `;
const Input = styled.input` width: 100%; padding: 12px 20px; margin: 10px 0; border-radius: 40px; border: 1px solid #F59256; outline: none; `;
const AuthButton = styled.button` width: 100%; padding: 14px; background: #F59256; color: white; border: none; border-radius: 40px; font-weight: bold; cursor: pointer; margin-top: 20px; `;

const LoginPage = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    onSubmit: async (values) => {
      console.log("Form gönderiliyor:", values);
      try {
        const response = await loginUser(values);
        console.log("Login başarılı:", response);
        // Token zaten api.js içinde kaydediliyor, biz sadece yönlendiriyoruz
        alert(`Hoş geldin, ${response.name || 'Dostumuz'}!`);
        navigate('/notices'); // Giriş yapınca ilanlara gönder
        window.location.reload(); // Header'ın güncellenmesi için basit bir çözüm
      } catch (err) {
        console.error("Login hatası:", err);
        alert('Giriş hatası: ' + (err.response?.data?.message || 'Bilgilerini kontrol et'));
      }
    },
  });

  return (
    <AuthContainer>
      <AuthCard>
        <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Giriş Yap 🐾</h2>
        <form onSubmit={formik.handleSubmit}>
          <Input name="email" type="email" placeholder="Email Adresin" onChange={formik.handleChange} value={formik.values.email} />
          <Input name="password" type="password" placeholder="Şifren" onChange={formik.handleChange} value={formik.values.password} />
          <AuthButton type="submit">Giriş Yap</AuthButton>
        </form>
      </AuthCard>
    </AuthContainer>
  );
};

export default LoginPage;