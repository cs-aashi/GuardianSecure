import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

export default function SafetyScore() {
  const theme = Colors.dark;
  const score = 92;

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
        <Text style={[styles.headerTitle, { color: theme.text }]}>Safety Score</Text>
      </View>

      {/* Large visual meter */}
      <View style={styles.meterContainer}>
        <View style={[styles.outerMeterCircle, { borderColor: 'rgba(16, 185, 129, 0.12)' }]}>
          <View style={[styles.innerMeterCircle, { borderColor: theme.success, backgroundColor: theme.card }]}>
            <Text style={[styles.scoreValue, { color: theme.success }]}>{score}</Text>
            <Text style={[styles.scoreSublabel, { color: theme.textMuted }]}>Out of 100</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: theme.success }]}>
          <Text style={[styles.statusText, { color: theme.success }]}>🟢 OPTIMAL SAFETY ZONE</Text>
        </View>
      </View>

      {/* Details list */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Telemetry Diagnostics</Text>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.detailRow}>
          <View style={styles.detailLeft}>
            <View style={[styles.iconWrapper, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
              <Ionicons name="people-outline" size={18} color={theme.primary} />
            </View>
            <Text style={[styles.detailLabel, { color: theme.text }]}>Crowd Density</Text>
          </View>
          <Text style={[styles.detailValue, { color: theme.success }]}>High (Safe)</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <View style={styles.detailRow}>
          <View style={styles.detailLeft}>
            <View style={[styles.iconWrapper, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
              <Ionicons name="flashlight-outline" size={18} color={theme.warning} />
            </View>
            <Text style={[styles.detailLabel, { color: theme.text }]}>Street Lighting</Text>
          </View>
          <Text style={[styles.detailValue, { color: theme.success }]}>Excellent</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <View style={styles.detailRow}>
          <View style={styles.detailLeft}>
            <View style={[styles.iconWrapper, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
              <Ionicons name="shield-checkmark-outline" size={18} color={theme.success} />
            </View>
            <Text style={[styles.detailLabel, { color: theme.text }]}>Risk Index Rating</Text>
          </View>
          <Text style={[styles.detailValue, { color: theme.success }]}>Low Risk</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 55,
    marginBottom: 30,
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
  meterContainer: {
    alignItems: 'center',
    marginVertical: 20,
    gap: 15,
  },
  outerMeterCircle: {
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerMeterCircle: {
    width: 162,
    height: 162,
    borderRadius: 81,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  scoreValue: {
    fontSize: 54,
    fontWeight: '900',
  },
  scoreSublabel: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '850',
    marginTop: 20,
    marginBottom: 12,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  detailLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '750',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
});