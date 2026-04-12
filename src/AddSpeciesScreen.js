import React, { useState, useMemo } from 'react';
import {
  View, Text, TextInput, StyleSheet, ScrollView,
  TouchableOpacity, Alert, KeyboardAvoidingView, Platform
} from 'react-native';
import { BackArrowIcon } from './Icons';
import { data } from './data';

const NUEVO_FAMILIA = '— Nueva familia —';
const NUEVO_GENERO  = '— Nuevo género —';

const CATEGORIAS = [
  { id: 'palmas',    label: 'Palmas',    color: '#eab308' },
  { id: 'coniferas', label: 'Coníferas', color: '#059669' },
  { id: 'frondosas', label: 'Frondosas', color: '#65a30d' },
];

// Construir mapa familia → [géneros] a partir de los datos
function buildFamiliaGeneroMap() {
  const map = {}; // { 'Anacardiaceae': ['Anacardium', 'Mangifera', ...], ... }
  for (const category of data) {
    for (const familia of (category.children || [])) {
      if (!map[familia.name]) map[familia.name] = [];
      for (const genero of (familia.children || [])) {
        if (!map[familia.name].includes(genero.name)) {
          map[familia.name].push(genero.name);
        }
      }
    }
  }
  return map;
}

const FAMILIA_GENERO_MAP = buildFamiliaGeneroMap();
const FAMILIAS_EXISTENTES = [...Object.keys(FAMILIA_GENERO_MAP).sort(), NUEVO_FAMILIA];

