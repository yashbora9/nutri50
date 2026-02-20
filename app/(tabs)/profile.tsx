import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';
import { HEALTH_GOALS } from '../../src/types';

export default function ProfileScreen() {
  const router = useRouter();
  const { state } = useApp();
  const { user } = state;

  const goalLabel = HEALTH_GOALS.find(g => g.value === user?.healthGoal)?.labelDE || 'Allgemein fit';

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Ihr Profil</Text>
      </View>

      <View style={styles.avatarSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{user?.name?.charAt(0)?.toUpperCase() || '?'}</Text>
        </View>
        <Text style={styles.name}>{user?.name || 'Gast'}</Text>
      </View>

      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Alter</Text>
          <Text style={styles.infoValue}>{user?.age || '-'} Jahre</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Gewicht</Text>
          <Text style={styles.infoValue}>{user?.weight || '-'} kg</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Größe</Text>
          <Text style={styles.infoValue}>{user?.height || '-'} cm</Text>
        </View>
        <View style={[styles.infoRow, styles.infoRowLast]}>
          <Text style={styles.infoLabel}>Ziel</Text>
          <Text style={styles.infoValue}>{goalLabel}</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.editButton}
        onPress={() => router.push('/onboarding')}
      >
        <Text style={styles.editButtonText}>✏️ Profil ändern</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Nutri50+ v0.2</Text>
        <Text style={styles.footerSubtext}>Einfach. Gesund. Gut.</Text>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  header: { padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: '700', color: '#2D2D2D' },
  
  avatarSection: { alignItems: 'center', paddingVertical: 20 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#6B8E6B', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 36, fontWeight: '700', color: '#fff' },
  name: { fontSize: 26, fontWeight: '600', color: '#2D2D2D' },

  infoCard: { marginHorizontal: 24, backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden' },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 18, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  infoRowLast: { borderBottomWidth: 0 },
  infoLabel: { fontSize: 18, color: '#666' },
  infoValue: { fontSize: 18, fontWeight: '600', color: '#2D2D2D' },

  editButton: { marginHorizontal: 24, marginTop: 24, backgroundColor: '#6B8E6B', padding: 18, borderRadius: 14, alignItems: 'center' },
  editButtonText: { fontSize: 18, fontWeight: '600', color: '#fff' },

  footer: { marginTop: 40, alignItems: 'center' },
  footerText: { fontSize: 16, color: '#999' },
  footerSubtext: { fontSize: 14, color: '#ccc', marginTop: 4 },
});
