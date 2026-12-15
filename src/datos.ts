// Datos de demostración del prototipo.
//
// Son los mismos que carga el comando cargar_datos del servicio web de
// Django, de modo que las dos piezas del proyecto muestren la misma
// información y se puedan comparar. Cuando la aplicación se conecte al
// servicio, este archivo se reemplaza por las llamadas a la API y el resto
// de la aplicación no cambia, porque todas las vistas leen desde aquí.

export type Estado =
  | 'Recibido'
  | 'En diagnostico'
  | 'Esperando repuesto'
  | 'En reparacion'
  | 'Listo'
  | 'Entregado';

export const ESTADOS: Estado[] = [
  'Recibido',
  'En diagnostico',
  'Esperando repuesto',
  'En reparacion',
  'Listo',
  'Entregado',
];

// Color de la etiqueta de cada estado dentro de la paleta de Ionic.
export const COLOR_ESTADO: Record<Estado, string> = {
  Recibido: 'medium',
  'En diagnostico': 'warning',
  'Esperando repuesto': 'danger',
  'En reparacion': 'tertiary',
  Listo: 'success',
  Entregado: 'primary',
};

export interface Cliente {
  rut: string;
  nombre: string;
  telefono: string;
  correo: string;
}

export interface Vehiculo {
  patente: string;
  marca: string;
  modelo: string;
  anio: number;
  rutCliente: string;
}

export interface Orden {
  folio: string;
  patente: string;
  motivo: string;
  kilometraje: number;
  estado: Estado;
  mecanico: string;
  fechaIngreso: string;
}

export const MECANICOS = ['Luis Caceres', 'Marco Araya', 'Hector Munoz'];

export const CLIENTES: Cliente[] = [
  {
    rut: '76543210-3',
    nombre: 'Transportes Quilicura SpA',
    telefono: '+56 9 8765 4321',
    correo: 'flota@tquilicura.cl',
  },
  {
    rut: '77112233-7',
    nombre: 'Aridos del Maipo Ltda',
    telefono: '+56 9 7654 3210',
    correo: 'operaciones@aridosmaipo.cl',
  },
  {
    rut: '12345678-5',
    nombre: 'Juan Perez Soto',
    telefono: '+56 9 6543 2109',
    correo: 'jperez@correo.cl',
  },
];

export const VEHICULOS: Vehiculo[] = [
  { patente: 'JKLM12', marca: 'Mercedes-Benz', modelo: 'Actros 2645', anio: 2019, rutCliente: '76543210-3' },
  { patente: 'BCDF45', marca: 'Volvo', modelo: 'FH 460', anio: 2021, rutCliente: '76543210-3' },
  { patente: 'GHJK78', marca: 'Scania', modelo: 'R 450', anio: 2018, rutCliente: '77112233-7' },
  { patente: 'LMNP11', marca: 'Freightliner', modelo: 'Cascadia', anio: 2022, rutCliente: '77112233-7' },
  { patente: 'QRST33', marca: 'Hino', modelo: '500 Series', anio: 2017, rutCliente: '12345678-5' },
];

// Fecha de ingreso calculada restando días a la fecha de hoy, igual que
// hace el comando cargar_datos del servicio web.
function haceDias(dias: number): string {
  const fecha = new Date();
  fecha.setDate(fecha.getDate() - dias);
  const dia = String(fecha.getDate()).padStart(2, '0');
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  return `${dia}-${mes}-${fecha.getFullYear()}`;
}

export const ORDENES: Orden[] = [
  {
    folio: 'OT-2026-001', patente: 'JKLM12',
    motivo: 'Cambio de pastillas de freno delanteras',
    kilometraje: 412500, estado: 'En reparacion',
    mecanico: 'Luis Caceres', fechaIngreso: haceDias(1),
  },
  {
    folio: 'OT-2026-002', patente: 'BCDF45',
    motivo: 'Revision de sistema de enfriamiento',
    kilometraje: 287300, estado: 'En diagnostico',
    mecanico: 'Marco Araya', fechaIngreso: haceDias(2),
  },
  {
    folio: 'OT-2026-003', patente: 'GHJK78',
    motivo: 'Falla intermitente en luces de tablero',
    kilometraje: 655900, estado: 'Esperando repuesto',
    mecanico: 'Luis Caceres', fechaIngreso: haceDias(4),
  },
  {
    folio: 'OT-2026-004', patente: 'LMNP11',
    motivo: 'Mantencion programada de 20.000 km',
    kilometraje: 98100, estado: 'Listo',
    mecanico: 'Hector Munoz', fechaIngreso: haceDias(6),
  },
  {
    folio: 'OT-2026-005', patente: 'QRST33',
    motivo: 'Ruido en suspension trasera',
    kilometraje: 734200, estado: 'Recibido',
    mecanico: 'Marco Araya', fechaIngreso: haceDias(0),
  },
  {
    folio: 'OT-2026-006', patente: 'JKLM12',
    motivo: 'Cambio de filtro de petroleo y aceite',
    kilometraje: 415800, estado: 'Entregado',
    mecanico: 'Hector Munoz', fechaIngreso: haceDias(9),
  },
];

// Credenciales del prototipo. Son las mismas del servicio web y existen
// solo para mostrar el flujo de ingreso; la autenticación real la resuelve
// el servicio cuando las dos piezas se integren.
export const USUARIO = 'jefetaller';
export const CLAVE = 'taller2026';

export function buscarVehiculo(patente: string): Vehiculo | undefined {
  return VEHICULOS.find((v) => v.patente === patente);
}

export function buscarCliente(rut: string): Cliente | undefined {
  return CLIENTES.find((c) => c.rut === rut);
}

export function clienteDeVehiculo(patente: string): Cliente | undefined {
  const vehiculo = buscarVehiculo(patente);
  return vehiculo ? buscarCliente(vehiculo.rutCliente) : undefined;
}

export function miles(valor: number): string {
  return valor.toLocaleString('es-CL');
}
