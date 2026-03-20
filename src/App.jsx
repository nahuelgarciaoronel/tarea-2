import React from 'react';
import Tarjeta from './Tarjeta';
import './App.css';

function App() {
  return (
    <div className="container-general">
      <h1 className="titulo">Tarjetas de Presentación</h1>
      <div className="tarjetas-container">
        <Tarjeta 
          nombre="Ana García"
          profesión="Desarrolladora Frontend"
          imagen="https://picsum.photos/seed/ana/200/200.jpg"
          descripcion="Apasionada por crear interfaces intuitivas y experiencias de usuario excepcionales con React y TypeScript."
        />
        <Tarjeta 
          nombre="Carlos Rodríguez"
          profesión="Diseñador UX/UI"
          imagen="https://picsum.photos/seed/carlos/200/200.jpg"
          descripcion="Especializado en diseño centrado en el usuario, creando productos digitales que combinan estética y funcionalidad."
        />
        <Tarjeta 
          nombre="María López"
          profesión="Ingeniera de Software"
          imagen="https://picsum.photos/seed/maria/200/200.jpg"
          descripcion="Desarrolladora full-stack con experiencia en arquitectura de software y mejores prácticas de desarrollo ágil."
        />
      </div>
    </div>
  );
}

export default App
