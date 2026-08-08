import { Prospect, CriteriosScore } from './types';

export const CRITERIOS_DEFAULT: CriteriosScore = { cargo: 40, industria: 25, tamano: 15, senal: 15, red: 5 };

export const INDUSTRIAS_OBJETIVO = ['Minería', 'Energía', 'Retail', 'Banca', 'Aviación', 'Construcción', 'Telecomunicaciones', 'Forestal', 'Salud'];

export const sumCriterios = (c: CriteriosScore) => c.cargo + c.industria + c.tamano + c.senal + c.red;

// Normaliza los pesos a 100 si se pasaron del total
export const normalizeCriterios = (c: CriteriosScore): CriteriosScore => {
  const total = sumCriterios(c);
  if (total === 0) return CRITERIOS_DEFAULT;
  if (total <= 100) return c;
  const factor = 100 / total;
  return {
    cargo: Math.round(c.cargo * factor),
    industria: Math.round(c.industria * factor),
    tamano: Math.round(c.tamano * factor),
    senal: Math.round(c.senal * factor),
    red: Math.round(c.red * factor),
  };
};

const esCargoDirectivo = (title: string) => /gerent|director|directora|vp\b|chief|presidente/i.test(title);

const enIndustriaObjetivo = (p: Prospect) => INDUSTRIAS_OBJETIVO.includes(p.industry);

const cumpleTamano = (p: Prospect) => (p.employees || 0) >= 500;

const tieneSenalReciente = (p: Prospect) => (p.signals?.length || 0) > 0;

const tieneRed = (p: Prospect) => p.sources?.includes('newsletter') || (p.commonConnections?.length || 0) > 0;

export interface DesgloseScore {
  total: number;
  partes: { cargo: number; industria: number; tamano: number; senal: number; red: number };
  cumplidos: { cargo: boolean; industria: boolean; tamano: boolean; senal: boolean; red: boolean };
}

export const desglosarScore = (p: Prospect, criterios: CriteriosScore): DesgloseScore => {
  const c = normalizeCriterios(criterios);
  const cumplidos = {
    cargo: esCargoDirectivo(p.title),
    industria: enIndustriaObjetivo(p),
    tamano: cumpleTamano(p),
    senal: tieneSenalReciente(p),
    red: tieneRed(p),
  };
  const partes = {
    cargo: cumplidos.cargo ? c.cargo : 0,
    industria: cumplidos.industria ? c.industria : 0,
    tamano: cumplidos.tamano ? c.tamano : 0,
    senal: cumplidos.senal ? c.senal : 0,
    red: cumplidos.red ? c.red : 0,
  };
  return {
    total: partes.cargo + partes.industria + partes.tamano + partes.senal + partes.red,
    partes,
    cumplidos,
  };
};

export const calcularScore = (p: Prospect, criterios: CriteriosScore) => desglosarScore(p, criterios).total;
