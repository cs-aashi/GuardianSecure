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

export default function SmartSOS() {
  const theme = Colors.dark;
  const [sosCount, setSOSCount] = useState(0);
  const [lastSOS, setLastSOS] = useState('');

  const contacts = [
    { name: 'Mom', phone: '9876543210' },
    { name: 'Dad', phone: '9876543211' },
    { name: 'Brother', phone: '9876543212' },
  ];

  const activateSOS = () => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' ' + new Date().toLocaleDateString();

    setSOSCount(prev => prev + 1);
    setLastSOS(currentTime);

    Alert.alert(
      '🚨 Emergency Alert',
      'Alert sent to all emergency contacts.\nLocation shared successfully.'
    );
  };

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
        <Text style={[styles.headerTitle, { color: theme.text }]}>Smart SOS</Text>
      </View>

      {/* Hero SOS Button Section */}
      <View style={styles.sosSection}>
        <View style={[styles.sosOuterRing, { borderColor: 'rgba(239, 68, 68, 0.15)' }]}>
          <View style={[styles.sosInnerRing, { borderColor: 'rgba(239, 68, 68, 0.3)' }]}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={activateSOS}
              style={[styles.sosButton, { backgroundColor: theme.danger }]}
            >
              <Ionicons name="alert-circle" size={48} color="white" />
              <Text style={styles.sosText}>SOS</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={[styles.sosHint, { color: theme.textMuted }]}>
          Hold down or press twice in a critical emergency
        </Text>
      </View>

      {/* Emergency Contacts List */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Contacts To Notify</Text>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        {contacts.map((contact, index) => (
          <View
            key={index}
            style={[
              styles.contactRow,
              index !== contacts.length - 1 && { borderBottomColor: theme.border, borderBottomWidth: StyleSheet.hairlineWidth },
            ]}
          >
            <View style={styles.contactLeft}>
              <View style={[styles.avatarWrapper, { backgroundColor: `${theme.primary}15` }]}>
                <Ionicons name="person" size={14} color={theme.primary} />
              </View>
              <View>
                <Text style={[styles.contactName, { color: theme.text }]}>{contact.name}</Text>
                <Text style={[styles.contactPhone, { color: theme.textMuted }]}>{contact.phone}</Text>
              </View>
            </View>
            <Ionicons name="shield-checkmark" size={16} color={theme.success} />
          </View>
        ))}
      </View>

      {/* Alert Status Info Panel */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Telemetry Status</Text>
      <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <View style={styles.statusRow}>
          <Text style={[styles.statusLabel, { color: theme.textMuted }]}>GPS Signal</Text>
          <Text style={[styles.statusValue, { color: theme.success }]}>🟢 Active Broadcast</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <View style={styles.statusRow}>
          <Text style={[styles.statusLabel, { color: theme.textMuted }]}>Alerts Sent Today</Text>
          <Text style={[styles.statusValue, { color: theme.text }]}>{sosCount}</Text>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <View style={styles.statusRow}>
          <Text style={[styles.statusLabel, { color: theme.textMuted }]}>Last Activation</Text>
          <Text style={[styles.statusValue, { color: lastSOS ? theme.danger : theme.textMuted }]}>
            {lastSOS || 'No SOS events logged'}
          </Text>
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
    marginBottom: 25,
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
  sosSection: {
    alignItems: 'center',
    marginVertical: 20,
  },
  sosOuterRing: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosInnerRing: {
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosButton: {
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.45,
    shadowRadius: 16,
    elevation: 8,
  },
  sosText: {
    color: 'white',
    fontSize: 28,
    fontWeight: '900',
    marginTop: 4,
  },
  sosHint: {
    marginTop: 18,
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 30,
    lineHeight: 18,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginTop: 20,
    marginBottom: 12,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 10,
  },
  contactRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarWrapper: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactName: {
    fontSize: 14,
    fontWeight: '750',
  },
  contactPhone: {
    fontSize: 12,
    fontWeight: '500',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  statusLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  statusValue: {
    fontSize: 13,
    fontWeight: '750',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
});