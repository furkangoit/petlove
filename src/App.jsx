// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import NoticesPage from './pages/NoticesPage';
import NewsPage from './pages/NewsPage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import UserPage from './pages/UserPage';
import OurFriendsPage from './pages/OurFriendsPage';
import AddNoticeForm from './components/AddNoticeForm/AddNoticeForm';

function App() {
  return (
    <>
      <Header /> {/* Header her sayfada üstte görünsün */}
      <Routes>
        <Route path="/" element={<Navigate to="/notices" />} />
        {/* path isminin küçük harf ve "notices" olduğundan emin ol */}
        <Route path="/notices" element={<NoticesPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/friends" element={<OurFriendsPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/profile" element={<UserPage />} />
        <Route path="/add-pet" element={<AddNoticeForm />} />
        {/* Diğer rotalar... */}
      </Routes>
    </>
  );
}

export default App;