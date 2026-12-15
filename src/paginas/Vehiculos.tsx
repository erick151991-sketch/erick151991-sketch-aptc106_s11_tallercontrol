// Catálogo de vehículos. La búsqueda filtra por patente, marca o modelo y
// cada tarjeta muestra cuántas órdenes tiene ese camión en el listado.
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

import { VEHICULOS, buscarCliente } from '../datos';
import { useApp } from '../estado';

export default function Vehiculos() {
  const { ordenes } = useApp();
  const [texto, setTexto] = useState('');

  const visibles = useMemo(() => {
    const busqueda = texto.trim().toLowerCase();
    if (!busqueda) return VEHICULOS;
    return VEHICULOS.filter(
      (v) =>
        v.patente.toLowerCase().includes(busqueda) ||
        v.marca.toLowerCase().includes(busqueda) ||
        v.modelo.toLowerCase().includes(busqueda),
    );
  }, [texto]);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>
            Vehiculos
            <span className="subtitulo">
              {VEHICULOS.length} camiones registrados
            </span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonSearchbar
          placeholder="Buscar por patente o marca"
          value={texto}
          onIonInput={(e) => setTexto(e.detail.value ?? '')}
        />

        {visibles.length === 0 ? (
          <p className="vacio">Ningun vehiculo coincide con la busqueda.</p>
        ) : (
          visibles.map((vehiculo) => {
            const cliente = buscarCliente(vehiculo.rutCliente);
            const cuantas = ordenes.filter(
              (o) => o.patente === vehiculo.patente,
            ).length;
            return (
              <IonCard key={vehiculo.patente}>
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
                      {vehiculo.patente}
                    </strong>
                    <IonBadge color="light">
                      {cuantas === 1 ? '1 orden' : `${cuantas} ordenes`}
                    </IonBadge>
                  </div>
                  <p style={{ margin: '6px 0 4px', color: '#1f2d3a' }}>
                    {vehiculo.marca} {vehiculo.modelo} - {vehiculo.anio}
                  </p>
                  <small style={{ color: '#6b7987' }}>
                    {cliente ? cliente.nombre : 'Sin cliente asociado'}
                  </small>
                </IonCardContent>
              </IonCard>
            );
          })
        )}
      </IonContent>
    </IonPage>
  );
}
