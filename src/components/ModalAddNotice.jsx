// src/components/ModalAddNotice.jsx
import React, { useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { collection, addDoc } from 'firebase/firestore';
import { db, auth } from '../firebase/config';
import styled from 'styled-components';

// --- STYLES ---
const Backdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(17, 17, 17, 0.6);
  backdrop-filter: blur(4px);
  z-index: 100;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow-y: auto;
`;

const ModalContent = styled.div`
  background: #fff;
  width: 100%;
  max-width: 608px;
  border-radius: 40px;
  padding: 40px;
  position: relative;
  max-height: 90vh;
  overflow-y: auto;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 20px;
  right: 20px;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: none;
  background: #FDF7F2;
  cursor: pointer;
  &:hover { background: #F59256; color: white; }
`;

const Title = styled.h2` text-align: center; margin-bottom: 20px; font-size: 24px; color: #111; `;

const Input = styled.input`
  width: 100%;
  padding: 10px 16px;
  margin-bottom: 10px;
  border: 1px solid #F59256;
  border-radius: 40px;
  background: #FDF7F2;
  outline: none;
  color: #111;
`;

const Label = styled.label` display: block; font-weight: 500; margin: 10px 0 5px 0; color: #111; `;

const SubmitButton = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 20px;
  border-radius: 40px;
  background: #F59256;
  color: white;
  border: none;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  &:disabled { background: #ccc; }
`;

const ErrorText = styled.div` color: #F59256; font-size: 12px; margin-bottom: 5px; `;

// --- COMPONENT ---
const ModalAddNotice = ({ onClose }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formik = useFormik({
    initialValues: {
      category: 'sell',
      title: '',
      name: '',
      breed: '',
      price: '',
      location: '',
      image: null,
    },
    validationSchema: Yup.object({
      title: Yup.string().required('Başlık zorunludur'),
      name: Yup.string().required('İsim zorunludur'),
      breed: Yup.string().required('Irk zorunludur'),
      price: Yup.number().when('category', {
        is: 'sell',
        then: (schema) => schema.required('Fiyat zorunludur'),
        otherwise: (schema) => schema.notRequired(),
      }),
      location: Yup.string().required('Konum zorunludur'),
    }),
    onSubmit: async (values) => {
      setIsSubmitting(true);
      try {
        let imageURL = "https://via.placeholder.com/150";

        // 1. CLOUDINARY YÜKLEME (dlueodlhk: Cloud Name, petlove_preset: Preset Name)
        if (values.image) {
          const formData = new FormData();
          formData.append('file', values.image);
          formData.append('upload_preset', 'petlove_preset');

          const response = await fetch(
            `https://api.cloudinary.com/v1_1/dlueodlhk/image/upload`,
            { method: 'POST', body: formData }
          );

          const data = await response.json();
          if (data.secure_url) {
            imageURL = data.secure_url;
          }
        }

        // 2. FIRESTORE KAYIT
        await addDoc(collection(db, "notices"), {
          category: values.category,
          title: values.title,
          name: values.name,
          breed: values.breed,
          price: values.price || null,
          location: values.location,
          imageURL: imageURL,
          ownerId: auth.currentUser?.uid || "anonim",
          createdAt: new Date().toISOString()
        });

        alert("İlan başarıyla eklendi! 🐾");
        onClose();
        window.location.reload();

      } catch (error) {
        console.error("Hata:", error);
        alert("Bir sorun oluştu: " + error.message);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  return (
    <Backdrop onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>X</CloseButton>
        <Title>İlan Ekle 🐱</Title>

        <form onSubmit={formik.handleSubmit}>
          <Label>Kategori:</Label>
          <select
            name="category"
            value={formik.values.category}
            onChange={formik.handleChange}
            style={{ width: '100%', padding: '10px', borderRadius: '40px', border: '1px solid #F59256', outline: 'none' }}
          >
            <option value="sell">Satılık</option>
            <option value="lost-found">Kayıp / Bulundu</option>
            <option value="for-free">Sahiplendirme</option>
          </select>

          <Label>İlan Başlığı</Label>
          <Input name="title" onChange={formik.handleChange} value={formik.values.title} placeholder="Örn: Tatlı bir kedi" />
          {formik.touched.title && formik.errors.title && <ErrorText>{formik.errors.title}</ErrorText>}

          <Label>Hayvanın Adı</Label>
          <Input name="name" onChange={formik.handleChange} value={formik.values.name} placeholder="Örn: Boncuk" />
          {formik.touched.name && formik.errors.name && <ErrorText>{formik.errors.name}</ErrorText>}

          <Label>Türü / Irkı</Label>
          <Input name="breed" onChange={formik.handleChange} value={formik.values.breed} placeholder="Örn: British Shorthair" />
          {formik.touched.breed && formik.errors.breed && <ErrorText>{formik.errors.breed}</ErrorText>}

          <Label>Konum</Label>
          <Input name="location" onChange={formik.handleChange} value={formik.values.location} placeholder="Örn: İstanbul" />
          {formik.touched.location && formik.errors.location && <ErrorText>{formik.errors.location}</ErrorText>}

          {formik.values.category === 'sell' && (
            <>
              <Label>Fiyat ($)</Label>
              <Input name="price" type="number" onChange={formik.handleChange} value={formik.values.price} placeholder="0" />
            </>
          )}

          <Label>Fotoğraf</Label>
          <input
            type="file"
            accept="image/*"
            onChange={(event) => {
              formik.setFieldValue("image", event.currentTarget.files[0]);
            }}
            style={{ marginBottom: '10px' }}
          />

          <SubmitButton type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Yükleniyor...' : 'İlanı Yayınla'}
          </SubmitButton>
        </form>
      </ModalContent>
    </Backdrop>
  );
};

// BU SATIRIN EKSİK OLMAMASI GEREKİYOR:
export default ModalAddNotice;