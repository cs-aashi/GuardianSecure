import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

export default function SOSHistory() {
  const theme = Colors.dark;

  const logs = [
    {
      location: 'Hazratganj',
      time: '10:30 PM',
      date: 'June 12, 2026',
      status: 'Resolved',
    },
    {
      location: 'Gomti Nagar',
      time: '08:15 PM',
      date: 'June 08, 2026',
      status: 'Resolved',
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={[styles.backButton, { backgroundColor: theme.card, borderColor: theme.border }]}
        >
          <Ionicons name="chevron-back" size={20} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>SOS History</Text>
      </View>

      <Text style={[styles.subtitle, { color: theme.textMuted }]}>
        Log history of triggered SOS security events and dispatched alerts.
      </Text>

      {/* Logs list */}
      <View style={styles.listContainer}>
        {logs.map((log, index) => (
          <View
            key={index}
            style={[styles.logCard, { backgroundColor: theme.card, borderColor: theme.border }]}
          >
            <View style={styles.logHeader}>
              <View style={styles.logType}>
                <View style={[styles.alertDotContainer, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
                  <Ionicons name="alert-circle" size={18} color={theme.danger} />
                </View>
                <Text style={[styles.logTitle, { color: theme.text }]}>Emergency SOS Triggered</Text>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: theme.success }]}>
                <Text style={[styles.statusText, { color: theme.success }]}>{log.status}</Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.logDetails}>
              <View style={styles.detailItem}>
                <Ionicons name="location-outline" size={16} color={theme.textMuted} />
                <Text style={[styles.detailText, { color: theme.text }]}>Location: {log.location}</Text>
              </View>

              <View style={styles.detailItem}>
                <Ionicons name="time-outline" size={16} color={theme.textMuted} />
                <Text style={[styles.detailText, { color: theme.text }]}>Time: {log.time}</Text>
              </View>

              <View style={styles.detailItem}>
                <Ionicons name="calendar-outline" size={16} color={theme.textMuted} />
                <Text style={[styles.detailText, { color: theme.text }]}>Date: {log.date}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 40,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
    marginBottom: 25,
  },
  listContainer: {
    gap: 16,
  },
  logCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logType: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  alertDotContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  logDetails: {
    gap: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  detailText: {
    fontSize: 13,
    fontWeight: '600',
  },
});