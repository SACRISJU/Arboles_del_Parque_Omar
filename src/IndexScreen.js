import React, { useMemo } from 'react';
import {
  View, Text, StyleSheet, SectionList, TouchableOpacity, SafeAreaView
} from 'react-native';
import { BackArrowIcon } from './Icons';
import { getAllSpecies } from './getAllSpecies';

// Configuración de cada tipo de índice: qué campo es primario y en qué orden mostrar los 4 campos
const INDEX_CONFIG = {
  familia: {
    title: 'Índice por Familias',
    primaryKey: 'familia',
    fields: [
      { key: 'familia',     label: 'Familia',       style: 'primary' },
      { key: 'genero',      label: 'Género',         style: 'secondary' },
      { key: 'especie',     label: 'Especie',        style: 'sci' },
      { key: 'nombreVulgar', label: 'Nombre vulgar', style: 'vulgar' },
    ],
  },
  genero: {
    title: 'Índice por Géneros',
    primaryKey: 'genero',
    fields: [
      { key: 'genero',      label: 'Género',         style: 'primary' },
      { key: 'especie',     label: 'Especie',        style: 'sci' },
      { key: 'nombreVulgar', label: 'Nombre vulgar', style: 'secondary' },
      { key: 'familia',     label: 'Familia',        style: 'vulgar' },
    ],
  },
  especie: {
    title: 'Índice por Especies',
    primaryKey: 'epiteto',
    fields: [
      { key: 'especieLabel', label: 'Especie, Género', style: 'primary' },
      { key: 'nombreVulgar', label: 'Nombre vulgar',   style: 'secondary' },
      { key: 'familia',      label: 'Familia',         style: 'sci' },
    ],
  },
  vulgar: {
    title: 'Índice por Nombre Vulgar',
    primaryKey: 'nombreVulgar',
    fields: [
      { key: 'nombreVulgar', label: 'Nombre vulgar', style: 'primary' },
      { key: 'genero',      label: 'Género',         style: 'secondary' },
      { key: 'especie',     label: 'Especie',        style: 'sci' },
      { key: 'familia',     label: 'Familia',        style: 'vulgar' },
    ],
  },
};

function buildSections(species, primaryKey) {
  // Ordenar alfabéticamente por campo primario
  const sorted = [...species].sort((a, b) =>
    (a[primaryKey] || '').localeCompare(b[primaryKey] || '', 'es', { sensitivity: 'base' })
  );

  // Agrupar por primera letra del campo primario
  const map = {};
  for (const sp of sorted) {
    const letter = (sp[primaryKey] || '?')[0].toUpperCase();
    if (!map[letter]) map[letter] = [];
    map[letter].push(sp);
  }

  return Object.keys(map).sort().map(letter => ({
    title: letter,
    data: map[letter],
  }));
}

export default function IndexScreen({ sortBy, goBack, onSelect, customSpecies = [] }) {
  const config = INDEX_CONFIG[sortBy];
  const allSpecies = useMemo(() => getAllSpecies(customSpecies), [customSpecies]);
  const sections = useMemo(
    () => buildSections(allSpecies, config.primaryKey),
    [allSpecies, config.primaryKey]
  );

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.row}
      activeOpacity={0.7}
      onPress={() => onSelect(item)}
    >
      <View style={[styles.colorBar, { backgroundColor: item.familiaColor || '#65a30d' }]} />
      <View style={styles.rowContent}>
        {config.fields.map(f => (
          <Text
            key={f.key}
            style={styles[f.style]}
            numberOfLines={1}
          >
            {item[f.key] || '—'}
          </Text>
        ))}
      </View>
      {item.isCustom && (
        <View style={styles.newBadge}>
          <Text style={styles.newBadgeText}>NEW</Text>
        </View>
      )}
      <Text style={[styles.chevron, { color: item.familiaColor || '#65a30d' }]}>›</Text>
    </TouchableOpacity>
  );

  const renderSectionHeader = ({ section }) => (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionLetter}>{section.title}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack} activeOpacity={0.7}>
          <View style={styles.backLeaf}>
            <BackArrowIcon size={18} color="white" />
            <Text style={styles.backText}>VOLVER</Text>
          </View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{config.title}</Text>
      </View>

      {/* Lista */}
      <SectionList
        sections={sections}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled={true}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Watermark */}
      <View style={styles.watermark} pointerEvents="none">
        <Text style={styles.watermarkText}>Parque{'\n'}Omar</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f4',
  },
  header: {
    paddingTop: 52,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f4',
    borderBottomWidth: 0.5,
    borderBottomColor: '#d6d3d1',
  },
  backBtn: {
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  backLeaf: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#65a30d',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  backText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1c1917',
    letterSpacing: 0.3,
  },
  watermark: {
    position: 'absolute',
    top: 52,
    right: 20,
    opacity: 0.07,
    pointerEvents: 'none',
  },
  watermarkText: {
    fontSize: 40,
    fontWeight: '900',
    color: '#292524',
    textAlign: 'right',
    lineHeight: 44,
  },
  sectionHeader: {
    backgroundColor: '#e7e5e4',
    paddingHorizontal: 20,
    paddingVertical: 4,
  },
  sectionLetter: {
    fontSize: 13,
    fontWeight: '800',
    color: '#65a30d',
    letterSpacing: 2,
  },
  listContent: {
    paddingBottom: 32,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 12,
    marginTop: 6,
    borderRadius: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  colorBar: {
    width: 5,
    alignSelf: 'stretch',
  },
  rowContent: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  primary: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1c1917',
    lineHeight: 20,
  },
  secondary: {
    fontSize: 13,
    fontWeight: '600',
    color: '#57534e',
    marginTop: 1,
  },
  sci: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#78716c',
    marginTop: 1,
  },
  vulgar: {
    fontSize: 11,
    color: '#a8a29e',
    marginTop: 1,
  },
  newBadge: {
    backgroundColor: '#ef4444',
    borderRadius: 6,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginRight: 4,
    alignSelf: 'center',
    flexShrink: 0,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  chevron: {
    fontSize: 24,
    fontWeight: '300',
    paddingRight: 12,
  },
});
