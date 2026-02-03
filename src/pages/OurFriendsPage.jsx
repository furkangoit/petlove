// src/pages/OurFriendsPage.jsx
import React, { useState, useEffect } from 'react';
import { fetchFriends } from '../api';
import styled from 'styled-components';

const FriendsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 25px;
  padding: 40px 0;
`;

const FriendCard = styled.div`
  background: white;
  border-radius: 40px;
  padding: 20px;
  box-shadow: 7px 4px 14px rgba(0, 0, 0, 0.11);
  display: flex;
  gap: 15px;
`;

const FriendImage = styled.img`
  width: 100px;
  height: 100px;
  object-fit: contain;
`;

const FriendInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
`;

const Title = styled.h3` font-size: 20px; color: #F59256; `;

const HoursWrapper = styled.div`
  position: relative;
  cursor: pointer;
  &:hover .hours-modal { display: block; }
`;

const HoursModal = styled.div`
  display: none;
  position: absolute;
  top: 20px;
  left: 0;
  background: white;
  border: 1px solid #F59256;
  border-radius: 8px;
  padding: 10px;
  z-index: 10;
  width: 200px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
`;

const OurFriendsPage = () => {
  const [friends, setFriends] = useState([]);

  useEffect(() => {
    fetchFriends().then(data => setFriends(data));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', fontSize: '32px' }}>Dostlarımıza Destek Olanlar</h2>
      
      <FriendsGrid>
        {friends.map(friend => (
          <FriendCard key={friend._id}>
            <FriendImage src={friend.imageUrl} alt={friend.title} />
            <FriendInfo>
              <Title>{friend.title}</Title>
              
              <HoursWrapper>
                <p><b>Zaman:</b> {friend.workDays?.[0]?.from || 'N/A'}</p>
                {friend.workDays && (
                  <HoursModal className="hours-modal">
                    {friend.workDays.map((day, index) => (
                      <div key={index} style={{display: 'flex', justifyContent: 'space-between', fontSize: '12px'}}>
                        <span>Gün {index + 1}:</span>
                        <span>{day.from} - {day.to}</span>
                      </div>
                    ))}
                  </HoursModal>
                )}
              </HoursWrapper>

              <p><b>Adres:</b> {friend.address}</p>
              <p><b>Email:</b> {friend.email}</p>
              <p><b>Telefon:</b> {friend.phone}</p>
            </FriendInfo>
          </FriendCard>
        ))}
      </FriendsGrid>
    </div>
  );
};

export default OurFriendsPage;