🔮 Centro de Análisis Pokémon - Diario de Mewtwo

Aplicación web desarrollada con React y Styled Components, diseñada para simular una interfaz de gestión y análisis avanzado del universo Pokémon, con un enfoque en la interactividad y la estética basada en la paleta de colores de la Pokébola.

🌟 Características Principales

Explorador de Ensayos Interactivo: La sección "Descripción de Pokemons: Análisis Detallados" utiliza un sistema de pestañas para cargar análisis detallados sobre la biología y psique Pokémon.

Transición Dinámica: Incluye un LightningLoader que simula un "rayo de carga" durante las transiciones de contenido para mejorar la experiencia de usuario.

Diseño Unificado (Theming): Uso consistente de tonos rojos (como el rojo de la Pokébola) en acentos, títulos y bordes.

Diseño Responsivo (Responsive Design): La interfaz está optimizada para verse y funcionar correctamente en dispositivos móviles, tablets y escritorios.

Componente Reutilizable: Implementación de un componente de UI compartido para asegurar la coherencia visual en toda la aplicación.

🛠️ Tecnologías y Requisitos Técnicos

Este proyecto ha sido desarrollado cumpliendo con los siguientes requisitos técnicos obligatorios:

Framework: React

Manejador de Dependencias: npm o yarn

Bundler: Vite (Asumido en el entorno de desarrollo)

Estilado: Styled Components (Para componentes dinámicos y theming)

Navegación: Requiere React Router DOM para la navegación entre las tres pantallas principales (Home, Descripciones, y una tercera vista).

Estructura de Componentes Reutilizables

El componente clave para la uniformidad visual es:

Componente

Uso

Propósito

RedAccentCard

Reutilizable en al menos 3 vistas (e.g., Home, Descripciones)

Contenedor principal con esquinas redondeadas, sombra y un borde rojo animado (opcional) para resaltar el contenido activo, cumpliendo el requisito de componente compartido.

🚀 Instalación y Ejecución Local

Sigue estos pasos para levantar el proyecto en tu entorno local:

Clonar el repositorio:

git clone [https://github.com/TU_USUARIO/TU_REPOSITORIO.git](https://github.com/TU_USUARIO/TU_REPOSITORIO.git)
cd TU_REPOSITORIO

Instalar dependencias:

npm install

# o

yarn install

Ejecutar el proyecto:

npm run dev

# o

yarn dev

El proyecto se abrirá en tu navegador en http://localhost:5173 (o un puerto similar).

📄 Estructura de Archivos

/
├── src/
│ ├── components/
│ │ └── RedAccentCard.jsx # Componente UI reutilizable
│ ├── pages/
│ │ ├── DescriptionsPage.jsx # Vista interactiva principal (Diario de Mewtwo)
│ │ └── HomePage.jsx # Esqueleto de la página de inicio
│ └── App.jsx
└── package.json

👥 Contribución

Si encuentras errores o quieres mejorar alguna característica, ¡las contribuciones son bienvenidas!

Haz un fork del repositorio.

Crea una nueva rama (git checkout -b feature/nueva-caracteristica).

Realiza tus cambios y haz commit (git commit -m 'feat: Añade nueva característica').

Sube tus cambios (git push origin feature/nueva-caracteristica).

Abre un Pull Request.

© 2025. Micaela Carrera. Todos los derechos reservados.
