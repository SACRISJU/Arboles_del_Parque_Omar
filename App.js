import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { data } from './src/data';
import WheelMenu from './src/WheelMenu';
import SpeciesDetail from './src/SpeciesDetail';

export default function App() {
  // path = array de items navegados (historial)
  const [path, setPath] = useState([]);

  const handleSelect = (item) => {
    setPath(prev => [...prev, item]);
  };

  const handleBack = () => {
    setPath(prev => prev.slice(0, -1));
  };

  const currentItem = path.length > 0 ? path[path.length - 1] : null;

  // Determinar la vista según el nivel de navegación
  let content;
  if (path.length === 0) {
    // Nivel 1: Grupos (Palmas, Coníferas, Frondosas)
    content = (
      <WheelMenu
        items={data}
        onSelect={handleSelect}
      />
    );
  } else if (currentItem && currentItem.children) {
    // Nivel 2 o 3: Familias o Géneros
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
  } else if (currentItem) {
    // Nivel final: Detalle de especie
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
});
