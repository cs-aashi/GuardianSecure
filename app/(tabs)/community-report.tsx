import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

export default function CommunityReport() {
  const theme = Colors.dark;
  const [reports, setReports] = useState(0);

  const submitReport = (type: string) => {
    setReports(prev => prev + 1);

    Alert.alert(
      'Report Submitted',
      `${type} report submitted successfully.\nThank you for keeping the community safe.`
    );
  };

  const reportTypes = [
    { name: 'Poor Lighting', icon: 'flashlight-outline' as const, color: theme.warning },
    { name: 'Harassment', icon: 'hand-left-outline' as const, color: theme.danger },
    { name: 'Suspicious Activity', icon: 'eye-outline' as const, color: '#F59E0B' },
    { name: 'Unsafe Area', icon: 'alert-circle-outline' as const, color: '#EF4444' },
    { name: 'Road Block', icon: 'close-circle-outline' as const, color: theme.textMuted },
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
        <Text style={[styles.headerTitle, { color: theme.text }]}>Community Safety</Text>
      </View>

      <Text style={[styles.subtitle, { color: theme.textMuted }]}>
        Help improve route safety in your community by instantly reporting incidents.
      </Text>

      {/* Grid of incident reports */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>File Report Type</Text>
      <View style={styles.listContainer}>
        {reportTypes.map((item, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.7}
            onPress={() => submitReport(item.name)}
            style={[styles.reportCard, { backgroundColor: theme.card, borderColor: theme.border }]}
          >
            <View style={styles.reportLeft}>
              <View style={[styles.iconWrapper, { backgroundColor: `${item.color}15` }]}>
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>
              <Text style={[styles.reportName, { color: theme.text }]}>{item.name}</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Community Stats Panel */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Dashboard Statistics</Text>
      <View style={[styles.statsCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.statLeft}>
          <View style={[styles.statIconWrapper, { backgroundColor: 'rgba(59, 130, 246, 0.15)' }]}>
            <Ionicons name="analytics" size={24} color={theme.primary} />
          </View>
          <View>
            <Text style={[styles.statValue, { color: theme.text }]}>{reports}</Text>
            <Text style={[styles.statLabel, { color: theme.textMuted }]}>Reports Filed Today</Text>
          </View>
        </View>

        <View style={[styles.statusBadge, { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: theme.success }]}>
          <Text style={[styles.statusText, { color: theme.success }]}>VERIFIED</Text>
        </View>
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
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 15,
    marginBottom: 12,
  },
  listContainer: {
    gap: 10,
    marginBottom: 25,
  },
  reportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  reportLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportName: {
    fontSize: 14,
    fontWeight: '750',
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
  },
  statLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  statIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '900',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 10,
    fontWeight: '800',
  },
});