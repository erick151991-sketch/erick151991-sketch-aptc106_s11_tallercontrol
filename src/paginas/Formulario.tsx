// Formulario de ingreso de una orden nueva.
//
// Valida los campos obligatorios y, si todo está correcto, agrega la orden
// al estado compartido. La orden aparece de inmediato en el listado y se
// puede abrir en el detalle, que es lo que faltaba en el prototipo de la
// semana 9.
import { useState, type FormEvent } from 'react';
import { useHistory } from 'react-router-dom';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonList,
  IonPage,
  IonSelect,
  IonSelectOption,
  IonText,
  IonTextarea,
  IonTitle,
  IonToolbar,
} from '@ionic/react';

import { ESTADOS, MECANICOS, VEHICULOS, type Estado } from '../datos';
import { useApp } from '../estado';

export default function Formulario() {
  const { agregarOrden, siguienteFolio } = useApp();
  const historia = useHistory();

  const [folio] = useState(siguienteFolio);
  const [patente, setPatente] = useState(VEHICULOS[0].patente);
  const [motivo, setMotivo] = useState('');
  const [kilometraje, setKilometraje] = useState('');
  const [estado, setEstado] = useState<Estado>('Recibido');
  const [mecanico, setMecanico] = useState(MECANICOS[0]);
  const [error, setError] = useState('');

  function guardar(evento: FormEvent) {
    evento.preventDefault();

    if (motivo.trim().length < 5) {
      setError('El motivo de ingreso debe tener al menos cinco caracteres.');
      return;
    }
    const km = Number(kilometraje);
    if (!kilometraje.trim() || Number.isNaN(km) || km <= 0) {
      setError('El kilometraje debe ser un numero mayor que cero.');
      return;
    }

    const hoy = new Date();
    agregarOrden({
      folio,
      patente,
      motivo: motivo.trim(),
      kilometraje: km,
      estado,
      mecanico,
      fechaIngreso: [
        String(hoy.getDate()).padStart(2, '0'),
        String(hoy.getMonth() + 1).padStart(2, '0'),
        hoy.getFullYear(),
      ].join('-'),
    });

    setError('');
    // Se navega al detalle de la orden recien creada, que sirve de
    // confirmacion y permite revisarla al tiro.
    historia.replace(`/ordenes/${folio}`);
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonBackButton defaultHref="/ordenes" text="" />
          </IonButtons>
          <IonTitle>
            Nueva orden
            <span className="subtitulo">Complete los datos del ingreso</span>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <form onSubmit={guardar}>
          <IonList inset>
            <IonItem>
              <IonInput
                label="Folio"
                labelPlacement="stacked"
                value={folio}
                readonly
              />
            </IonItem>

            <IonItem>
              <IonSelect
                label="Vehiculo"
                labelPlacement="stacked"
                value={patente}
                onIonChange={(e) => setPatente(e.detail.value)}
              >
                {VEHICULOS.map((v) => (
                  <IonSelectOption key={v.patente} value={v.patente}>
                    {v.patente} - {v.marca} {v.modelo}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>

            <IonItem>
              <IonTextarea
                label="Motivo de ingreso"
                labelPlacement="stacked"
                placeholder="Describa la falla reportada"
                autoGrow
                value={motivo}
                onIonInput={(e) => setMotivo(e.detail.value ?? '')}
              />
            </IonItem>

            <IonItem>
              <IonInput
                label="Kilometraje"
                labelPlacement="stacked"
                type="number"
                inputmode="numeric"
                placeholder="412500"
                value={kilometraje}
                onIonInput={(e) => setKilometraje(e.detail.value ?? '')}
              />
            </IonItem>

            <IonItem>
              <IonSelect
                label="Estado"
                labelPlacement="stacked"
                value={estado}
                onIonChange={(e) => setEstado(e.detail.value as Estado)}
              >
                {ESTADOS.map((e) => (
                  <IonSelectOption key={e} value={e}>
                    {e}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>

            <IonItem>
              <IonSelect
                label="Mecanico asignado"
                labelPlacement="stacked"
                value={mecanico}
                onIonChange={(e) => setMecanico(e.detail.value)}
              >
                {MECANICOS.map((m) => (
                  <IonSelectOption key={m} value={m}>
                    {m}
                  </IonSelectOption>
                ))}
              </IonSelect>
            </IonItem>
          </IonList>

          {error ? (
            <IonText color="danger">
              <p style={{ fontSize: 13, margin: '0 20px 10px' }}>{error}</p>
            </IonText>
          ) : null}

          <div className="ion-padding">
            <IonButton expand="block" color="secondary" type="submit">
              Guardar orden
            </IonButton>
            <IonButton
              expand="block"
              fill="clear"
              onClick={() => historia.goBack()}
            >
              Cancelar
            </IonButton>
          </div>
        </form>
      </IonContent>
    </IonPage>
  );
}
