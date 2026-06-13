import React from 'react';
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

export default function Home() {
  const theme = Colors.dark;

  const handleSOS = () => {
    Alert.alert(
      '🚨 SOS Activated',
      'Emergency contacts notified.\nLive location shared.'
    );
  };

  const menuItems = [
    {
      title: 'Safe Route',
      description: 'Find well-lit paths',
      route: '/safe-route',
      icon: 'map-outline' as const,
      color: theme.success,
    },
    {
      title: 'Contacts',
      description: 'Emergency network',
      route: '/emergency-contacts',
      icon: 'people-outline' as const,
      color: theme.primary,
    },
    {
      title: 'Live Tracking',
      description: 'Share GPS location',
      route: '/live-tracking',
      icon: 'navigate-outline' as const,
      color: '#8E44AD',
    },
    {
      title: 'Guardian AI',
      description: 'Ask safety questions',
      route: '/ai-assistant',
      icon: 'chatbubble-ellipses-outline' as const,
      color: theme.warning,
    },
    {
      title: 'Smart SOS',
      description: 'Trigger backup alerts',
      route: '/smart-sos',
      icon: 'radio-outline' as const,
      color: theme.danger,
    },
    {
      title: 'Reports',
      description: 'Incidents log',
      route: '/community-report',
      icon: 'warning-outline' as const,
      color: '#EF6C00',
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Header Section */}
      <View style={styles.header}>
        <View style={styles.headerTitleRow}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>GuardianSecure</Text>
          <View style={[styles.statusBadge, { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: theme.success }]}>
            <View style={[styles.statusDot, { backgroundColor: theme.success }]} />
            <Text style={[styles.statusText, { color: theme.success }]}>ACTIVE</Text>
          </View>
        </View>
        <Text style={[styles.headerSubtitle, { color: theme.textMuted }]}>AI Safety Companion</Text>
      </View>

      {/* Hero SOS Button Section */}
      <View style={styles.sosSection}>
        <View style={[styles.sosOuterRing, { borderColor: 'rgba(239, 68, 68, 0.15)' }]}>
          <View style={[styles.sosInnerRing, { borderColor: 'rgba(239, 68, 68, 0.3)' }]}>
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleSOS}
              style={[styles.sosButton, { backgroundColor: theme.danger }]}
            >
              <Ionicons name="alert-circle" size={44} color="white" />
              <Text style={styles.sosText}>SOS</Text>
            </TouchableOpacity>
          </View>
        </View>
        <Text style={[styles.sosHint, { color: theme.textMuted }]}>Tap to trigger emergency response</Text>
      </View>

      {/* Features Grid Title */}
      <View style={styles.gridHeader}>
        <Text style={[styles.gridTitle, { color: theme.text }]}>Safety Services</Text>
      </View>

      {/* Grid of features */}
      <View style={styles.grid}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            activeOpacity={0.7}
            onPress={() => router.push(item.route as any)}
            style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
          >
            <View style={[styles.iconWrapper, { backgroundColor: `${item.color}15` }]}>
              <Ionicons name={item.icon} size={24} color={item.color} />
            </View>
            <Text style={[styles.cardTitle, { color: theme.text }]}>{item.title}</Text>
            <Text style={[styles.cardDescription, { color: theme.textMuted }]}>{item.description}</Text>
          </TouchableOpacity>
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
  header: {
    marginBottom: 30,
  },
  headerTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 4,
    fontWeight: '500',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '800',
  },
  sosSection: {
    alignItems: 'center',
    marginVertical: 15,
  },
  sosOuterRing: {
    width: 200,
    height: 200,
    borderRadius: 100,
    borderWidth: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosInnerRing: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosButton: {
    width: 136,
    height: 136,
    borderRadius: 68,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  sosText: {
    color: 'white',
    fontSize: 26,
    fontWeight: '900',
    marginTop: 4,
  },
  sosHint: {
    marginTop: 15,
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
  gridHeader: {
    marginTop: 25,
    marginBottom: 15,
  },
  gridTitle: {
    fontSize: 18,
    fontWeight: '850',
    letterSpacing: -0.2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  card: {
    width: '48%',
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 4,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  cardDescription: {
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
    lineHeight: 14,
  },
});