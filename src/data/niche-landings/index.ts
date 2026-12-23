import { abogados } from './abogados';
import { arquitectos } from './arquitectos';
import { cafes } from './cafes';
import { clinicasEsteticas } from './clinicas-esteticas';
import { colegios } from './colegios';
import { constructoras } from './constructoras';
import { distribuidoras } from './distribuidoras';
import { energiaSolar } from './energia-solar';
import { ingenieros } from './ingenieros';
import { inmobiliarias } from './inmobiliarias';
import { medicos } from './medicos';
import { odontologos } from './odontologos';
import { opticas } from './opticas';
import { restaurantes } from './restaurantes';
import { talleres } from './talleres';
import { veterinarias } from './veterinarias';
import type { NicheLanding } from './types';

export const NICHE_LANDINGS: NicheLanding[] = [
  medicos,
  odontologos,
  inmobiliarias,
  constructoras,
  restaurantes,
  arquitectos,
  ingenieros,
  clinicasEsteticas,
  abogados,
  talleres,
  energiaSolar,
  veterinarias,
  colegios,
  distribuidoras,
  opticas,
  cafes,
];

export function getNicheLanding(slug: string): NicheLanding {
  const niche = NICHE_LANDINGS.find((item) => item.slug === slug);
  if (!niche) {
    throw new Error(`Landing de nicho no encontrada: ${slug}`);
  }
  return niche;
}

export { WHATSAPP_PHONE } from './types';
export type { NicheLanding } from './types';
