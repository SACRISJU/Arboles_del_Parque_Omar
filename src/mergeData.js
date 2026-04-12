// ─── Mezcla las especies custom con la jerarquía original ────────────────────
export function mergeCustomIntoData(data, customSpecies) {
  if (!customSpecies || !customSpecies.length) return data;

  // Deep clone para no mutar el array original
  const merged = JSON.parse(JSON.stringify(data));

  for (const sp of customSpecies) {
    // Encontrar la categoría correcta (palmas / coniferas / frondosas)
    const category = merged.find(c => c.id === sp.categoryId);
    if (!category) continue;

    // Encontrar o crear el nodo Familia
    let familiaNode = category.children.find(f => f.name === sp.familia);
    if (!familiaNode) {
      familiaNode = {
        id: 'cf_' + sp.familia.replace(/\s+/g, '_'),
        name: sp.familia,
        subtitle: 'Familia Botánica',
        color: category.children[0]?.color || category.color,
        children: [],
      };
      category.children.push(familiaNode);
    }

    // Encontrar o crear el nodo Género
    let generoNode = familiaNode.children.find(g => g.name === sp.genero);
    if (!generoNode) {
      generoNode = {
        id: 'cg_' + sp.genero.replace(/\s+/g, '_'),
        name: sp.genero,
        subtitle: 'Género',
        children: [],
      };
      familiaNode.children.push(generoNode);
    }

    // Insertar la especie en el Género
    generoNode.children.push({ ...sp, isCustom: true });
  }

  return merged;
}
