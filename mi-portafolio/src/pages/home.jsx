import React from 'react';
import '../App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

const Home = () => {
  return (
    <div className="contenedor-principal">
      {/* Eliminamos la nav de aquí porque ya está en App.js */}
      
      <section className="sobre-mi-card container my-5">
        <h2 className="text-info-custom mb-4">¿QUIÉN SOY?</h2>
        <div className="resumen-contenido">
          <p>
            Mi nombre es <strong>Martin Julian Britez</strong>. 
            Soy un apasionado del diseño visual y la creación de interfaces, enfocado en el desarrollo <strong>Front-end</strong>. 
            Me recibí de Técnico en Programación en 2024 y actualmente curso la Tecnicatura en IA en la UNAHUR.
          </p>
          
          <p>
            Mi fuerte es transformar conceptos e ideas en prototipos visuales de alta fidelidad. 
            Utilizo <strong>Figma y Photoshop</strong> para definir la estética y la experiencia de usuario, asegurando que cada proyecto tenga una identidad visual única antes de pasar al código.
          </p>

          <div className="row mt-4">
            <div className="col-md-12">
              <h3 className="h6 text-info-custom">DISEÑO Y DESARROLLO</h3>
              <ul className="list-unstyled">
                <li>• <strong>Diseño UI/UX:</strong> Creación de layouts, branding y prototipado interactivo en <strong>Figma</strong> y edición avanzada en <strong>Photoshop</strong>.</li>
                <li>• <strong>Desarrollo Visual:</strong> Implementación de sitios web con <strong>HTML y CSS</strong>, sumando interactividad con <strong>React</strong> para programas y páginas de complejidad media.</li>
                <li>• <strong>Mobile Design:</strong> Diseño y desarrollo de aplicaciones móviles con <strong>React Native</strong> para proyectos de gestión personal y finanzas.</li>
                <li>• <strong>Base Técnica:</strong> Manejo de la lógica mediante <strong>diagramas de flujo</strong> y herramientas como Python (Pandas) y C++ para dar soporte a la estructura de mis proyectos.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home; // Cambiamos 'App' por 'Home' para que coincida con la función