import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { data } from './src/data';
import WheelMenu from './src/WheelMenu';
import SpeciesDetail from './src/SpeciesDetail';
import IndexScreen from './src/IndexScreen';
import AddSpeciesScreen from './src/AddSpeciesScreen';
import { useCustomSpecies } from './src/useCustomSpecies';
import { mergeCustomIntoData } from './src/mergeData';

const INDEX_BUTTONS = [
  { label: 'Familias',      key: 'familia' },
  { label: 'Géneros',       key: 'genero'  },
  { label: 'Especies',      key: 'especie' },
  { label: 'Nombre Vulgar', key: 'vulgar'  },
];

export default function App() {
  // Navegación jerárquica original
  const [path, setPath] = useState([]);

  // Navegación por índices
  const [activeIndex, setActiveIndex] = useState(null);
  const [indexSpecies, setIndexSpecies] = useState(null);

  // Formulario de nueva especie
  const [showAddForm, setShowAddForm] = useState(false);

  // Especies personalizadas (persistidas en el dispositivo)
  const { customSpecies, addSpecies } = useCustomSpecies();

  // Datos combinados (originales + custom) para la jerarquía
  const mergedData = useMemo(
    () => mergeCustomIntoData(data, customSpecies),
    [customSpecies]
  );

  const handleSelect = (item) => {
    setPath(prev => [...prev, item]);
  };

  const handleBack = () => {
    setPath(prev => prev.slice(0, -1));
  };

  const handleSaveSpecies = async (newSpecies) => {
    await addSpecies(newSpecies);
    setShowAddForm(false);
  };

  const currentItem = path.length > 0 ? path[path.length - 1] : null;

  let content;

  // Formulario de nueva especie
  if (showAddForm) {
    content = (
      <AddSpeciesScreen
        onSave={handleSaveSpecies}
        onCancel={() => setShowAddForm(false)}
      />
    );

  // Especie seleccionada desde un índice → ficha
  } else if (indexSpecies) {
    content = (
      <SpeciesDetail
        species={indexSpecies}
        goBack={() => setIndexSpecies(null)}
        groupColor={indexSpecies.groupColor || '#65a30d'}
      />
    );

  // Índice activo → lista plana
  } else if (activeIndex) {
    content = (
      <IndexScreen
        sortBy={activeIndex}
        goBack={() => setActiveIndex(null)}
        onSelect={setIndexSpecies}
        customSpecies={customSpecies}
      />
    );

  // Home (nivel 0) → WheelMenu + barra de índices + botón "+"
  } else if (path.length === 0) {
    content = (
      <View style={styles.homeWrapper}>
        <View style={styles.wheelArea}>
          <WheelMenu
            items={mergedData}
            onSelect={handleSelect}
          />
        </View>
        <View style={styles.indexBar}>
          <Text style={styles.indexBarTitle}>ÍNDICES POR...</Text>
          <View style={styles.indexBtnRow}>
            {INDEX_BUTTONS.map(btn => (
              <TouchableOpacity
                key={btn.key}
                style={styles.indexBtn}
                onPress={() => setActiveIndex(btn.key)}
                activeOpacity={0.75}
              >
                <Text style={styles.indexBtnText}>{btn.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Botón flotante "+" para añadir especie */}
        <TouchableOpacity
          style={styles.fab}
          onPress={() => setShowAddForm(true)}
          activeOpacity={0.8}
        >
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      </View>
    );

  // Nivel 2–3 de jerarquía → WheelMenu de hijos
  } else if (currentItem && currentItem.children) {
    content = (
      <WheelMenu
        items={currentItem.children.map(child => ({
          ...child,
          color: child.color || currentItem.color,
        }))}
        onSelect={handleSelect}
        goBack={handleBack}
      />
    );

  // Nivel final → ficha de especie
  } else if (currentItem) {
    const groupColor = path[0]?.color || '#65a30d';
    content = (
      <SpeciesDetail
        species={currentItem}
        goBack={handleBack}
        groupColor={groupColor}
      />
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f4" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          {content}
        </View>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f5f5f4',
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f4',
  },
  homeWrapper: {
    flex: 1,
  },
  wheelArea: {
    flex: 1,
  },
  indexBar: {
    flexDirection: 'column',
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 10,
    gap: 6,
    backgroundColor: '#f5f5f4',
    borderTopWidth: 0.5,
    borderTopColor: '#d6d3d1',
  },
  indexBarTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#78716c',
    letterSpacing: 2,
    textAlign: 'center',
  },
  indexBtnRow: {
    flexDirection: 'row',
    gap: 6,
  },
  indexBtn: {
    flex: 1,
    backgroundColor: '#65a30d',
    paddingVertical: 9,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 3,
    elevation: 2,
  },
  indexBtnText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 10,
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 90,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#65a30d',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 6,
  },
  fabText: {
    color: 'white',
    fontSize: 28,
    fontWeight: '300',
    lineHeight: 34,
  },
});
