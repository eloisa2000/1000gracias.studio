import { defineCliConfig } from 'sanity/cli';
import { projectId, dataset } from './proyecto.js';

export default defineCliConfig({
  api: { projectId, dataset },
  // El editor se publica junto con el sitio, en /admin.
  project: { basePath: '/admin' },
  // Cada versión sale de package-lock.json, no se actualiza sola en producción.
  deployment: { autoUpdates: false },
});
