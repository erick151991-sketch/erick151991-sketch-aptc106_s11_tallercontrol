// Detalle de una orden de trabajo.
//
// Lee el folio desde la ruta y muestra la orden, su vehículo y su cliente.
// Permite además cambiar el estado, que es la única operación de escritura
// que el prototipo resuelve sobre una orden ya creada.
import { useParams } from 'react-router-dom';
import {
  IonBackButton,
  IonBadge,
  IonButtons,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonContent,
  IonHeader,
  IonItem,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

import {
  COLOR_ESTADO,
  ESTADOS,
  buscarVehiculo,
  clienteDeVehiculo,
  miles,
  type Estado,
} from '../datos';
import { useApp } from '../estado';

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="dato">
      <span className="etiqueta">{etiqueta}</span>
      <span className="valor">{valor}</span>
    </div>
  );
}

export default function Detalle() {
  const { folio } = useParams<{ folio: string }>();
  const { ordenes, cambiarEstado } = useApp();
  const orden = ordenes.find((o) => o.folio === folio);

  const vehiculo = orden ? buscarVehiculo(orden.patente) : undefined;
  const cliente = orden ? clienteDeVehiculo(orden.patente) : undefined;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/ordenes" text="" />
          </IonButtons>
          <IonTitle>
            Detalle de la orden
            <span className="subtitulo">{folio}</span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {!orden ? (
          <p className="vacio">No se encontro la orden {folio}.</p>
        ) : (
          <>
            <IonCard>
              <IonCardHeader>
                <IonCardSubtitle>{orden.folio}</IonCardSubtitle>
                <IonBadge color={COLOR_ESTADO[orden.estado]}>
                  {orden.estado}
                </IonBadge>
              </IonCardHeader>
              <IonCardContent>
                <Dato etiqueta="Motivo de ingreso" valor={orden.motivo} />
                <Dato etiqueta="Fecha de ingreso" valor={orden.fechaIngreso} />
                <Dato
                  etiqueta="Kilometraje"
                  valor={`${miles(orden.kilometraje)} km`}
                />
                <Dato etiqueta="Mecanico asignado" valor={orden.mecanico} />
              </IonCardContent>
            </IonCard>

            <IonCard>
              <IonCardHeader>
                <IonCardSubtitle>Vehiculo</IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent>
                <Dato etiqueta="Patente" valor={orden.patente} />
                <Dato
                  etiqueta="Marca y modelo"
                  valor={
                    vehiculo ? `${vehiculo.marca} ${vehiculo.modelo}` : 'Sin dato'
                  }
                />
                <Dato
                  etiqueta="Ano"
                  valor={vehiculo ? String(vehiculo.anio) : 'Sin dato'}
                />
              </IonCardContent>
            </IonCard>

            <IonCard>
              <IonCardHeader>
                <IonCardSubtitle>Cliente</IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent>
                <Dato
                  etiqueta="Razon social"
                  valor={cliente ? cliente.nombre : 'Sin dato'}
                />
                <Dato etiqueta="RUT" valor={cliente ? cliente.rut : 'Sin dato'} />
                <Dato
                  etiqueta="Telefono"
                  valor={cliente ? cliente.telefono : 'Sin dato'}
                />
              </IonCardContent>
            </IonCard>

            <IonCard>
              <IonCardHeader>
                <IonCardSubtitle>Cambiar estado</IonCardSubtitle>
              </IonCardHeader>
              <IonCardContent>
                <IonItem lines="none">
                  <IonSelect
                    label="Estado de la orden"
                    labelPlacement="stacked"
                    value={orden.estado}
                    onIonChange={(e) =>
                      cambiarEstado(orden.folio, e.detail.value as Estado)
                    }
                  >
                    {ESTADOS.map((estado) => (
                      <IonSelectOption key={estado} value={estado}>
                        {estado}
                      </IonSelectOption>
                    ))}
                  </IonSelect>
                </IonItem>
              </IonCardContent>
            </IonCard>
          </>
        )}
      </IonContent>
    </IonPage>
  );
}
