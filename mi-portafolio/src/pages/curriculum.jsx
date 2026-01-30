import React from 'react';
import '../App.css';

const Curriculum = () => {
  return (
    <div className="contenedor-principal">
      <section className="sobre-mi-card container my-5">
        {/* Cabecera del CV */}
        <header className="text-center mb-5">
  <h1 className="display-5 text-info-custom fw-bold">MARTIN JULIAN BRITEZ</h1>
  <p className="small mb-1">Juan Lavalle 897, Pontevedra | 1127335337</p>
  <p className="small mb-3">britezmartin2005@gmail.com</p>
  <div className="d-flex justify-content-center gap-3">
    <a 
      href="https://github.com/TKN05" 
      target="_blank" 
      rel="noreferrer" 
      className="btn btn-outline-info btn-sm"
    >
      GitHub: TKN05
    </a>
    <a 
      href="https://www.linkedin.com/in/martin-britez-592825349/" 
      target="_blank" 
      rel="noreferrer" 
      className="btn btn-outline-info btn-sm"
    >
      LinkedIn
    </a>
  </div>
</header>

        {/* Perfil */}
        <div className="mb-5">
          <h2 className="h5 text-info-custom border-bottom pb-2 mb-3">PERFIL</h2>
          <p className="resumen-contenido p-0">
            Técnico en Programación (2024) y estudiante de IA en la UNAHUR. Especializado en el desarrollo de interfaces (Frontend) y aplicaciones móviles con un fuerte enfoque en la experiencia de usuario (UX/UI) y la automatización de procesos. Cuento con experiencia validada en la creación de sistemas de gestión premiados y soluciones tecnológicas personalizadas para emprendimientos.
          </p>
        </div>

        {/* Experiencia Laboral */}
        <div className="mb-5">
          <h2 className="h5 text-info-custom border-bottom pb-2 mb-4">EXPERIENCIA LABORAL</h2>
          
          <div className="mb-4">
            <div className="d-flex justify-content-between flex-wrap">
              <h3 className="h6 fw-bold mb-1">Desarrollador Frontend (Pasantía) | Cooperativa de Construcción</h3>
              <span className="small text-secondary">abr 2024 - dic 2024</span>
            </div>
            <ul className="small mt-2">
              <li>Co-lideré la etapa de investigación de usuarios y diseño de interfaz (UI), definiendo paletas de colores y escalas tipográficas basadas en las herramientas cotidianas del personal.</li>
              <li>Desarrollé el módulo de visualización y filtrado dinámico de documentos técnicos, optimizando el acceso a la base de datos de obra.</li>
              <li><strong>Logro:</strong> Proyecto galardonado con el Premio a la Innovación en la Feria de Ciencias de la UNLaM.</li>
            </ul>
          </div>

          <div className="mb-4">
            <div className="d-flex justify-content-between flex-wrap">
              <h3 className="h6 fw-bold mb-1">Emprendedor y Desarrollador | Control de Stock Indumentaria</h3>
              <span className="small text-secondary">ene 2024 - dic 2024</span>
            </div>
            <ul className="small mt-2">
              <li>Programé integralmente una aplicación en React Native para la automatización del control de inventario y flujo de caja.</li>
              <li>Implementé una interfaz intuitiva para la gestión de ventas, permitiendo un monitoreo en tiempo real del rendimiento comercial.</li>
            </ul>
          </div>
        </div>

        {/* Educación */}
        <div className="mb-5">
          <h2 className="h5 text-info-custom border-bottom pb-2 mb-3">EDUCACIÓN</h2>
          <div className="d-flex justify-content-between mb-3">
            <div>
              <p className="mb-0 fw-bold">Universidad Nacional de Hurlingham (UNAHUR)</p>
              <p className="small mb-0">Tecnicatura en Inteligencia Artificial.</p>
            </div>
            <span className="small text-secondary">2025 - Presente</span>
          </div>
          <div className="d-flex justify-content-between">
            <div>
              <p className="mb-0 fw-bold">Escuela De Educación Secundaria Técnica Nº6</p>
              <p className="small mb-0">Técnico en Programación.</p>
            </div>
            <span className="small text-secondary">2018 - 2024</span>
          </div>
        </div>

        {/* Habilidades Técnicas */}
        <div className="mb-5">
          <h2 className="h5 text-info-custom border-bottom pb-2 mb-3">HABILIDADES TÉCNICAS</h2>
          <ul className="list-unstyled small">
            <li className="mb-2"><strong>Diseño:</strong> Figma (Prototipado UI/UX), Photoshop (Edición y Branding).</li>
            <li className="mb-2"><strong>Desarrollo:</strong> JavaScript (Nivel medio), React, React Native (Expo Go), Git / GitHub (Control de versiones), HTML5, CSS3 (Bootstrap).</li>
            <li className="mb-2"><strong>Lógica y Datos:</strong> Diagramas de Flujo, Python (Pandas), C++, SQL, Node.js.</li>
          </ul>
        </div>

        {/* Información Adicional */}
        <div>
          <h2 className="h5 text-info-custom border-bottom pb-2 mb-3">INFORMACIÓN ADICIONAL</h2>
          <ul className="small">
            <li><strong>Interés:</strong> Automatización de procesos e integración de modelos de IA en flujos de trabajo operativos.</li>
            <li><strong>Proyectos Académicos:</strong> Desarrollo de Habit App (2024), una aplicación basada en gamificación para la formación de hábitos.</li>
            <li><strong>Idiomas:</strong> Español (Nativo), Inglés técnico orientado a documentación de software.</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Curriculum;