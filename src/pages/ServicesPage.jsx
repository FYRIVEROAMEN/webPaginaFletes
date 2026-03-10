import React from 'react';
import Vehicles from '../components/Vehicles';
import AdditionalServices from '../components/AdditionalServices';

const ServicesPage = () => {
  return (
    <div style={{ paddingTop: '80px' }}>
      <Vehicles />
      <AdditionalServices />
    </div>
  );
};

export default ServicesPage;
