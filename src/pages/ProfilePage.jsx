import React, { useState, useEffect } from 'react';
import { getUserFullInfo, getUserNotices, updateUserInfo, deleteNotice } from '../api';
import NoticeCard from '../components/NoticeCard';
import styled from 'styled-components';
import { useDispatch } from 'react-redux';
import { setUser as setReduxUser } from '../redux/authSlice';

// --- STYLED COMPONENTS ---
const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
  gap: 30px;
  @media (min-width: 768px) {
    flex-direction: row;
    align-items: flex-start;
  }
`;

const Sidebar = styled.div`
  background: #fff;
  border-radius: 40px;
  padding: 30px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.05);
  flex: 1;
  max-width: 100%;
  @media (min-width: 768px) {
    max-width: 350px;
  }
`;

const ContentArea = styled.div`
  flex: 2;
  width: 100%;
`;

const AvatarContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30px;
  position: relative;
`;

const AvatarImage = styled.img`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  background: #f0f0f0;
  margin-bottom: 15px;
  cursor: pointer;
  border: 4px solid #FDF7F2;
`;

const UploadLabel = styled.label`
  font-size: 14px;
  color: #111;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  &:hover { text-decoration: underline; }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #111;
`;

const Input = styled.input`
  padding: 12px 15px;
  border: 1px solid #F59256;
  border-radius: 40px;
  background: #FDF7F2;
  outline: none;
  font-size: 14px;
  &:focus {
    background: #fff;
    box-shadow: 0 0 0 2px rgba(245, 146, 86, 0.2);
  }
`;

const SaveButton = styled.button`
  background: #F59256;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 40px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 10px;
  transition: background 0.2s;
  &:hover { background: #e08145; }
  &:disabled { background: #ccc; cursor: not-allowed; }
`;

const TabContainer = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
`;

const TabButton = styled.button`
  padding: 10px 25px;
  border-radius: 40px;
  border: none;
  font-weight: bold;
  cursor: pointer;
  background: ${props => props.active ? '#F59256' : '#fff'};
  color: ${props => props.active ? '#fff' : '#111'};
  transition: all 0.3s;
  box-shadow: 0 2px 5px rgba(0,0,0,0.05);
`;

const NoticesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
`;

