// ─── UTILIDAD: Aplana el árbol de datos en lista plana de especies ────────────
import { data } from './data';

export function getAllSpecies(customSpecies = []) {
  const result = [];

  for (const category of data) {
    for (const familia of (category.children || [])) {
      for (const genero of (familia.children || [])) {
        for (const species of (genero.children || [])) {
          const epiteto = species.name.split(' ').slice(1).join(' ');
          result.push({
            ...species,
            familia: familia.name,
            genero: genero.name,
            especie: species.name,
            epiteto,
            especieLabel: `${epiteto}, ${genero.name}`,
            nombreVulgar: species.common || species.name,
            familiaColor: familia.color || category.color,
            groupColor: category.color,
          });
        }
      }
    }
  }

  // Añadir especies personalizadas
  for (const sp of customSpecies) {
    const epiteto = sp.name.split(' ').slice(1).join(' ');
    const groupColor = sp.categoryId === 'palmas'
      ? '#eab308'
      : sp.categoryId === 'coniferas'
      ? '#059669'
      : '#65a30d';
    result.push({
      ...sp,
      especie: sp.name,
      epiteto,
      especieLabel: `${epiteto}, ${sp.genero}`,
      nombreVulgar: sp.common || sp.name,
      familiaColor: '#4d7c0f',
      groupColor,
    });
  }

  return result;
}
