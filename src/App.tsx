// Raíz de la aplicación.
//
// Define las rutas y la barra de pestañas inferior. Se usa el enrutador por
// hash y no el de rutas limpias porque la aplicación se publica como sitio
// estático en GitHub Pages, donde una recarga sobre /ordenes devolvería un
// error 404 al no existir ese archivo en el servidor.
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';
import { IonReactHashRouter } from '@ionic/react-router';
import {
  clipboardOutline,
  busOutline,
  peopleOutline,
  settingsOutline,
} from 'ionicons/icons';

import { useApp } from './estado';
import Ingreso from './paginas/Ingreso';
import Ordenes from './paginas/Ordenes';
import Detalle from './paginas/Detalle';
import Formulario from './paginas/Formulario';
import Vehiculos from './paginas/Vehiculos';
import Clientes from './paginas/Clientes';
import Perfil from './paginas/Perfil';

setupIonicReact({ mode: 'md' });

export default function App() {
  const { sesion } = useApp();

  return (
    <IonApp>
      <IonReactHashRouter>
        {!sesion ? (
          // Sin sesión iniciada toda ruta lleva a la pantalla de ingreso.
          <IonRouterOutlet>
            <Route path="/ingreso" component={Ingreso} exact />
            <Route render={() => <Redirect to="/ingreso" />} />
          </IonRouterOutlet>
        ) : (
          <IonTabs>
            <IonRouterOutlet>
              <Route path="/ordenes" component={Ordenes} exact />
              {/* La ruta del formulario va fuera de /ordenes para que el
                  parametro :folio del detalle no la capture. */}
              <Route path="/orden-nueva" component={Formulario} exact />
              <Route path="/ordenes/:folio" component={Detalle} exact />
              <Route path="/vehiculos" component={Vehiculos} exact />
              <Route path="/clientes" component={Clientes} exact />
              <Route path="/perfil" component={Perfil} exact />
              <Route exact path="/" render={() => <Redirect to="/ordenes" />} />
              <Route
                path="/ingreso"
                render={() => <Redirect to="/ordenes" />}
                exact
              />
            </IonRouterOutlet>

            <IonTabBar slot="bottom">
              <IonTabButton tab="ordenes" href="/ordenes">
                <IonIcon icon={clipboardOutline} />
                <IonLabel>Ordenes</IonLabel>
              </IonTabButton>
              <IonTabButton tab="vehiculos" href="/vehiculos">
                <IonIcon icon={busOutline} />
                <IonLabel>Vehiculos</IonLabel>
              </IonTabButton>
              <IonTabButton tab="clientes" href="/clientes">
                <IonIcon icon={peopleOutline} />
                <IonLabel>Clientes</IonLabel>
              </IonTabButton>
              <IonTabButton tab="perfil" href="/perfil">
                <IonIcon icon={settingsOutline} />
                <IonLabel>Perfil</IonLabel>
              </IonTabButton>
            </IonTabBar>
          </IonTabs>
        )}
      </IonReactHashRouter>
    </IonApp>
  );
}
