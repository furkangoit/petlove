import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addNotice } from '../../api';
// AŞAĞIDAKİ İKİ SATIR EKSİK OLDUĞU İÇİN BEYAZ EKRAN ALIYORSUN
import Step1 from './Step1';
import Step2 from './Step2';

const AddNoticeForm = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        category: 'sell', title: '', name: '', birthday: '',
        species: '', sex: '', location: '', price: '',
        avatar: null, comments: ''
    });

    const handleSubmit = async () => {
        if (!formData.avatar) {
            alert("Lütfen bir fotoğraf seçin! 📸");
            return;
        }

        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key]) {
                if (key === 'avatar') {
                    data.append('file', formData[key]);
                } else {
                    data.append(key, formData[key]);
                }
            }
        });

        try {
            await addNotice(formData.category, data);
            alert("İlanınız başarıyla eklendi! 🐾");
            navigate('/profile');
        } catch (err) {
            console.error("Hata detayı:", err);
            const msg = err.response?.data?.message || err.message || "Bir hata oluştu.";
            alert("Hata: " + msg);
        }
    };

    return (
        <div style={{ background: 'white', padding: '40px', borderRadius: '40px', maxWidth: '600px', margin: '20px auto' }}>
            {step === 1 ? (
                <Step1 formData={formData} setFormData={setFormData} onNext={() => setStep(2)} />
            ) : (
                <Step2 formData={formData} setFormData={setFormData} onBack={() => setStep(1)} onSubmit={handleSubmit} />
            )}
        </div>
    );
};

export default AddNoticeForm;