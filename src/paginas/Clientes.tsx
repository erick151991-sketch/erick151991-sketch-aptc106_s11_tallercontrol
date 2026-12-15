// Catálogo de clientes. Sigue el mismo patrón de tarjetas del catálogo de
// vehículos y la búsqueda filtra por nombre o por RUT.
import { useMemo, useState } from 'react';
import {
  IonBadge,
  IonCard,
  IonCardContent,
  IonContent,
  IonHeader,
  IonPage,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

import { CLIENTES, VEHICULOS } from '../datos';

export default function Clientes() {
  const [texto, setTexto] = useState('');

  const visibles = useMemo(() => {
    const busqueda = texto.trim().toLowerCase();
    if (!busqueda) return CLIENTES;
    return CLIENTES.filter(
      (c) =>
        c.nombre.toLowerCase().includes(busqueda) ||
        c.rut.toLowerCase().includes(busqueda),
    );
  }, [texto]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>
            Clientes
            <span className="subtitulo">
              {CLIENTES.length} clientes registrados
            </span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonSearchbar
          placeholder="Buscar por nombre o RUT"
          value={texto}
          onIonInput={(e) => setTexto(e.detail.value ?? '')}
        />

        {visibles.length === 0 ? (
          <p className="vacio">Ningun cliente coincide con la busqueda.</p>
        ) : (
          visibles.map((cliente) => {
            const camiones = VEHICULOS.filter(
              (v) => v.rutCliente === cliente.rut,
            ).length;
            return (
              <IonCard key={cliente.rut}>
                <IonCardContent>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                    }}
                  >
                    <strong style={{ color: 'var(--ion-color-primary)' }}>
                      {cliente.nombre}
                    </strong>
                    <IonBadge color="light">
                      {camiones === 1 ? '1 camion' : `${camiones} camiones`}
                    </IonBadge>
                  </div>
                  <small style={{ color: '#6b7987' }}>
                    {cliente.rut} · {cliente.telefono}
                  </small>
                  <br />
                  <small style={{ color: '#6b7987' }}>{cliente.correo}</small>
                </IonCardContent>
              </IonCard>
            );
          })
        )}
      </IonContent>
    </IonPage>
  );
}
