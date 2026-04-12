import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';

const KEY = 'customSpecies';

export function useCustomSpecies() {
  const [customSpecies, setCustomSpecies] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem(KEY).then(json => {
      if (json) setCustomSpecies(JSON.parse(json));
    });
  }, []);

  const addSpecies = async (species) => {
    const updated = [...customSpecies, species];
    setCustomSpecies(updated);
    await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  };

  const deleteSpecies = async (id) => {
    const updated = customSpecies.filter(s => s.id !== id);
    setCustomSpecies(updated);
    await AsyncStorage.setItem(KEY, JSON.stringify(updated));
  };

  return { customSpecies, addSpecies, deleteSpecies };
}
