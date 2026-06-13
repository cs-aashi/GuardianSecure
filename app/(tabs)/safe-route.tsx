import React, { useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

export default function SafeRoute() {
  const theme = Colors.dark;
  const [destination, setDestination] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [profile, setProfile] = useState('Woman');

  const getSafetyScore = () => {
    switch (profile) {
      case 'Woman':
        return 95;
      case 'Student':
        return 90;
      case 'Tourist':
        return 85;
      case 'Senior Citizen':
        return 93;
      default:
        return 80;
    }
  };

  const getRecommendation = () => {
    switch (profile) {
      case 'Woman':
        return 'Recommended because of better lighting, active retail areas, and higher visibility patrol spots.';
      case 'Student':
        return 'Recommended because of active public transit corridors and student housing patrol zones.';
      case 'Tourist':
        return 'Recommended because it uses major well-lit landmarks and pedestrian-only pathways.';
      case 'Senior Citizen':
        return 'Recommended because of wider paved crossings, low congestion, and closer medical center hubs.';
      default:
        return 'Recommended route.';
    }
  };

  const safetyScore = getSafetyScore();

  const checkRoute = () => {
    if (!destination.trim()) {
      alert('Please enter a destination');
      return;
    }
    setShowResult(true);
  };

  const openRoute = () => {
    Linking.openURL(
      `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
        destination
      )}`
    );
  };

  const profiles = [
    { name: 'Woman', icon: 'female-outline' as const, color: '#F472B6' },
    { name: 'Student', icon: 'school-outline' as const, color: '#60A5FA' },
    { name: 'Tourist', icon: 'globe-outline' as const, color: '#34D399' },
    { name: 'Senior Citizen', icon: 'body-outline' as const, color: '#FB7185' },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Custom Back/Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => router.back()}
          style={[styles.backButton, { backgroundColor: theme.card, borderColor: theme.border }]}
        >
          <Ionicons name="chevron-back" size={20} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Safe Routes</Text>
      </View>

      {/* Profile Selector Section */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Select Safety Profile</Text>
      <View style={styles.profileRow}>
        {profiles.map((item) => {
          const isSelected = profile === item.name;
          return (
            <TouchableOpacity
              key={item.name}
              activeOpacity={0.8}
              onPress={() => setProfile(item.name)}
              style={[
                styles.profileCard,
                {
                  backgroundColor: isSelected ? `${item.color}20` : theme.card,
                  borderColor: isSelected ? item.color : theme.border,
                },
              ]}
            >
              <View style={[styles.profileIconWrapper, { backgroundColor: `${item.color}15` }]}>
                <Ionicons name={item.icon} size={20} color={item.color} />
              </View>
              <Text style={[styles.profileLabel, { color: isSelected ? theme.text : theme.textMuted }]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Input Fields */}
      <View style={styles.inputSection}>
        <Text style={[styles.inputLabel, { color: theme.text }]}>Starting Location</Text>
        <View style={[styles.inputContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="location" size={20} color={theme.primary} style={styles.inputIcon} />
          <TextInput
            value="Current GPS Location"
            editable={false}
            style={[styles.textInput, { color: theme.text }]}
          />
        </View>

        <Text style={[styles.inputLabel, { color: theme.text }]}>Destination</Text>
        <View style={[styles.inputContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Ionicons name="flag-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
          <TextInput
            placeholder="Search destination..."
            placeholderTextColor={theme.textMuted}
            value={destination}
            onChangeText={setDestination}
            style={[styles.textInput, { color: theme.text }]}
          />
        </View>
      </View>

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={checkRoute}
        style={[styles.primaryButton, { backgroundColor: theme.primary }]}
      >
        <Text style={styles.buttonText}>Analyze Route Safety</Text>
        <Ionicons name="shield-search" size={20} color="white" style={{ marginLeft: 8 }} />
      </TouchableOpacity>

      {showResult && (
        <View style={styles.resultsWrapper}>
          {/* Main analysis summary */}
          <View style={[styles.resultSummaryCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.resultTitle, { color: theme.text }]}>Route Analysis</Text>
            
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryLabel, { color: theme.textMuted }]}>Active Profile</Text>
              <Text style={[styles.summaryValue, { color: theme.text }]}>{profile}</Text>
            </View>

            <View style={styles.summaryItem}>
              <Text style={[styles.summaryLabel, { color: theme.textMuted }]}>Target Destination</Text>
              <Text style={[styles.summaryValue, { color: theme.text }]} numberOfLines={1}>{destination}</Text>
            </View>

            <View style={styles.summaryItem}>
              <Text style={[styles.summaryLabel, { color: theme.textMuted }]}>Overall Route Rating</Text>
              <Text style={[styles.summaryValue, { color: theme.success, fontWeight: '800' }]}>{safetyScore}/100</Text>
            </View>
          </View>

          {/* Available Routes List */}
          <Text style={[styles.sectionTitle, { color: theme.text }]}>Safe Path Options</Text>
          
          {/* Route A - Safe */}
          <View style={[styles.routeCard, { borderColor: theme.success, backgroundColor: 'rgba(16, 185, 129, 0.04)' }]}>
            <View style={styles.routeHeader}>
              <View style={styles.routeNameWrapper}>
                <View style={[styles.routeIndicatorDot, { backgroundColor: theme.success }]} />
                <Text style={[styles.routeName, { color: theme.text }]}>Route A (Recommended)</Text>
              </View>
              <View style={[styles.scoreBadge, { backgroundColor: `${theme.success}20` }]}>
                <Text style={{ color: theme.success, fontWeight: '750', fontSize: 12 }}>{safetyScore} Score</Text>
              </View>
            </View>
            <Text style={[styles.routeDetails, { color: theme.textMuted }]}>
              Distance: 5.8 km • Time: 18 min
            </Text>
            <View style={styles.tagContainer}>
              <Text style={[styles.tag, { backgroundColor: theme.card, color: theme.text }]}>💡 High Lighting</Text>
              <Text style={[styles.tag, { backgroundColor: theme.card, color: theme.text }]}>👥 High Crowds</Text>
              <Text style={[styles.tag, { backgroundColor: theme.card, color: theme.text }]}>🛡 Low Risk</Text>
            </View>
          </View>

          {/* Route B - Mod */}
          <View style={[styles.routeCard, { borderColor: theme.warning, backgroundColor: 'rgba(245, 158, 11, 0.04)' }]}>
            <View style={styles.routeHeader}>
              <View style={styles.routeNameWrapper}>
                <View style={[styles.routeIndicatorDot, { backgroundColor: theme.warning }]} />
                <Text style={[styles.routeName, { color: theme.text }]}>Route B (Alternative)</Text>
              </View>
              <View style={[styles.scoreBadge, { backgroundColor: `${theme.warning}20` }]}>
                <Text style={{ color: theme.warning, fontWeight: '750', fontSize: 12 }}>{safetyScore - 15} Score</Text>
              </View>
            </View>
            <Text style={[styles.routeDetails, { color: theme.textMuted }]}>
              Distance: 5.1 km • Time: 15 min
            </Text>
            <View style={styles.tagContainer}>
              <Text style={[styles.tag, { backgroundColor: theme.card, color: theme.text }]}>💡 Mod Lighting</Text>
              <Text style={[styles.tag, { backgroundColor: theme.card, color: theme.text }]}>🛡 Mod Risk</Text>
            </View>
          </View>

          {/* Route C - Warning */}
          <View style={[styles.routeCard, { borderColor: theme.danger, backgroundColor: 'rgba(239, 68, 68, 0.04)' }]}>
            <View style={styles.routeHeader}>
              <View style={styles.routeNameWrapper}>
                <View style={[styles.routeIndicatorDot, { backgroundColor: theme.danger }]} />
                <Text style={[styles.routeName, { color: theme.text }]}>Route C (Fastest)</Text>
              </View>
              <View style={[styles.scoreBadge, { backgroundColor: `${theme.danger}20` }]}>
                <Text style={{ color: theme.danger, fontWeight: '750', fontSize: 12 }}>{safetyScore - 30} Score</Text>
              </View>
            </View>
            <Text style={[styles.routeDetails, { color: theme.textMuted }]}>
              Distance: 4.7 km • Time: 13 min
            </Text>
            <View style={styles.tagContainer}>
              <Text style={[styles.tag, { backgroundColor: theme.card, color: theme.text }]}>🌑 Low Lighting</Text>
              <Text style={[styles.tag, { backgroundColor: theme.card, color: theme.text }]}>🛡 High Risk</Text>
            </View>
          </View>

          {/* AI Recommendation panel */}
          <View style={[styles.aiRecommendationCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.aiHeader}>
              <View style={[styles.aiAvatar, { backgroundColor: `${theme.primary}20` }]}>
                <Ionicons name="chatbubble-ellipses" size={16} color={theme.primary} />
              </View>
              <Text style={[styles.aiTitle, { color: theme.text }]}>Guardian AI Recommendation</Text>
            </View>
            <Text style={[styles.aiMessageText, { color: theme.text }]}>
              {getRecommendation()}
            </Text>
          </View>

          {/* Launch External Maps */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={openRoute}
            style={[styles.mapsButton, { backgroundColor: theme.success }]}
          >
            <Text style={styles.buttonText}>Launch Google Maps Navigation</Text>
            <Ionicons name="navigate-outline" size={18} color="white" style={{ marginLeft: 8 }} />
          </TouchableOpacity>
        </View>
      )}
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
    paddingBottom: 50,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 15,
    marginBottom: 12,
  },
  profileRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 20,
  },
  profileCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1.5,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  profileLabel: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  inputSection: {
    gap: 8,
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    marginTop: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
  },
  inputIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 54,
    borderRadius: 14,
    marginTop: 5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '750',
  },
  resultsWrapper: {
    marginTop: 25,
    gap: 15,
  },
  resultSummaryCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  resultTitle: {
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 4,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 13,
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 13,
    fontWeight: '700',
    maxWidth: '60%',
  },
  routeCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 16,
    gap: 8,
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  routeNameWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeIndicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  routeName: {
    fontSize: 14,
    fontWeight: '800',
  },
  scoreBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  routeDetails: {
    fontSize: 12,
    fontWeight: '600',
  },
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    fontSize: 11,
    fontWeight: '700',
    overflow: 'hidden',
  },
  aiRecommendationCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aiAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  aiTitle: {
    fontSize: 14,
    fontWeight: '850',
  },
  aiMessageText: {
    fontSize: 13,
    fontWeight: '600',
    lineHeight: 18,
  },
  mapsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: 12,
    marginBottom: 10,
  },
});