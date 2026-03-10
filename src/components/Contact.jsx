import React, { useState } from 'react';
import axios from 'axios';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({ nombre: '', telefono: '', mensaje: '' });
  const [status, setStatus] = useState({ loading: false, success: false, error: false });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: false });
    
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/contact';
      // Llamada al backend de Express real
      await axios.post(apiUrl, formData);
      setStatus({ loading: false, success: true, error: false });
      setFormData({ nombre: '', telefono: '', mensaje: '' });
      setTimeout(() => setStatus({ loading: false, success: false, error: false }), 5000);
    } catch (error) {
      console.error('Error al enviar mensaje', error);
      setStatus({ loading: false, success: false, error: true });
    }
  };

  return (
    <section id="contacto" className="section bg-light">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h2>Contactanos <span>hoy mismo</span></h2>
            <p className="mb-4 text-light">Estamos para ayudarte con tu flete o mudanza. Escribinos para pedir un presupuesto sin cargo.</p>
            
            <div className="info-item">
              <div className="info-icon"><Phone size={24} /></div>
              <div>
                <h4>Teléfono</h4>
                <p>+54 11 1234-5678</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon"><Mail size={24} /></div>
              <div>
                <h4>Email</h4>
                <p>reservas@fletesluis.com</p>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-icon"><MapPin size={24} /></div>
              <div>
                <h4>Ubicación</h4>
                <p>Capital Federal, Gran Buenos Aires.</p>
              </div>
            </div>

            <div className="mt-4">
              <a 
                href="https://wa.me/5491112345678?text=Hola,%20quisiera%20consultar%20por%20un%20servicio" 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-whatsapp w-full"
              >
                <Phone size={20} /> Conversar por WhatsApp
              </a>
            </div>
          </div>
          
          <div className="contact-form-container">
            <h3>Envianos un mensaje</h3>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre y Apellido</label>
                <input 
                  type="text" 
                  name="nombre" 
                  value={formData.nombre} 
                  onChange={handleChange} 
                  required 
                  placeholder="Tu nombre"
                />
              </div>
              
              <div className="form-group">
                <label>Teléfono</label>
                <input 
                  type="tel" 
                  name="telefono" 
                  value={formData.telefono} 
                  onChange={handleChange} 
                  required 
                  placeholder="Tu celular"
                />
              </div>
              
              <div className="form-group">
                <label>Mensaje (Origen y destino, fecha, etc.)</label>
                <textarea 
                  name="mensaje" 
                  value={formData.mensaje} 
                  onChange={handleChange} 
                  required 
                  rows="4"
                  placeholder="Escribí tu consulta..."
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary w-full mt-4" 
                disabled={status.loading}
              >
                {status.loading ? 'Enviando...' : <><Send size={20} /> Enviar Consulta</>}
              </button>
              
              {status.success && <div className="alert success">¡Mensaje enviado correctamente! Nos pondremos en contacto a la brevedad.</div>}
              {status.error && <div className="alert error">Ocurrió un error. Por favor intentá nuevamente o contactanos por WhatsApp.</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