// ─── Selector reutilizable ────────────────────────────────────────────────────
function Selector({ value, placeholder, options, onSelect, isNew, newLabel }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <TouchableOpacity
        style={[styles.input, styles.selector]}
        onPress={() => setOpen(o => !o)}
        activeOpacity={0.8}
      >
        <Text style={value ? styles.selectorText : styles.selectorPlaceholder} numberOfLines={1}>
          {value || placeholder}
        </Text>
        <Text style={styles.selectorArrow}>{open ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {open && (
        <View style={styles.dropdownList}>
          <ScrollView style={{ maxHeight: 220 }} nestedScrollEnabled keyboardShouldPersistTaps="handled">
            {options.map(opt => {
              const isSpecial = opt === NUEVO_FAMILIA || opt === NUEVO_GENERO;
              return (
                <TouchableOpacity
                  key={opt}
                  style={[styles.dropdownItem, value === opt && styles.dropdownItemActive]}
                  onPress={() => { onSelect(opt); setOpen(false); }}
                >
                  <Text style={[styles.dropdownText, isSpecial && styles.dropdownSpecial]}>
                    {opt}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      )}

      {isNew && (
        <TextInput
          style={[styles.input, { marginTop: 8 }]}
          value={newLabel}
          onChangeText={() => {}}  // gestionado externamente
          placeholder={`Escribe el nombre ${value === NUEVO_FAMILIA ? 'de la nueva familia' : 'del nuevo género'}…`}
          placeholderTextColor="#a8a29e"
        />
      )}
    </>
  );
}

// ─── Pantalla principal ───────────────────────────────────────────────────────
export default function AddSpeciesScreen({ onSave, onCancel }) {
  const [nombreVulgar, setNombreVulgar]       = useState('');
  const [categoriaId,  setCategoriaId]        = useState('frondosas');
  const [familiaSelected, setFamiliaSelected] = useState('');
  const [familiaCustom,   setFamiliaCustom]   = useState('');
  const [generoSelected,  setGeneroSelected]  = useState('');
  const [generoCustom,    setGeneroCustom]    = useState('');
  const [epiteto,         setEpiteto]         = useState('');
  const [clasificacion,   setClasificacion]   = useState('');
  const [hojas,           setHojas]           = useState('');
  const [flores,          setFlores]          = useState('');

  // Lista de géneros según la familia seleccionada
  const generosDisponibles = useMemo(() => {
    const existing = FAMILIA_GENERO_MAP[familiaSelected] || [];
    return [...existing.sort(), NUEVO_GENERO];
  }, [familiaSelected]);

  const familiaFinal = familiaSelected === NUEVO_FAMILIA ? familiaCustom.trim() : familiaSelected;
  const generoFinal  = generoSelected  === NUEVO_GENERO  ? generoCustom.trim()  : generoSelected;
  const nombreCientifico = generoFinal && epiteto.trim() ? `${generoFinal} ${epiteto.trim()}` : '';

  const handleFamiliaSelect = (f) => {
    setFamiliaSelected(f);
    setFamiliaCustom('');
    // Reset género cuando cambia la familia
    setGeneroSelected('');
    setGeneroCustom('');
  };

  const handleGuardar = () => {
    if (!nombreVulgar.trim()) { Alert.alert('Requerido', 'Ingresa el nombre vulgar.'); return; }
    if (!familiaFinal)        { Alert.alert('Requerido', 'Selecciona o escribe la familia.'); return; }
    if (!generoFinal)         { Alert.alert('Requerido', 'Selecciona o escribe el género.'); return; }
    if (!epiteto.trim())      { Alert.alert('Requerido', 'Ingresa el epíteto (2ª palabra del nombre científico).'); return; }

    onSave({
      id: 'custom_' + Date.now(),
      categoryId: categoriaId,
      familia: familiaFinal,
      genero: generoFinal,
      name: nombreCientifico,
      common: nombreVulgar.trim(),
      type: clasificacion.trim(),
      hoja: hojas.trim(),
      flor: flores.trim(),
      isCustom: true,
      createdAt: Date.now(),
    });
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onCancel} activeOpacity={0.7}>
          <View style={styles.backLeaf}>
            <BackArrowIcon size={18} color="white" />
            <Text style={styles.backText}>CANCELAR</Text>
          </View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nueva Especie</Text>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">

        {/* Nombre vulgar */}
        <View style={styles.field}>
          <Text style={styles.label}>Nombre vulgar <Text style={styles.req}>*</Text></Text>
          <TextInput style={styles.input} value={nombreVulgar} onChangeText={setNombreVulgar}
            placeholder="ej. Mango" placeholderTextColor="#a8a29e" />
        </View>

        {/* Categoría */}
        <View style={styles.field}>
          <Text style={styles.label}>Categoría <Text style={styles.req}>*</Text></Text>
          <View style={styles.chipRow}>
            {CATEGORIAS.map(cat => (
              <TouchableOpacity key={cat.id}
                style={[styles.chip, categoriaId === cat.id && { backgroundColor: cat.color }]}
                onPress={() => setCategoriaId(cat.id)} activeOpacity={0.8}>
                <Text style={[styles.chipText, categoriaId === cat.id && styles.chipTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Familia */}
        <View style={styles.field}>
          <Text style={styles.label}>Familia <Text style={styles.req}>*</Text></Text>
          <Selector
            value={familiaSelected}
            placeholder="Selecciona una familia…"
            options={FAMILIAS_EXISTENTES}
            onSelect={handleFamiliaSelect}
            isNew={familiaSelected === NUEVO_FAMILIA}
          />
          {familiaSelected === NUEVO_FAMILIA && (
            <TextInput style={[styles.input, { marginTop: 8 }]}
              value={familiaCustom} onChangeText={setFamiliaCustom}
              placeholder="Escribe el nombre de la nueva familia"
              placeholderTextColor="#a8a29e" />
          )}
        </View>

        {/* Género */}
        <View style={styles.field}>
          <Text style={styles.label}>Género <Text style={styles.req}>*</Text></Text>
          {familiaSelected && familiaSelected !== NUEVO_FAMILIA ? (
            <>
              <Selector
                value={generoSelected}
                placeholder="Selecciona un género…"
                options={generosDisponibles}
                onSelect={setGeneroSelected}
                isNew={generoSelected === NUEVO_GENERO}
              />
              {generoSelected === NUEVO_GENERO && (
                <TextInput style={[styles.input, { marginTop: 8 }]}
                  value={generoCustom} onChangeText={setGeneroCustom}
                  placeholder="Escribe el nombre del nuevo género"
                  placeholderTextColor="#a8a29e" />
              )}
            </>
          ) : (
            // Nueva familia → género siempre libre
            <TextInput style={styles.input} value={generoCustom} onChangeText={setGeneroCustom}
              placeholder="ej. Mangifera" placeholderTextColor="#a8a29e" />
          )}
        </View>

        {/* Epíteto */}
        <View style={styles.field}>
          <Text style={styles.label}>Epíteto (2ª palabra del nombre científico) <Text style={styles.req}>*</Text></Text>
          <TextInput style={styles.input} value={epiteto} onChangeText={setEpiteto}
            placeholder="ej. indica" placeholderTextColor="#a8a29e" />
          {nombreCientifico ? (
            <Text style={styles.preview}>→ {nombreCientifico}</Text>
          ) : null}
        </View>

        {/* Clasificación */}
        <View style={styles.field}>
          <Text style={styles.label}>Clasificación / Uso</Text>
          <TextInput style={styles.input} value={clasificacion} onChangeText={setClasificacion}
            placeholder="ej. Árbol nativo ornamental" placeholderTextColor="#a8a29e" />
        </View>

        {/* Hojas */}
        <View style={styles.field}>
          <Text style={styles.label}>Hojas</Text>
          <TextInput style={[styles.input, styles.multiline]} value={hojas} onChangeText={setHojas}
            placeholder="Descripción de las hojas…" placeholderTextColor="#a8a29e"
            multiline numberOfLines={3} textAlignVertical="top" />
        </View>

        {/* Flores / Frutos */}
        <View style={styles.field}>
          <Text style={styles.label}>Flores / Frutos</Text>
          <TextInput style={[styles.input, styles.multiline]} value={flores} onChangeText={setFlores}
            placeholder="Descripción de flores o frutos…" placeholderTextColor="#a8a29e"
            multiline numberOfLines={3} textAlignVertical="top" />
        </View>

        {/* Guardar */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleGuardar} activeOpacity={0.8}>
          <Text style={styles.saveBtnText}>GUARDAR ESPECIE</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container:   { flex: 1, backgroundColor: '#f5f5f4' },
  header:      { paddingTop: 52, paddingBottom: 16, paddingHorizontal: 20, backgroundColor: '#f5f5f4', borderBottomWidth: 0.5, borderBottomColor: '#d6d3d1' },
  backBtn:     { alignSelf: 'flex-start', marginBottom: 12 },
  backLeaf:    { flexDirection: 'row', alignItems: 'center', backgroundColor: '#78716c', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20, gap: 6, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 4, elevation: 3 },
  backText:    { color: 'white', fontWeight: '700', fontSize: 12, letterSpacing: 1 },
  headerTitle: { fontSize: 22, fontWeight: '900', color: '#1c1917' },
  scroll:      { flex: 1 },
  scrollContent: { padding: 20 },
  field:       { marginBottom: 18 },
  label:       { fontSize: 13, fontWeight: '700', color: '#57534e', marginBottom: 6, letterSpacing: 0.3 },
  req:         { color: '#ef4444' },
  input: {
    backgroundColor: 'white', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 15, color: '#1c1917', borderWidth: 1, borderColor: '#e7e5e4',
    shadowColor: '#000', shadowOpacity: 0.04, shadowRadius: 2, elevation: 1,
  },
  multiline:   { minHeight: 80, paddingTop: 12 },
  chipRow:     { flexDirection: 'row', gap: 8 },
  chip:        { flex: 1, paddingVertical: 10, borderRadius: 20, alignItems: 'center', backgroundColor: '#e7e5e4', borderWidth: 1, borderColor: '#d6d3d1' },
  chipText:    { fontSize: 13, fontWeight: '700', color: '#78716c' },
  chipTextActive: { color: 'white' },
  selector:    { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selectorText:        { fontSize: 15, color: '#1c1917', flex: 1 },
  selectorPlaceholder: { fontSize: 15, color: '#a8a29e', flex: 1 },
  selectorArrow:       { fontSize: 12, color: '#78716c' },
  dropdownList: {
    backgroundColor: 'white', borderRadius: 10, borderWidth: 1, borderColor: '#e7e5e4',
    marginTop: 4, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 4,
  },
  dropdownItem:       { paddingHorizontal: 14, paddingVertical: 11, borderBottomWidth: 0.5, borderBottomColor: '#f5f5f4' },
  dropdownItemActive: { backgroundColor: '#f0fdf4' },
  dropdownText:       { fontSize: 14, color: '#1c1917' },
  dropdownSpecial:    { color: '#65a30d', fontWeight: '700' },
  preview:     { fontSize: 12, fontStyle: 'italic', color: '#65a30d', marginTop: 4, marginLeft: 2 },
  saveBtn:     { backgroundColor: '#65a30d', borderRadius: 20, paddingVertical: 14, alignItems: 'center', marginTop: 8, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 4, elevation: 3 },
  saveBtnText: { color: 'white', fontWeight: '800', fontSize: 14, letterSpacing: 1 },
});
