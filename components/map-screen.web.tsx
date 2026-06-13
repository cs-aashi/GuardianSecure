import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

export default function MapScreenComponent() {
  const theme = Colors.dark;
  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        // Fallback default coordinates if permission denied
        setLocation({ latitude: 26.8467, longitude: 80.9462 });
        return;
      }
      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation.coords);
    } catch (e) {
      setLocation({ latitude: 26.8467, longitude: 80.9462 });
    }
  };

  if (!location) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.loadingText, { color: theme.textMuted }]}>
          Loading location telemetry...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Visual Mock Map for Web preview */}
      <View style={styles.mapMockBg}>
        {/* Mock street grid overlay */}
        <View style={styles.gridContainer}>
          <View style={[styles.streetVertical, { left: '20%' }]} />
          <View style={[styles.streetVertical, { left: '45%' }]} />
          <View style={[styles.streetVertical, { left: '75%' }]} />
          
          <View style={[styles.streetHorizontal, { top: '25%' }]} />
          <View style={[styles.streetHorizontal, { top: '55%' }]} />
          <View style={[styles.streetHorizontal, { top: '80%' }]} />

          {/* Mock Safe Route highlight path */}
          <View style={[styles.routePathLine, { backgroundColor: theme.success }]} />

          {/* Mock location pin */}
          <View style={[styles.mockPin, { top: '55%', left: '45%' }]}>
            <View style={[styles.pulseCircle, { backgroundColor: theme.primary }]} />
            <View style={[styles.corePin, { backgroundColor: theme.primary }]}>
              <Ionicons name="person" size={10} color="white" />
            </View>
          </View>

          {/* Mock destination pin */}
          <View style={[styles.mockPin, { top: '25%', left: '75%' }]}>
            <View style={[styles.pulseCircle, { backgroundColor: theme.success }]} />
            <View style={[styles.corePin, { backgroundColor: theme.success }]}>
              <Ionicons name="flag" size={10} color="white" />
            </View>
          </View>
        </View>

        <Text style={[styles.webPreviewTag, { color: theme.textMuted }]}>
          🗺 Web Map Preview Mode (Standard Map rendering active on iOS/Android)
        </Text>
      </View>

      {/* Floating Back Button */}
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={() => router.back()}
        style={[styles.floatingBackButton, { backgroundColor: theme.card, borderColor: theme.border }]}
      >
        <Ionicons name="chevron-back" size={20} color={theme.text} />
      </TouchableOpacity>

      {/* Floating Status Card Overlay */}
      <View style={[styles.floatingCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.cardHeaderRow}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Safety Analysis</Text>
          <View style={[styles.scoreBadge, { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: theme.success }]}>
            <Text style={{ color: theme.success, fontWeight: '800', fontSize: 11 }}>92 SCORE</Text>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <View style={styles.detailList}>
          <View style={styles.detailItem}>
            <Ionicons name="people-outline" size={14} color={theme.primary} />
            <Text style={[styles.detailText, { color: theme.text }]}>Crowd Density: </Text>
            <Text style={[styles.detailValue, { color: theme.success }]}>High</Text>
          </View>

          <View style={styles.detailItem}>
            <Ionicons name="flashlight-outline" size={14} color={theme.warning} />
            <Text style={[styles.detailText, { color: theme.text }]}>Street Lighting: </Text>
            <Text style={[styles.detailValue, { color: theme.success }]}>Good</Text>
          </View>

          <View style={styles.detailItem}>
            <Ionicons name="shield-checkmark-outline" size={14} color={theme.success} />
            <Text style={[styles.detailText, { color: theme.text }]}>Risk Assessment: </Text>
            <Text style={[styles.detailValue, { color: theme.success }]}>Low Risk</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B0F19',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '600',
  },
  mapMockBg: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  streetVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 20,
    backgroundColor: '#1E293B',
    opacity: 0.5,
  },
  streetHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 20,
    backgroundColor: '#1E293B',
    opacity: 0.5,
  },
  routePathLine: {
    position: 'absolute',
    top: '25%',
    left: '46%',
    width: '30%',
    height: 6,
    opacity: 0.8,
    borderRadius: 3,
    transform: [{ rotate: '-45deg' }],
  },
  mockPin: {
    position: 'absolute',
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ translateX: -15 }, { translateY: -15 }],
  },
  corePin: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  pulseCircle: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: 16,
    opacity: 0.2,
    zIndex: 1,
  },
  webPreviewTag: {
    position: 'absolute',
    bottom: 180,
    fontSize: 11,
    fontWeight: '700',
    backgroundColor: 'rgba(11, 15, 25, 0.85)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    textAlign: 'center',
  },
  floatingBackButton: {
    position: 'absolute',
    top: 55,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  floatingCard: {
    position: 'absolute',
    bottom: 30,
    left: 20,
    right: 20,
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '850',
  },
  scoreBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  detailList: {
    gap: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  detailText: {
    fontSize: 13,
    fontWeight: '650',
  },
  detailValue: {
    fontSize: 13,
    fontWeight: '800',
  },
});
