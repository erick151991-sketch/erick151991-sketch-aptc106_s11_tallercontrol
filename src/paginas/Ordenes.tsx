// Listado de órdenes de trabajo.
//
// A diferencia del prototipo de la semana 9, aquí la búsqueda y el filtro
// por estado sí operan sobre los datos: ambos se combinan y el resultado se
// recalcula en cada cambio.
import { useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';
import {
  IonBadge,
  IonCard,
  IonCardContent,
  IonChip,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonPage,
  IonSearchbar,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { add } from 'ionicons/icons';

import { COLOR_ESTADO, ESTADOS, miles, type Estado } from '../datos';
import { useApp } from '../estado';

export default function Ordenes() {
  const { ordenes } = useApp();
  const historia = useHistory();
  const [texto, setTexto] = useState('');
  const [filtro, setFiltro] = useState<Estado | 'Todas'>('Todas');

  const visibles = useMemo(() => {
    const busqueda = texto.trim().toLowerCase();
    return ordenes.filter((orden) => {
      const porEstado = filtro === 'Todas' || orden.estado === filtro;
      const porTexto =
        busqueda === '' ||
        orden.folio.toLowerCase().includes(busqueda) ||
        orden.patente.toLowerCase().includes(busqueda) ||
        orden.mecanico.toLowerCase().includes(busqueda) ||
        orden.motivo.toLowerCase().includes(busqueda);
      return porEstado && porTexto;
    });
  }, [ordenes, texto, filtro]);

  const activas = ordenes.filter((o) => o.estado !== 'Entregado').length;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonTitle>
            Ordenes de trabajo
            <span className="subtitulo">
              {ordenes.length} registradas, {activas} activas
            </span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonSearchbar
          placeholder="Buscar por folio, patente o mecanico"
          value={texto}
          onIonInput={(e) => setTexto(e.detail.value ?? '')}
        />

        <div
          style={{
            display: 'flex',
            gap: 6,
            overflowX: 'auto',
            padding: '0 12px 4px',
          }}
        >
          {(['Todas', ...ESTADOS] as const).map((estado) => (
            <IonChip
              key={estado}
              outline={filtro !== estado}
              color={filtro === estado ? 'secondary' : 'medium'}
              onClick={() => setFiltro(estado)}
              style={{ flex: '0 0 auto' }}
            >
              {estado}
            </IonChip>
          ))}
        </div>

        {visibles.length === 0 ? (
          <p className="vacio">
            Ninguna orden coincide con la busqueda ni con el filtro aplicado.
          </p>
        ) : (
          visibles.map((orden) => (
            <IonCard
              key={orden.folio}
              button
              onClick={() => historia.push(`/ordenes/${orden.folio}`)}
            >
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
                    {orden.folio}
                  </strong>
                  <IonBadge color={COLOR_ESTADO[orden.estado]}>
                    {orden.estado}
                  </IonBadge>
                </div>
                <p style={{ margin: '6px 0 4px', color: '#1f2d3a' }}>
                  {orden.motivo}
                </p>
                <small style={{ color: '#6b7987' }}>
                  {orden.patente} · {orden.mecanico} ·{' '}
                  {miles(orden.kilometraje)} km
                </small>
              </IonCardContent>
            </IonCard>
          ))
        )}

        <IonFab slot="fixed" vertical="bottom" horizontal="end">
          <IonFabButton
            color="secondary"
            onClick={() => historia.push('/orden-nueva')}
          >
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
}
