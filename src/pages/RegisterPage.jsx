import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { registerUser } from '../api';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const AuthContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 20px;
`;

const AuthCard = styled.div`
  background: white;
  width: 100%;
  max-width: 450px;
  padding: 40px;
  border-radius: 40px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 20px;
  margin: 10px 0;
  border-radius: 40px;
  border: 1px solid #F59256;
  outline: none;
`;

const AuthButton = styled.button`
  width: 100%;
  padding: 14px;
  background: #F59256;
  color: white;
  border: none;
  border-radius: 40px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 20px;
`;

// --- COMPONENT ---
const RegisterPage = () => {
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema: Yup.object({
      name: Yup.string().required('İsim gerekli'),
      email: Yup.string().email('Geçersiz email').required('Email gerekli'),
      password: Yup.string().min(6, 'En az 6 karakter').required('Şifre gerekli'),
    }),
    onSubmit: async (values) => {
      try {
        await registerUser(values);
        alert('Kayıt başarılı! Şimdi giriş yapabilirsin.');
        navigate('/login');
      } catch (err) {
        alert('Kayıt hatası: ' + err.response?.data?.message);
      }
    },
  });

  return (
    <AuthContainer>
      <AuthCard>
        <h2 style={{textAlign: 'center', marginBottom: '20px'}}>Kayıt Ol 🐾</h2>
        <form onSubmit={formik.handleSubmit}>
          <Input name="name" placeholder="Adın Soyadın" onChange={formik.handleChange} />
          <Input name="email" placeholder="Email Adresin" onChange={formik.handleChange} />
          <Input name="password" type="password" placeholder="Şifren" onChange={formik.handleChange} />
          <AuthButton type="submit">Hemen Katıl</AuthButton>
        </form>
      </AuthCard>
    </AuthContainer>
  );
};

// İŞTE BU SATIR EKSİKTİ:
export default RegisterPage;