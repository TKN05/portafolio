import React from 'react';
import '../App.css'; 

const Proyectos = () => {
  return (
    <div className="contenedor-principal">
      <section id="proyectos" className="container my-5">
        <h2 className="text-info-custom mb-5 text-center">MIS PROYECTOS</h2>
        <div className="row g-4 justify-content-center">
          
          {/* Proyecto 1: App de Stock con Expo Go */}
<div className="col-md-6 col-lg-5">
  <div className="card h-100 bg-dark-custom">
    <div className="card-body d-flex flex-column">
      <h3 className="h5 text-info-custom">Control de Stock y Finanzas</h3>
      <p className="card-text small text-white">
        Esta aplicación nació de la necesidad de gestionar mi propio <strong>emprendimiento de venta de indumentaria</strong>, optimizando la administración manual que realizaba anteriormente. 
      </p>
      <ul className="text-white small flex-grow-1">
        <li><strong>Gestión de Inventario:</strong> Listado dinámico de ítems disponibles en stock para un control rápido de mercadería.</li>
        <li><strong>Control de Caja:</strong> Sumatoria automática de las ganancias diarias generadas por las ventas.</li>
        <li><strong>Reportes Mensuales:</strong> Generación de resúmenes automatizados para evaluar el rendimiento mensual del negocio.</li>
      </ul>
      
      {/* Link a GitHub */}
      <div className="mt-auto pt-3">
        <a 
          href="https://github.com/TKN05/AppStock.git" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-outline-info btn-sm w-100"
        >
          Ver Código en GitHub
        </a>
      </div>
      
      <div className="mt-3">
        <span className="badge bg-secondary me-1">React Native</span>
        <span className="badge bg-secondary">Expo Go</span>
      </div>
    </div>
  </div>
</div>

          {/* Proyecto 2: Gestión Documental Cooperativa */}
          <div className="col-md-6 col-lg-5">
            <div className="card h-100 bg-dark-custom">
              <div className="card-body">
                <h3 className="h5 text-info-custom">Gestión Documental de Construcción</h3>
                <p className="card-text small text-white">
                  Participé en el equipo de <strong>Front-end</strong> para una cooperativa de construcción, enfocándome en el estudio de diseño y la paleta de colores.
                </p>
                <p className="card-text small text-white">
                  El objetivo fue crear una interfaz <strong>totalmente responsiva</strong> adaptada para trabajadores y administrativos del sector, tomando como referencia la usabilidad de aplicaciones de gestión documental líderes en el mercado.
                </p>
                <div className="mt-3">
                  <span className="badge bg-secondary me-1">UI/UX Design</span>
                  <span className="badge bg-secondary">Figma</span>
                  <span className="badge bg-secondary">React</span>
                  <span className="badge bg-secondary">Premio Innovación</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Proyectos;