import alumnosData from '@/data/alumnos.json';

export interface Alumno {
  id: number;
  nombre: string;
  apellidos: string;
  fechaNacimiento: string;
  cinturon: string;
  cuotaMensual: number;
  tutor: { nombre: string; telefono: string } | null;
  estadoPago: 'pagado' | 'pendiente';
  diasPendiente?: number;
}

const STORAGE_KEY = 'unidad-medica-angloamericana_data';

export function getAlumnos(): Alumno[] {
  if (typeof window === 'undefined') {
    return alumnosData as Alumno[];
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Error al leer localStorage:', e);
  }

  return alumnosData as Alumno[];
}

export function saveAlumnos(alumnos: Alumno[]): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(alumnos));
  } catch (e) {
    console.error('Error al guardar en localStorage:', e);
  }
}

export function addAlumno(alumno: Omit<Alumno, 'id' | 'estadoPago'>): Alumno {
  const alumnos = getAlumnos();
  const id = Math.max(...alumnos.map(a => a.id), 0) + 1;

  const nuevoAlumno: Alumno = {
    ...alumno,
    id,
    estadoPago: 'pendiente',
  };

  const alumnosActualizados = [...alumnos, nuevoAlumno];
  saveAlumnos(alumnosActualizados);

  return nuevoAlumno;
}

export function updateAlumno(
  id: number,
  cambios: Partial<Omit<Alumno, 'id'>>,
): Alumno | null {
  const alumnos = getAlumnos();
  const alumno = alumnos.find(a => a.id === id);

  if (!alumno) return null;

  const alumnoActualizado = { ...alumno, ...cambios };
  const alumnosActualizados = alumnos.map(a =>
    a.id === id ? alumnoActualizado : a,
  );

  saveAlumnos(alumnosActualizados);

  return alumnoActualizado;
}

// Configuración

export interface Config {
  dojoNombre: string;
  dojoBizum: string;
  dojoDireccion: string;
  mensajeWhatsApp: string;
}

const DEFAULT_CONFIG: Config = {
  dojoNombre: 'Unidad Médica Angloamericana',
  dojoBizum: '914351823',
  dojoDireccion: 'madriid',
  mensajeWhatsApp: 'Hola, te recordamos que tienes un pago pendiente de tu tratamiento. Puedes abonar por Bizum al 914351823. ¡Gracias!',
};

const CONFIG_KEY = 'unidad-medica-angloamericana_config';

export function getConfig(): Config {
  if (typeof window === 'undefined') return DEFAULT_CONFIG;

  try {
    const stored = localStorage.getItem(CONFIG_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Error al leer configuración:', e);
  }

  return DEFAULT_CONFIG;
}

export function saveConfig(config: Config): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  } catch (e) {
    console.error('Error al guardar configuración:', e);
  }
}

export function getMensajeWhatsApp(): string {
  const config = getConfig();
  return config.mensajeWhatsApp;
}
