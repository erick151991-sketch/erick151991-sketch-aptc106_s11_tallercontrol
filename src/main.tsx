import React from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';
import { ProveedorApp } from './estado';

// Hojas de estilo de Ionic. El orden importa: primero el núcleo y después
// las utilidades y el tema propio del proyecto.
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import './theme/variables.css';

const contenedor = document.getElementById('root');
if (!contenedor) {
  throw new Error('No se encontro el elemento raiz de la aplicacion.');
}

createRoot(contenedor).render(
  <React.StrictMode>
    <ProveedorApp>
      <App />
    </ProveedorApp>
  </React.StrictMode>,
);
