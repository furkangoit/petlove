// src/pages/NoticesPage.jsx (Güncellenmiş Versiyon)

import React, { useState, useEffect } from 'react';
import { fetchNotices, fetchCities } from '../api';
import Pagination from '../components/Pagination';
import NoticeCard from '../components/NoticeCard';
import Select from 'react-select';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ModalAttention from '../components/ModalAttention';


const NoticesPage = () => {
  const navigate = useNavigate();
  const { user } = useSelector(state => state.auth);
  // --- 1. Filtre Durumları (States) ---
  const [notices, setNotices] = useState([]);
  const [isLoading, setIsLoading] = useState(false); // Yüklenme durumu
  const [cityOptions, setCityOptions] = useState([]); // Şehir seçenekleri için state
  const [modalAttentionOpen, setModalAttentionOpen] = useState(false);


  const handleCitySearch = (inputValue) => {
    if (inputValue.length < 1) return; // En az 1 harf yazınca ara

    fetchCities(inputValue)
      .then(data => {
        const formattedOptions = data.map(city => ({
          value: city._id,
          label: city.cityEn || city.nameEn || city.name || "Bilinmeyen Konum" // Fallback string
        }));
        setCityOptions(formattedOptions);
      })
      .catch(err => {
        console.error("Şehirler çekilemedi:", err);
      });
  };

  const handleAddPetClick = () => {
    console.log("Butona basıldı!");
    const isLoggedIn = !!localStorage.getItem('token');
    if (!isLoggedIn) {
      setModalAttentionOpen(true);
    } else {
      navigate('/add-pet');
    }
  };

  const [filters, setFilters] = useState({
    category: '',
    sex: '',
    species: '',
    location: '',
    keyword: '',
    page: 1,
    limit: 12
  });
  const [totalPages, setTotalPages] = useState(1);


  // --- 2. Filtreler Değiştiğinde Otomatik Arama ---
  useEffect(() => {
    const fetchFilteredNotices = async () => {
      setIsLoading(true);
      try {
        // Dökümandaki kural: Filtreler veya Pagination değiştiğinde istek atılır
        const data = await fetchNotices(filters);
        setNotices(data.results);
        setTotalPages(data.totalPages);
      } catch (err) {
        console.error("Filtreleme hatası:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFilteredNotices();
  }, [filters]); // Bu dizi dökümandaki "her parametre değişiminde tetiklenme" kuralını sağlar

  // --- 3. Filtreleri Sıfırlama (Reset) ---
  const handleReset = () => {
    setFilters({
      category: '',
      sex: '',
      species: '',
      location: '',
      keyword: '',
      page: 1
    });
    // Eğer react-select için bir şehir listesi tutuyorsan onu da boşalt
    if (typeof setLocations === 'function') setLocations([]);
  };

  return (
    <div style={{ padding: '30px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '30px', margin: 0 }}>Dostlarımızı Keşfet</h2>
        <button
          onClick={handleAddPetClick}
          style={{
            backgroundColor: '#F59256', color: 'white', border: 'none',
            padding: '10px 20px', borderRadius: '40px', fontWeight: 'bold',
            display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
          }}
        >
          <span>İlan Ekle</span> <span style={{ fontSize: '20px' }}>+</span>
        </button>
      </div>

      {/* --- TITLE / SEARCH BÖLÜMÜ --- */}
      <section style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '40px' }}>
        <input
          placeholder="Kelime ile ara..."
          onChange={(e) => setFilters({ ...filters, keyword: e.target.value, page: 1 })}
          style={{ padding: '10px', borderRadius: '20px', border: '1px solid #F59256' }}
        />

        <select onChange={(e) => setFilters({ ...filters, category: e.target.value, page: 1 })}>
          <option value="">Tüm Kategoriler</option>
          <option value="sell">Satılık</option>
          <option value="lost-found">Kayıp</option>
          <option value="in-good-hands">Sahiplendirme</option>
        </select>

        <select onChange={(e) => setFilters({ ...filters, sex: e.target.value, page: 1 })}>
          <option value="">Cinsiyet</option>
          <option value="male">Erkek</option>
          <option value="female">Dişi</option>
        </select>

        {/* Şehir seçimi için react-select (manuel handle) */}
        <div style={{ minWidth: 200 }}>
          <Select
            options={cityOptions}
            filterOption={false} // Client-side filtrelemeyi kapatıyoruz (API yapıyor)
            onInputChange={handleCitySearch} // Kullanıcı yazdıkça çalışır
            placeholder="Konum Seçin (Örn: Kyiv)"
            isClearable
            onChange={(option) => setFilters({ ...filters, location: option ? option.value : '', page: 1 })}
            noOptionsMessage={({ inputValue }) => inputValue.length > 2 ? "Sonuç bulunamadı" : "Şehir aramaya başlayın (en az 3 harf)..."}
            styles={{
              control: (base) => ({
                ...base,
                borderRadius: '40px',
                borderColor: '#F59256',
                minWidth: '200px'
              }),
              menu: (base) => ({
                ...base,
                zIndex: 9999
              })
            }}
            value={filters.location && cityOptions.find(c => c.value === filters.location) || null}
          />
        </div>

        <button type="button" onClick={handleReset} style={{ color: '#F59256', background: 'none', border: 'none', cursor: 'pointer' }}>
          Reset
        </button>
      </section>

      {/* --- NOTICES LIST --- */}
      {/* --- NOTICES LIST --- */}
      {!isLoading && notices.length === 0 ? (
        <div style={{ textAlign: 'center', width: '100%', marginTop: '50px', fontSize: '20px', fontWeight: '500', color: '#888' }}>
          Üzgünüz, aradığınız kriterde bir dostumuz bulunamadı 🐾
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px', opacity: isLoading ? 0.5 : 1 }}>
          {notices.map(notice => {
            const isFav = user?.noticesFavorites?.some(fav => fav._id === notice._id);
            return <NoticeCard key={notice._id} notice={notice} initialFav={isFav} />;
          })}
        </div>
      )}

      {/* --- PAGINATION --- */}
      {totalPages > 1 && (
        <Pagination
          current={filters.page}
          total={totalPages}
          onPageChange={(newPage) => setFilters({ ...filters, page: newPage })}
        />
      )}

      <ModalAttention
        isOpen={modalAttentionOpen}
        onClose={() => setModalAttentionOpen(false)}
      />
    </div>
  );
};

export default NoticesPage;