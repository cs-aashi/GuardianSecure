import React, { useState } from 'react';
import {
  ActivityIndicator,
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

export default function AIAssistant() {
  const theme = Colors.dark;
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastQuestion, setLastQuestion] = useState('');

  const askAI = async () => {
    if (!question.trim()) return;
    setLoading(true);
    setAnswer('');
    setLastQuestion(question);
    
    // Simulate AI thinking
    setTimeout(() => {
      setAnswer(
        'This is a demo AI response. Gemini API will be connected next. I can help analyze routes, recall emergency contacts, and suggest safety precautions.'
      );
      setLoading(false);
      setQuestion('');
    }, 1200);
  };

  const quickPrompts = [
    'How do I trigger SOS?',
    'Is my route to Hazratganj safe?',
    'Tips for night travel safety',
  ];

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
        <Text style={[styles.headerTitle, { color: theme.text }]}>Guardian AI</Text>
      </View>

      {/* Chat Area */}
      <ScrollView
        style={styles.chatArea}
        contentContainerStyle={styles.chatContentContainer}
        showsVerticalScrollIndicator={false}
      >
        {lastQuestion === '' && answer === '' && (
          <View style={styles.emptyState}>
            <View style={[styles.aiLargeIconWrapper, { backgroundColor: `${theme.primary}15` }]}>
              <Ionicons name="chatbubble-ellipses" size={48} color={theme.primary} />
            </View>
            <Text style={[styles.welcomeTitle, { color: theme.text }]}>Guardian AI Assistant</Text>
            <Text style={[styles.welcomeSubtitle, { color: theme.textMuted }]}>
              Ask me safety tips, route recommendations, or how to set up your profile.
            </Text>
          </View>
        )}

        {lastQuestion !== '' && (
          <View style={styles.userBubbleContainer}>
            <View style={[styles.userBubble, { backgroundColor: theme.primary }]}>
              <Text style={styles.userBubbleText}>{lastQuestion}</Text>
            </View>
          </View>
        )}

        {loading && (
          <View style={styles.aiBubbleContainer}>
            <View style={[styles.aiBubble, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <ActivityIndicator size="small" color={theme.primary} style={{ marginRight: 8 }} />
              <Text style={[styles.aiBubbleText, { color: theme.text }]}>Thinking...</Text>
            </View>
          </View>
        )}

        {answer !== '' && !loading && (
          <View style={styles.aiBubbleContainer}>
            <View style={[styles.aiAvatar, { backgroundColor: `${theme.primary}20` }]}>
              <Ionicons name="chatbubble-ellipses" size={14} color={theme.primary} />
            </View>
            <View style={[styles.aiBubble, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <Text style={[styles.aiBubbleText, { color: theme.text }]}>{answer}</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Quick Prompt Chips */}
      {lastQuestion === '' && (
        <View style={styles.chipsSection}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsScroll}>
            {quickPrompts.map((prompt, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.7}
                onPress={() => setQuestion(prompt)}
                style={[styles.chip, { backgroundColor: theme.card, borderColor: theme.border }]}
              >
                <Text style={[styles.chipText, { color: theme.text }]}>{prompt}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Input Section */}
      <View style={[styles.inputSection, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
        <View style={[styles.inputContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <TextInput
            placeholder="Ask a safety question..."
            placeholderTextColor={theme.textMuted}
            value={question}
            onChangeText={setQuestion}
            style={[styles.textInput, { color: theme.text }]}
          />
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={askAI}
            style={[styles.sendButton, { backgroundColor: theme.primary }]}
          >
            <Ionicons name="arrow-up" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 15,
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
  chatArea: {
    flex: 1,
    paddingHorizontal: 20,
  },
  chatContentContainer: {
    paddingVertical: 15,
    gap: 16,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80,
    paddingHorizontal: 30,
  },
  aiLargeIconWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: '850',
    marginBottom: 10,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    fontWeight: '500',
  },
  userBubbleContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    width: '100%',
  },
  userBubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
    borderBottomRightRadius: 4,
    maxWidth: '80%',
  },
  userBubbleText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  aiBubbleContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    width: '100%',
    gap: 8,
  },
  aiAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiBubble: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    maxWidth: '75%',
    alignItems: 'center',
  },
  aiBubbleText: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 19,
  },
  chipsSection: {
    paddingVertical: 10,
  },
  chipsScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  inputSection: {
    paddingHorizontal: 20,
    paddingBottom: 25,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 24,
    paddingLeft: 16,
    paddingRight: 6,
    height: 52,
  },
  textInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});