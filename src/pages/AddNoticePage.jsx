import React from 'react';
import styled from 'styled-components';
import AddNoticeForm from '../components/AddNoticeForm/AddNoticeForm';

const PageWrapper = styled.div`
  background-color: #FDF7F2;
  min-height: 100vh;
  padding: 60px 20px;
`;

const FormTitle = styled.h2`
  font-size: 32px;
  text-align: center;
  margin-bottom: 40px;
`;

const AddNoticePage = () => {
  return (
    <PageWrapper>
      <FormTitle>İlan Ver 🐶</FormTitle>
      <AddNoticeForm />
    </PageWrapper>
  );
};

export default AddNoticePage;