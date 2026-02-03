// src/components/SearchField.jsx
import React from 'react';
import styled from 'styled-components';

const SearchInput = styled.input`
  width: 100%;
  padding: 12px 20px;
  border-radius: 40px;
  border: 1px solid #F59256;
  outline: none;
`;

const SearchField = ({ value, onChange, onReset }) => (
  <div style={{ position: 'relative', width: '300px' }}>
    <SearchInput 
      value={value}
      placeholder="Dostlarımızı ismine göre ara..." 
      onChange={(e) => onChange(e.target.value)}
    />
    {value && (
      <button 
        onClick={onReset}
        style={{ position: 'absolute', right: '15px', top: '50%', transform: 'translateY(-50%)', border: 'none', background: 'none', cursor: 'pointer' }}
      >
        ✖
      </button>
    )}
  </div>
);

export default SearchField;