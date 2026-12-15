// Perfil de la sesión. Muestra el usuario, los datos de la aplicación y el
// resumen de las órdenes por estado, y permite cerrar la sesión.
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

import { ESTADOS } from '../datos';
import { useApp } from '../estado';

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="dato">
      <span className="etiqueta">{etiqueta}</span>
      <span className="valor">{valor}</span>
    </div>
  );
}

export default function Perfil() {
  const { usuario, ordenes, salir } = useApp();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>
            Perfil
            <span className="subtitulo">{usuario}</span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Sesion</IonCardSubtitle>
          </IonCardHeader>
          <IonCardContent>
            <Dato etiqueta="Usuario" valor={usuario} />
            <Dato
              etiqueta="Rol"
              valor={usuario === 'invitado' ? 'Solo lectura' : 'Jefe de taller'}
            />
            <Dato etiqueta="Sucursal" valor="Diesel Norte, Santiago" />
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Aplicacion</IonCardSubtitle>
          </IonCardHeader>
          <IonCardContent>
            <Dato etiqueta="Version" valor="1.0.0" />
            <Dato etiqueta="Framework" valor="Ionic React con Capacitor" />
            <Dato etiqueta="Servicio web" valor="TallerControl Django" />
            <Dato etiqueta="Modo" valor="Datos de demostracion" />
          </IonCardContent>
        </IonCard>

        <IonCard>
          <IonCardHeader>
            <IonCardSubtitle>Ordenes por estado</IonCardSubtitle>
          </IonCardHeader>
          <IonCardContent>
            {ESTADOS.map((estado) => (
              <Dato
                key={estado}
                etiqueta={estado}
                valor={String(ordenes.filter((o) => o.estado === estado).length)}
              />
            ))}
          </IonCardContent>
        </IonCard>

        <div className="aviso">
          Esta version resuelve la navegacion, la busqueda, los filtros y el
          alta de ordenes contra datos en memoria. La sincronizacion con el
          servicio web de Django queda planificada para la etapa siguiente.
        </div>

        <div className="ion-padding">
          <IonButton expand="block" fill="outline" onClick={salir}>
            Cerrar sesion
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
}
