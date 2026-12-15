import type { CapacitorConfig } from '@capacitor/cli';

// Configuración de Capacitor, que es la capa que empaqueta la misma
// aplicación web dentro de un proyecto nativo de Android y de iOS.
const config: CapacitorConfig = {
  appId: 'cl.unab.aptc106.tallercontrol',
  appName: 'TallerControl',
  webDir: 'docs',
};

export default config;
