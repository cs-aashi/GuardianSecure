import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

export default function LiveTracking() {
  const theme = Colors.dark;
  const [location, setLocation] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== 'granted') {
        setErrorMsg('Location permission denied');
        return;
      }

      const currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation.coords);
    } catch (e) {
      setErrorMsg('Error fetching device location');
    }
  };

  if (errorMsg) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <Ionicons name="alert-circle-outline" size={54} color={theme.danger} />
        <Text style={[styles.errorText, { color: theme.text }]}>{errorMsg}</Text>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => {
            setErrorMsg(null);
            getLocation();
          }}
          style={[styles.retryButton, { backgroundColor: theme.primary }]}
        >
          <Text style={styles.retryText}>Retry Authorization</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!location) {
    return (
      <View style={[styles.centerContainer, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={[styles.loadingText, { color: theme.textMuted }]}>
          Establishing secure GPS link...
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={[styles.backButton, { backgroundColor: theme.card, borderColor: theme.border }]}
        >
          <Ionicons name="chevron-back" size={20} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Live Tracking</Text>
      </View>

      {/* Pulsing Telemetry Radar Mock Graphic */}
      <View style={styles.radarContainer}>
        <View style={[styles.radarOuterRing, { borderColor: `${theme.primary}20` }]}>
          <View style={[styles.radarMidRing, { borderColor: `${theme.primary}40` }]}>
            <View style={[styles.radarInnerRing, { borderColor: `${theme.primary}70` }]}>
              <View style={[styles.radarCoreDot, { backgroundColor: theme.primary }]}>
                <View style={[styles.radarPulseDot, { backgroundColor: theme.primary }]} />
              </View>
            </View>
          </View>
        </View>
        <Text style={[styles.radarLabel, { color: theme.text }]}>Broadcasting SafeLink™ Feed</Text>
        <Text style={[styles.radarStatus, { color: theme.success }]}>
          🟢 Connected to Emergency Satellites
        </Text>
      </View>

      {/* Telemetry Coordinates Card */}
      <View style={[styles.coordinatesCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.cardHeader, { color: theme.text }]}>GPS Telemetry Data</Text>

        <View style={styles.coordinateRow}>
          <View style={styles.coordColumn}>
            <Text style={[styles.coordLabel, { color: theme.textMuted }]}>LATITUDE</Text>
            <View style={[styles.coordBox, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <Text style={[styles.coordValue, { color: theme.text }]}>
                {location.latitude.toFixed(6)}
              </Text>
            </View>
          </View>

          <View style={styles.coordColumn}>
            <Text style={[styles.coordLabel, { color: theme.textMuted }]}>LONGITUDE</Text>
            <View style={[styles.coordBox, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <Text style={[styles.coordValue, { color: theme.text }]}>
                {location.longitude.toFixed(6)}
              </Text>
            </View>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        {/* Accuracy and Altitude */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Ionicons name="phone-portrait-outline" size={14} color={theme.textMuted} />
            <Text style={[styles.statText, { color: theme.textMuted }]}>
              Precision: {location.accuracy ? `${location.accuracy.toFixed(1)}m` : 'N/A'}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Ionicons name="analytics-outline" size={14} color={theme.textMuted} />
            <Text style={[styles.statText, { color: theme.textMuted }]}>
              Altitude: {location.altitude ? `${location.altitude.toFixed(1)}m` : 'Sea Level'}
            </Text>
          </View>
        </View>
      </View>

      {/* Security Status Panel */}
      <View style={[styles.statusCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.statusTitleRow}>
          <Ionicons name="shield-checkmark" size={18} color={theme.success} />
          <Text style={[styles.statusTitle, { color: theme.text }]}>SafeRoute Live Feed</Text>
        </View>
        <Text style={[styles.statusText, { color: theme.textMuted }]}>
          Your location details are securely encrypted and shared automatically with your listed Emergency Contacts in the event of an SOS activation.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 55,
    marginBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    marginLeft: 16,
    letterSpacing: -0.4,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    gap: 16,
  },
  errorText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  retryButton: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    marginTop: 8,
  },
  retryText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '700',
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  radarContainer: {
    alignItems: 'center',
    marginVertical: 20,
    gap: 10,
  },
  radarOuterRing: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarMidRing: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarInnerRing: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarCoreDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarPulseDot: {
    width: 38,
    height: 38,
    borderRadius: 19,
    opacity: 0.25,
  },
  radarLabel: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 10,
  },
  radarStatus: {
    fontSize: 12,
    fontWeight: '750',
  },
  coordinatesCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 12,
    marginBottom: 16,
  },
  cardHeader: {
    fontSize: 15,
    fontWeight: '800',
  },
  coordinateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  coordColumn: {
    flex: 1,
    gap: 6,
  },
  coordLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  coordBox: {
    borderRadius: 10,
    borderWidth: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coordValue: {
    fontSize: 15,
    fontWeight: '850',
    fontFamily: 'monospace',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statText: {
    fontSize: 11,
    fontWeight: '600',
  },
  statusCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 8,
  },
  statusTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  statusText: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
});