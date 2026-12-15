// Estado compartido de la aplicación.
//
// Guarda la sesión y el listado de órdenes en memoria, de modo que lo que
// se crea en el formulario aparezca de inmediato en el listado y en el
// detalle. Es el reemplazo provisional del servicio web: cuando TallerControl
// se conecte a la API de Django, estas funciones pasan a hacer peticiones
// HTTP y las vistas no cambian.
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { CLAVE, ORDENES, USUARIO, type Estado, type Orden } from './datos';

interface Contexto {
  sesion: boolean;
  usuario: string;
  ordenes: Orden[];
  entrar: (usuario: string, clave: string) => boolean;
  entrarSinConexion: () => void;
  salir: () => void;
  agregarOrden: (orden: Orden) => void;
  cambiarEstado: (folio: string, estado: Estado) => void;
  siguienteFolio: () => string;
}

const ContextoApp = createContext<Contexto | null>(null);

export function ProveedorApp({ children }: { children: ReactNode }) {
  const [sesion, setSesion] = useState(false);
  const [usuario, setUsuario] = useState('');
  const [ordenes, setOrdenes] = useState<Orden[]>(ORDENES);

  const valor = useMemo<Contexto>(
    () => ({
      sesion,
      usuario,
      ordenes,
      entrar(nombre, clave) {
        // El prototipo valida contra las credenciales de demostración.
        if (nombre.trim() === USUARIO && clave === CLAVE) {
          setUsuario(nombre.trim());
          setSesion(true);
          return true;
        }
        return false;
      },
      entrarSinConexion() {
        // Modo de solo lectura, pensado para revisar el prototipo sin
        // tener el servicio web levantado.
        setUsuario('invitado');
        setSesion(true);
      },
      salir() {
        setSesion(false);
        setUsuario('');
      },
      agregarOrden(orden) {
        setOrdenes((previas) => [orden, ...previas]);
      },
      cambiarEstado(folio, estado) {
        setOrdenes((previas) =>
          previas.map((o) => (o.folio === folio ? { ...o, estado } : o)),
        );
      },
      siguienteFolio() {
        // Toma el número más alto de los folios existentes y suma uno.
        const numeros = ordenes
          .map((o) => Number(o.folio.split('-').pop()))
          .filter((n) => !Number.isNaN(n));
        const siguiente = (numeros.length ? Math.max(...numeros) : 0) + 1;
        return `OT-2026-${String(siguiente).padStart(3, '0')}`;
      },
    }),
    [sesion, usuario, ordenes],
  );

  return <ContextoApp.Provider value={valor}>{children}</ContextoApp.Provider>;
}

export function useApp(): Contexto {
  const contexto = useContext(ContextoApp);
  if (!contexto) {
    throw new Error('useApp debe usarse dentro de ProveedorApp.');
  }
  return contexto;
}
