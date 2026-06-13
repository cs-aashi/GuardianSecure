import * as Location from 'expo-location';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, { Marker } from 'react-native-maps';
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
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      return;
    }

    const currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation.coords);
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
      <MapView
        style={StyleSheet.absoluteFillObject}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        showsUserLocation
      >
        <Marker
          coordinate={{
            latitude: location.latitude,
            longitude: location.longitude,
          }}
          title="Current Position"
        />
      </MapView>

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