// --- COMPONENT ---
const ProfilePage = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('favorites'); // 'favorites' | 'my_ads'

  // Data State
  const [user, setUser] = useState(null);
  const [myNotices, setMyNotices] = useState([]);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    birthday: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isUpdating, setIsUpdating] = useState(false);

  // Verileri Çek
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // 1. Kullanıcı bilgilerini çek
        const userInfo = await getUserFullInfo();
        setUser(userInfo);
        setFormData({
          name: userInfo.name || '',
          email: userInfo.email || '',
          phone: userInfo.phone || '',
          city: userInfo.city || '',
          birthday: userInfo.birthday || ''
        });

        // 2. Kullanıcının ilanlarını çek
        const notices = await getUserNotices();
        setMyNotices(notices);

      } catch (err) {
        console.error("Profil verisi çekilemedi:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Input Handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // File Handler
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      // Optional: Auto upload here if desired, but user snippet in ProfilePage usually uses submit unless specified otherwise for ProfilePage specifically.
      // User provided snippet for "handleAvatarChange" in previous step but didn't say it's FOR ProfilePage.jsx explicitly, I integrated it in UserData.jsx.
      // But here I'll stick to the "Save" button flow for ProfilePage.jsx unless requested.
    }
  };

  // Update Profile
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setIsUpdating(true);
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        data.append(key, formData[key]);
      });
      if (selectedFile) {
        data.append('avatar', selectedFile);
      }

      const updatedUser = await updateUserInfo(data);
      alert("Bilgiler başarıyla güncellendi! 🐾");

      setUser(updatedUser);
      // Header'daki bilgiyi de güncelle
      dispatch(setReduxUser(updatedUser));

    } catch (err) {
      console.error("Güncelleme hatası:", err);
      alert("Güncelleme sırasında bir hata oluştu.");
    } finally {
      setIsUpdating(false);
    }
  };

  // Delete Notice logic from user snippet
  const handleDelete = async (id) => {
    if (window.confirm("Bu ilanı silmek istediğinize emin misiniz?")) {
      try {
        await deleteNotice(id);
        // İlanı listeden kaldırmak için state'i güncelle (Sayfayı yenilemeden)
        setMyNotices(prev => prev.filter(item => item._id !== id));
      } catch (err) {
        console.error("Silme hatası:", err);
      }
    }
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Yükleniyor...</div>;

  return (
    <PageContainer>
      {/* SOL: User Info */}
      <Sidebar>
        <AvatarContainer>
          <AvatarImage
            src={previewUrl || user?.avatarURL}
            alt="Avatar"
            onClick={() => document.getElementById('fileInput').click()}
          />
          <UploadLabel htmlFor="fileInput">📷 Fotoğraf Yükle</UploadLabel>
          <input
            type="file"
            id="fileInput"
            onChange={handleFileChange}
            style={{ display: 'none' }}
            accept="image/*"
          />
        </AvatarContainer>

        <h3 style={{ marginBottom: '20px' }}>Bilgilerim</h3>
        <Form onSubmit={handleUpdateSubmit}>
          <FormGroup>
            <Label>İsim</Label>
            <Input name="name" value={formData.name} onChange={handleInputChange} placeholder="İsminiz" />
          </FormGroup>
          <FormGroup>
            <Label>Email</Label>
            <Input name="email" value={formData.email} onChange={handleInputChange} placeholder="Email" disabled />
          </FormGroup>
          <FormGroup>
            <Label>Telefon</Label>
            <Input name="phone" value={formData.phone} onChange={handleInputChange} placeholder="+90..." />
          </FormGroup>
          <FormGroup>
            <Label>Doğum Tarihi</Label>
            <Input name="birthday" value={formData.birthday} onChange={handleInputChange} placeholder="DD.MM.YYYY" />
          </FormGroup>
          <FormGroup>
            <Label>Şehir</Label>
            <Input name="city" value={formData.city} onChange={handleInputChange} placeholder="Şehir" />
          </FormGroup>

          <SaveButton type="submit" disabled={isUpdating}>
            {isUpdating ? 'Güncelleniyor...' : 'Kaydet'}
          </SaveButton>
        </Form>
      </Sidebar>

      {/* SAĞ: Tabs & List */}
      <ContentArea>
        <TabContainer>
          <TabButton
            active={activeTab === 'favorites'}
            onClick={() => setActiveTab('favorites')}
          >
            Favori Dostlarım ({user?.noticesFavorites?.length || 0})
          </TabButton>
          <TabButton
            active={activeTab === 'my_ads'}
            onClick={() => setActiveTab('my_ads')}
          >
            İlanlarım ({myNotices.length})
          </TabButton>
        </TabContainer>

        {activeTab === 'favorites' && (
          <>
            {user?.noticesFavorites?.length > 0 ? (
              <NoticesGrid>
                {user.noticesFavorites.map(notice => (
                  <NoticeCard key={notice._id} notice={notice} initialFav={true} />
                ))}
              </NoticesGrid>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                <p style={{ fontSize: '18px' }}>Henüz favori dostun yok. 💔</p>
                <p>İlanlar sayfasına gidip dostlarımızı inceleyebilirsin.</p>
              </div>
            )}
          </>
        )}

        {activeTab === 'my_ads' && (
          <>
            {myNotices.length > 0 ? (
              <NoticesGrid>
                {myNotices.map(notice => (
                  <div key={notice._id} style={{ position: 'relative' }}>
                    <NoticeCard notice={notice} initialFav={false} />
                    <div style={{ position: 'absolute', top: '15px', right: '60px', zIndex: 20 }}>
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete(notice._id); }}
                        style={{
                          background: '#fff',
                          border: '1px solid red',
                          color: 'red',
                          padding: '8px 15px',
                          borderRadius: '20px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          display: 'flex',
                          gap: '5px',
                          alignItems: 'center',
                          boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                        }}
                        title="İlanı Sil"
                      >
                        🗑️ Sil
                      </button>
                    </div>
                  </div>
                ))}
              </NoticesGrid>
            ) : (
              <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
                <p style={{ fontSize: '18px' }}>Henüz hiç ilan eklemedin. 🐾</p>
                <p>Sahiplendirmek istediğin bir dostun varsa hemen ekle!</p>
              </div>
            )}
          </>
        )}
      </ContentArea>
    </PageContainer>
  );
};

export default ProfilePage;