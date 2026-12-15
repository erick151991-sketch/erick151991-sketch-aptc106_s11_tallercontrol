// Pantalla de ingreso.
//
// Valida contra las credenciales de demostración y ofrece además un acceso
// sin conexión, pensado para revisar el prototipo cuando el servicio web
// de Django no está levantado.
import { useState, type FormEvent } from 'react';
import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonList,
  IonNote,
  IonPage,
  IonText,
} from '@ionic/react';

import { useApp } from '../estado';

export default function Ingreso() {
  const { entrar, entrarSinConexion } = useApp();
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    if (!entrar(usuario, clave)) {
      setError('Usuario o clave incorrectos.');
      return;
    }
    setError('');
  }

  return (
    <IonPage>
      <IonContent className="ion-padding">
        <div style={{ maxWidth: 420, margin: '0 auto', paddingTop: 48 }}>
          <IonText color="primary">
            <h1 style={{ margin: 0, fontSize: 30, fontWeight: 700 }}>
              TallerControl
            </h1>
          </IonText>
          <IonNote>Diesel Norte, Santiago</IonNote>

          <form onSubmit={enviar} style={{ marginTop: 28 }}>
            <IonList inset>
              <IonItem>
                <IonInput
                  label="Usuario"
                  labelPlacement="floating"
                  autocomplete="username"
                  value={usuario}
                  onIonInput={(e) => setUsuario(e.detail.value ?? '')}
                />
              </IonItem>
              <IonItem>
                <IonInput
                  label="Clave"
                  labelPlacement="floating"
                  type="password"
                  autocomplete="current-password"
                  value={clave}
                  onIonInput={(e) => setClave(e.detail.value ?? '')}
                />
              </IonItem>
            </IonList>

            {error ? (
              <IonText color="danger">
                <p style={{ fontSize: 13, margin: '0 16px 12px' }}>{error}</p>
              </IonText>
            ) : null}

            <IonButton expand="block" type="submit" color="secondary">
              Ingresar
            </IonButton>
            <IonButton
              expand="block"
              fill="outline"
              style={{ marginTop: 10 }}
              onClick={entrarSinConexion}
            >
              Continuar sin conexion
            </IonButton>
          </form>

          <IonNote
            style={{ display: 'block', marginTop: 24, fontSize: 12 }}
          >
            Credenciales de demostracion: jefetaller / taller2026
          </IonNote>
        </div>
      </IonContent>
    </IonPage>
  );
}
