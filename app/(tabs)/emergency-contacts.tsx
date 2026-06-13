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

export default function EmergencyContacts() {
  const theme = Colors.dark;
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const [contacts, setContacts] = useState([
    {
      name: 'Mom',
      phone: '9876543210',
    },
  ]);

  const addContact = () => {
    if (!name.trim() || !phone.trim()) return;

    setContacts([
      ...contacts,
      {
        name: name.trim(),
        phone: phone.trim(),
      },
    ]);

    setName('');
    setPhone('');
  };

  const removeContact = (indexToRemove: number) => {
    setContacts(contacts.filter((_, idx) => idx !== indexToRemove));
  };

  const callContact = (phoneNumber: string) => {
    Linking.openURL(`tel:${phoneNumber}`).catch(() => {
      alert('Unable to place call on this device');
    });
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
        <Text style={[styles.headerTitle, { color: theme.text }]}>Emergency Contacts</Text>
      </View>

      {/* Input Section */}
      <View style={[styles.formCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={[styles.formTitle, { color: theme.text }]}>Add New Contact</Text>
        
        <View style={[styles.inputContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Ionicons name="person-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
          <TextInput
            placeholder="Contact Name"
            placeholderTextColor={theme.textMuted}
            value={name}
            onChangeText={setName}
            style={[styles.textInput, { color: theme.text }]}
          />
        </View>

        <View style={[styles.inputContainer, { backgroundColor: theme.background, borderColor: theme.border }]}>
          <Ionicons name="call-outline" size={20} color={theme.textMuted} style={styles.inputIcon} />
          <TextInput
            placeholder="Phone Number"
            placeholderTextColor={theme.textMuted}
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={[styles.textInput, { color: theme.text }]}
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={addContact}
          style={[styles.addButton, { backgroundColor: theme.primary }]}
        >
          <Text style={styles.buttonText}>Add Contact</Text>
          <Ionicons name="add" size={20} color="white" style={{ marginLeft: 4 }} />
        </TouchableOpacity>
      </View>

      {/* Contacts List Header */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Trusted Network ({contacts.length})
      </Text>

      {/* Contacts List */}
      <View style={styles.listContainer}>
        {contacts.length === 0 ? (
          <View style={[styles.emptyCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Ionicons name="people-outline" size={40} color={theme.textMuted} />
            <Text style={[styles.emptyText, { color: theme.textMuted }]}>
              No emergency contacts added yet.
            </Text>
          </View>
        ) : (
          contacts.map((contact, index) => (
            <View
              key={index}
              style={[styles.contactCard, { backgroundColor: theme.card, borderColor: theme.border }]}
            >
              <View style={styles.contactInfo}>
                <View style={[styles.avatarWrapper, { backgroundColor: `${theme.primary}15` }]}>
                  <Text style={[styles.avatarLetter, { color: theme.primary }]}>
                    {contact.name.charAt(0).toUpperCase() || 'C'}
                  </Text>
                </View>
                <View style={styles.contactTextWrapper}>
                  <Text style={[styles.contactName, { color: theme.text }]}>{contact.name}</Text>
                  <Text style={[styles.contactPhone, { color: theme.textMuted }]}>{contact.phone}</Text>
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.contactActions}>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => callContact(contact.phone)}
                  style={[styles.actionButton, { backgroundColor: 'rgba(16, 185, 129, 0.15)', borderColor: theme.success }]}
                >
                  <Ionicons name="call" size={18} color={theme.success} />
                </TouchableOpacity>

                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => removeContact(index)}
                  style={[styles.actionButton, { backgroundColor: 'rgba(239, 68, 68, 0.15)', borderColor: theme.danger }]}
                >
                  <Ionicons name="trash-outline" size={18} color={theme.danger} />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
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
  formCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 20,
    gap: 14,
    marginBottom: 30,
  },
  formTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 52,
    borderRadius: 12,
    marginTop: 4,
  },
  buttonText: {
    color: 'white',
    fontSize: 15,
    fontWeight: '750',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 15,
  },
  listContainer: {
    gap: 12,
  },
  emptyCard: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 40,
    gap: 12,
  },
  emptyText: {
    fontSize: 13,
    fontWeight: '600',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  contactInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarLetter: {
    fontSize: 18,
    fontWeight: '800',
  },
  contactTextWrapper: {
    flex: 1,
    gap: 2,
  },
  contactName: {
    fontSize: 15,
    fontWeight: '750',
  },
  contactPhone: {
    fontSize: 13,
    fontWeight: '500',
  },
  contactActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    width: 38,
    height: 38,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});