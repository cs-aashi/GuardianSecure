import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Animated, Easing, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '@/constants/theme';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const theme = Colors.dark;
  const [showIntro, setShowIntro] = useState(true);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const welcomeFadeAnim = useRef(new Animated.Value(0)).current;
  const welcomeSlideAnim = useRef(new Animated.Value(25)).current;
  
  // Pulse animation for the shield logo
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Intro animation sequence: Fade in -> Hold -> Fade out
    Animated.sequence([
      // 1. Fade in & scale up the quote text
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.0,
          duration: 800,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
      // 2. Hold the quote text visible (reduced delay for snappier experience)
      Animated.delay(1200),
      // 3. Fade out the quote text
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 500,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1.04,
          duration: 500,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      // Intro complete, disable intro overlay
      setShowIntro(false);
      // 4. Fade in and slide up the Welcome screen contents
      Animated.parallel([
        Animated.timing(welcomeFadeAnim, {
          toValue: 1,
          duration: 800,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(welcomeSlideAnim, {
          toValue: 0,
          duration: 800,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, [fadeAnim, scaleAnim, welcomeFadeAnim, welcomeSlideAnim]);

  // Handle gentle logo pulsing animation loop
  useEffect(() => {
    if (!showIntro) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.06,
            duration: 2000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1.0,
            duration: 2000,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [showIntro, pulseAnim]);

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {/* Decorative Ambient Glow Layers */}
      <View style={[styles.ambientGlow1, { backgroundColor: theme.primary }]} />
      <View style={[styles.ambientGlow2, { backgroundColor: theme.success }]} />

      {/* Main Welcome Screen (Initially Hidden, Fades & Slides In After Intro) */}
      <Animated.View 
        style={[
          styles.container, 
          { 
            opacity: showIntro ? 0 : welcomeFadeAnim,
            transform: [{ translateY: welcomeSlideAnim }]
          }
        ]}
      >
        <View style={styles.iconContainer}>
          {/* Outer Ring Pulse */}
          <Animated.View style={[
            styles.glowOuter, 
            { 
              backgroundColor: theme.primary,
              transform: [{ scale: pulseAnim }],
            }
          ]} />
          {/* Inner Ring Pulse */}
          <Animated.View style={[
            styles.glowInner, 
            { 
              backgroundColor: theme.primary,
              transform: [{ scale: Animated.multiply(pulseAnim, 0.85) }],
            }
          ]} />
          
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <Ionicons name="shield-checkmark" size={96} color={theme.primary} />
          </Animated.View>
        </View>

        {/* Title styled with a bold two-tone structure */}
        <Text style={styles.title}>
          <Text style={[styles.titleBold, { color: theme.text }]}>Guardian</Text>
          <Text style={[styles.titleAccent, { color: theme.primary }]}>Secure</Text>
        </Text>
        
        <Text style={[styles.subtitle, { color: theme.textMuted }]}>
          AI-POWERED SAFETY COMPANION
        </Text>

        {/* Re-designed Features: Individual premium cards */}
        <View style={styles.featuresList}>
          {[
            { name: "Safe Routes Planning", icon: "map-outline", color: theme.success },
            { name: "Smart SOS Dispatcher", icon: "radio-outline", color: theme.danger },
            { name: "Real-time GPS Tracking", icon: "navigate-outline", color: theme.primary },
            { name: "Guardian AI Assistant", icon: "chatbubble-ellipses-outline", color: theme.warning }
          ].map((item, idx) => (
            <View key={idx} style={[styles.featureItem, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <View style={[styles.featureIconContainer, { backgroundColor: `${item.color}15` }]}>
                <Ionicons name={item.icon as any} size={20} color={item.color} />
              </View>
              <Text style={[styles.featureItemText, { color: theme.text }]}>{item.name}</Text>
            </View>
          ))}
        </View>

        {/* High-end Glowing CTA Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => router.push('/home')}
          style={[styles.button, { 
            backgroundColor: theme.primary,
            shadowColor: theme.primary,
          }]}
        >
          <Text style={styles.buttonText}>Get Started</Text>
          <Ionicons name="arrow-forward" size={18} color="white" style={{ marginLeft: 8 }} />
        </TouchableOpacity>
      </Animated.View>

      {/* Startup Intro Screen Overlay */}
      {showIntro && (
        <Animated.View
          style={[
            styles.introContainer,
            {
              backgroundColor: theme.background,
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          <View style={styles.introContent}>
            {/* Elegant minimal shield icon */}
            <View style={styles.introIconContainer}>
              <Ionicons name="shield-outline" size={60} color={theme.primary} style={{ opacity: 0.6 }} />
            </View>

            {/* Project Theme Quote */}
            <View style={styles.quoteWrapper}>
              <Text style={styles.quoteText}>
                <Text style={{ color: 'rgba(248, 250, 252, 0.3)' }}>“</Text>
                <Text style={{ color: theme.text }}>The </Text>
                <Text style={{ color: theme.danger }}>shortest</Text>
                <Text style={{ color: theme.text }}> route{"\n"}is not always{"\n"}the </Text>
                <Text style={{ color: theme.success }}>safest</Text>
                <Text style={{ color: theme.text }}> route.</Text>
                <Text style={{ color: 'rgba(248, 250, 252, 0.3)' }}>”</Text>
              </Text>
            </View>
          </View>

          {/* Brand Footer */}
          <View style={styles.introFooter}>
            <View style={[styles.introDivider, { backgroundColor: theme.border }]} />
            <Text style={[styles.introBrandName, { color: theme.textMuted }]}>GuardianSecure</Text>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 40,
    zIndex: 10,
  },
  ambientGlow1: {
    position: 'absolute',
    top: -120,
    left: -120,
    width: 320,
    height: 320,
    borderRadius: 160,
    opacity: 0.05,
  },
  ambientGlow2: {
    position: 'absolute',
    bottom: -150,
    right: -100,
    width: 360,
    height: 360,
    borderRadius: 180,
    opacity: 0.04,
  },
  iconContainer: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    width: 160,
    height: 160,
  },
  glowOuter: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    opacity: 0.06,
  },
  glowInner: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    opacity: 0.12,
  },
  title: {
    fontSize: 40,
    textAlign: 'center',
    letterSpacing: -1,
  },
  titleBold: {
    fontWeight: '900',
  },
  titleAccent: {
    fontWeight: '900',
  },
  subtitle: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2.5,
    textAlign: 'center',
    marginBottom: 36,
    opacity: 0.7,
  },
  featuresList: {
    width: '100%',
    gap: 10,
    marginBottom: 40,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
  featureIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureItemText: {
    marginLeft: 14,
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 16,
    borderRadius: 28,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  /* Intro Screen Styles */
  introContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
    zIndex: 1000,
  },
  introContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  introIconContainer: {
    marginBottom: 28,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.8,
  },
  quoteWrapper: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  quoteText: {
    fontSize: 32,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 46,
    letterSpacing: -0.5,
  },
  introFooter: {
    alignItems: 'center',
    width: '100%',
  },
  introDivider: {
    width: 36,
    height: 1,
    opacity: 0.1,
    marginBottom: 16,
  },
  introBrandName: {
    fontSize: 10,
    fontWeight: '400',
    letterSpacing: 6,
    textTransform: 'uppercase',
    opacity: 0.35,
  },
});