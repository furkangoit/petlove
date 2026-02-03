// src/pages/UserPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import UserData from '../components/UserData';
import NoticeCard from '../components/NoticeCard';
import ModalApproveAction from '../components/ModalApproveAction';
import { getUserFullInfo, getUserNotices } from '../api';
import styled from 'styled-components';

const Container = styled.div`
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

const NavContainer = styled.div`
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

const UserPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // State
    const [user, setUser] = useState(null);
    const [myNotices, setMyNotices] = useState([]);
    const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'my-ads'); // 'my-ads' | 'favorites'
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    // Fetch Data
    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const userInfo = await getUserFullInfo();
                setUser(userInfo);

                const notices = await getUserNotices();
                setMyNotices(notices);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    // Handlers
    const handleLogoutConfirm = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    const handleDeleteSuccess = (id) => {
        setMyNotices(prev => prev.filter(n => n._id !== id));
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '50px' }}>Yükleniyor...</div>;

    return (
        <Container>
            {/* SOL TARAF: UserData */}
            <Sidebar>
                <UserData user={user} setUser={setUser} />

                <button
                    onClick={() => setIsLogoutModalOpen(true)}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        marginTop: '20px', background: 'none', border: 'none',
                        color: '#888', cursor: 'pointer', fontSize: '16px', fontWeight: '500'
                    }}
                >
                    🚪 Çıkış Yap
                </button>
            </Sidebar>

            {/* SAĞ TARAF: Tabs & List */}
            <ContentArea>
                <NavContainer>
                    <TabButton
                        active={activeTab === 'favorites'}
                        onClick={() => setActiveTab('favorites')}
                    >
                        Favori Dostlarım ({user?.noticesFavorites?.length || 0})
                    </TabButton>
                    <TabButton
                        active={activeTab === 'my-ads'}
                        onClick={() => setActiveTab('my-ads')}
                    >
                        İlanlarım ({myNotices.length})
                    </TabButton>
                </NavContainer>

                {activeTab === 'favorites' && (
                    <NoticesGrid>
                        {user?.noticesFavorites?.length > 0 ? (
                            user.noticesFavorites.map(notice => (
                                <NoticeCard key={notice._id} notice={notice} initialFav={true} />
                            ))
                        ) : (
                            <p style={{ color: '#777', textAlign: 'center' }}>Henüz favori dostun yok.</p>
                        )}
                    </NoticesGrid>
                )}

                {activeTab === 'my-ads' && (
                    <NoticesGrid>
                        {myNotices.length > 0 ? (
                            myNotices.map(notice => (
                                <NoticeCard
                                    key={notice._id}
                                    notice={notice}
                                    initialFav={false}
                                    isOwnNotice={true}
                                    onDeleteSuccess={handleDeleteSuccess}
                                />
                            ))
                        ) : (
                            <p style={{ color: '#777', textAlign: 'center' }}>Henüz ilan eklemedin.</p>
                        )}
                    </NoticesGrid>
                )}
            </ContentArea>

            <ModalApproveAction
                isOpen={isLogoutModalOpen}
                onClose={() => setIsLogoutModalOpen(false)}
                onConfirm={handleLogoutConfirm}
                title="Gerçekten ayrılmak istiyor musunuz?"
            />
        </Container>
    );
};

export default UserPage;