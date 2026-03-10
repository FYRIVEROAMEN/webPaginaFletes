import React from 'react';
import { Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Vehicles.css';

const vehiclesData = [
  {
    type: 'Furgón',
    price: '$35.000',
    minHours: 'Mínimo 2 horas',
    features: ['1 Acompañante', 'Carga chica', 'CABA y Pcia']
  },
  {
    type: 'Pickup',
    price: '$42.000',
    minHours: 'Mínimo 2 horas',
    popular: true,
    features: ['Especial muebles', 'Carga mediana', 'CABA y Pcia']
  },
  {
    type: 'Camión',
    price: '$65.000',
    minHours: 'Mínimo 3 horas',
    features: ['Mudanzas completas', 'Gran volumen', 'CABA y Pcia']
  }
];

const Vehicles = () => {
  return (
    <section id="vehiculos" className="section bg-white">
      <div className="container">
        <h2 className="section-title">Nuestra <span>Flota</span></h2>
        <p className="text-center mb-4">Vehículos adaptados a cada necesidad. Precios por hora.</p>
        
        <div className="vehicles-grid">
          {vehiclesData.map((vehicle, idx) => (
            <div key={idx} className={`vehicle-card ${vehicle.popular ? 'popular' : ''}`}>
              {vehicle.popular && <div className="popular-badge">Más Elegido</div>}
              <div className="vehicle-icon">
                <Truck size={40} color="var(--secondary)" />
              </div>
              <h3>{vehicle.type}</h3>
              <div className="price-tag">
                <span className="price">{vehicle.price}</span>
                <span className="unit">/hora</span>
              </div>
              <p className="min-hours">{vehicle.minHours}</p>
              
              <ul className="vehicle-features">
                {vehicle.features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
              
              <Link to="/contacto" className="btn btn-outline w-full mt-auto">
                Reservar
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vehicles;
