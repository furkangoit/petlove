import styled from 'styled-components';

export const FormWrapper = styled.div`
  background: white;
  padding: 40px;
  border-radius: 40px;
  max-width: 600px;
  margin: 0 auto;
`;

export const CategoryLabel = styled.label`
  padding: 10px 28px;
  border: 2px solid #F59256;
  border-radius: 40px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s ease;
  
  /* Aktif olan kategori turuncu olur, olmayan şeffaf */
  background-color: ${props => props.$active ? '#F59256' : 'transparent'};
  color: ${props => props.$active ? 'white' : '#F59256'};

  input { display: none; } /* Radyo butonunu gizle */

  &:hover {
    background-color: #F59256;
    color: white;
  }
`;

export const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid rgba(245, 146, 86, 0.5);
  border-radius: 40px;
  margin-top: 8px;
  margin-bottom: 20px;
  outline: none;
  &:focus { border-color: #F59256; }
`;