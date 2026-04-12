import React from 'react';
import {
  View, Text, StyleSheet, ScrollView,
  TouchableOpacity, Dimensions, StatusBar
} from 'react-native';
import { LeafIconSmall, FlowerIcon, BackArrowIcon } from './Icons';

const { width: SCREEN_W } = Dimensions.get('window');

export default function SpeciesDetail({ species, goBack, groupColor }) {
  const color = groupColor || '#65a30d';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header banner */}
      <View style={[styles.header, { backgroundColor: color }]}>
        {/* Back button */}
        <TouchableOpacity style={styles.backBtn} onPress={goBack} activeOpacity={0.7}>
          <BackArrowIcon size={22} color="white" />
        </TouchableOpacity>

        {/* Badges row */}
        <View style={styles.badgeRow}>
          {species.isCustom && (
            <View style={styles.newBadge}>
              <Text style={styles.newBadgeText}>NEW</Text>
            </View>
          )}
          <View style={styles.typeBadge}>
            <Text style={styles.typeBadgeText} numberOfLines={2}>{species.type || ''}</Text>
          </View>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Name card overlapping header */}
        <View style={styles.nameCard}>
          <Text style={styles.commonName}>{species.common || species.name}</Text>
          <Text style={styles.sciName}>{species.name}</Text>
        </View>

        {/* Hoja card */}
        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: '#dcfce7' }]}>
              <LeafIconSmall size={18} color="#15803d" />
            </View>
            <Text style={styles.cardTitle}>Hojas</Text>
          </View>
          <Text style={styles.cardBody}>
            {species.hoja || 'No especificado.'}
          </Text>
        </View>

        {/* Flores/Frutos card */}
        <View style={styles.infoCard}>
          <View style={styles.cardHeader}>
            <View style={[styles.iconWrap, { backgroundColor: '#fce7f3' }]}>
              <FlowerIcon size={18} color="#be185d" />
            </View>
            <Text style={styles.cardTitle}>Flores / Frutos</Text>
          </View>
          <Text style={styles.cardBody}>
            {species.flor || 'No especificado.'}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafaf9',
  },
  header: {
    height: 220,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    paddingTop: 48,
    paddingHorizontal: 24,
    paddingBottom: 24,
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  newBadge: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },
  newBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.22)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    maxWidth: SCREEN_W - 60,
  },
  typeBadgeText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 8,
  },
  nameCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginTop: -20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  commonName: {
    fontSize: 30,
    fontWeight: '900',
    color: '#1c1917',
    lineHeight: 36,
  },
  sciName: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#78716c',
    marginTop: 4,
  },
  infoCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 10,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#292524',
  },
  cardBody: {
    fontSize: 15,
    color: '#57534e',
    lineHeight: 22,
    paddingLeft: 42,
  },
});
