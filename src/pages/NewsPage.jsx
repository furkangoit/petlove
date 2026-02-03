// src/pages/NewsPage.jsx
import React, { useState, useEffect } from 'react';
import { fetchNews } from '../api';
import styled from 'styled-components';

// --- STYLES ---
const NewsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 30px;
  padding: 40px 0;
`;

const NewsCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-top: 5px solid #F59256; /* Turuncu vurgu */
`;

const NewsTitle = styled.h3`
  font-size: 20px;
  color: #111;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 2; /* Başlığı 2 satırla sınırla */
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const NewsText = styled.p`
  font-size: 14px;
  color: #111;
  line-height: 1.5;
  margin-bottom: 20px;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const DateText = styled.span` color: #888; font-size: 14px; `;
const ReadMore = styled.a` color: #F59256; font-weight: bold; text-decoration: none; `;

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getNews = async () => {
      setLoading(true);
      try {
        const data = await fetchNews(search);
        setNews(data.results || []);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    getNews();
  }, [search]);

  return (
    <div style={{padding: '20px'}}>
      <h2 style={{textAlign: 'center', fontSize: '32px'}}>Haberler</h2>
      
      {/* Arama Çubuğu */}
      <div style={{textAlign: 'center', margin: '20px 0'}}>
        <input 
          type="text" 
          placeholder="Haberlerde ara..." 
          onChange={(e) => setSearch(e.target.value)}
          style={{padding: '10px 20px', borderRadius: '20px', border: '1px solid #F59256', width: '300px'}}
        />
      </div>

      {loading ? <p style={{textAlign: 'center'}}>Haberler yükleniyor...</p> : (
        <NewsGrid>
          {news.map(item => (
            <NewsCard key={item._id}>
              <div>
                <NewsTitle>{item.title}</NewsTitle>
                <NewsText>{item.text.substring(0, 150)}...</NewsText>
              </div>
              <CardFooter>
                <DateText>{new Date(item.date).toLocaleDateString('tr-TR')}</DateText>
                <ReadMore href={item.url} target="_blank">Devamını Oku</ReadMore>
              </CardFooter>
            </NewsCard>
          ))}
        </NewsGrid>
      )}
    </div>
  );
};

export default NewsPage;