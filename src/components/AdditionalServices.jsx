import React from 'react';
import { Wrench, Luggage, User, Grid, ArrowUp, BoxSelect, Package } from 'lucide-react';
import './AdditionalServices.css';

const additionalServicesData = [
  { icon: <Wrench size={32} />, title: 'Herramientas', price: 'INCLUIDO', isIncluded: true },
  { icon: <Luggage size={32} />, title: 'Carros y Mantas', price: 'INCLUIDO', isIncluded: true },
  { icon: <User size={32} />, title: 'Ayudante', price: '$9.100', subtitle: 'Por hora' },
  { icon: <Grid size={32} />, title: 'Canasto', price: '$6.600', subtitle: '(60cm x 60cm)' },
  { icon: <ArrowUp size={32} />, title: 'Por escalera', price: '$13.300', subtitle: 'Por ayudante, se cobra por única vez.' },
  { icon: <BoxSelect size={32} />, title: 'En altura', price: '$24.400', subtitle: 'Por piso, cada mueble' },
  { icon: <Package size={32} />, title: 'Embalaje', price: 'Consultar', subtitle: '' },
];

const AdditionalServices = () => {
  return (
    <section className="additional-services section bg-dark">
      <div className="container">
        <h2 className="section-title text-primary">Servicios Adicionales</h2>
        
        <div className="additional-grid">
          {additionalServicesData.map((service, idx) => (
            <div key={idx} className="additional-card">
              <div className={`icon-circle ${service.isIncluded ? 'icon-included' : 'icon-extra'}`}>
                {service.icon}
              </div>
              <h4 className="service-name">{service.title}</h4>
              <div className={`service-price ${service.isIncluded ? 'badge-included' : ''}`}>
                {service.price}
              </div>
              {service.subtitle && <p className="service-subtitle">{service.subtitle}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdditionalServices;
