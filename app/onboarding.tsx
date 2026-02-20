import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../src/context/AppContext';
import { HEALTH_GOALS, UserProfile } from '../src/types';

export default function Onboarding() {
  const router = useRouter();
  const { saveUser } = useApp();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '',
    age: '55',
    weight: '70',
    height: '170',
    healthGoal: 'general' as UserProfile['healthGoal'],
  });

  const updateForm = (key: string, value: string) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleComplete = async () => {
    const user: UserProfile = {
      id: Date.now().toString(),
      name: form.name,
      age: parseInt(form.age) || 55,
      weight: parseInt(form.weight) || 70,
      height: parseInt(form.height) || 170,
      healthGoal: form.healthGoal,
      hasCompletedOnboarding: true,
    };
    await saveUser(user);
    router.replace('/(tabs)');
  };

  const canProceed = () => {
    if (step === 0) return form.name.length > 0;
    return true;
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Willkommen!</Text>
            <Text style={styles.stepSubtitle}>Wie heißen Sie?</Text>
            <TextInput
              style={styles.input}
              value={form.name}
              onChangeText={(v) => updateForm('name', v)}
              placeholder="Ihr Name"
              placeholderTextColor="#aaa"
            />
          </View>
        );

      case 1:
        return (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Ihre Daten</Text>
            <Text style={styles.stepSubtitle}>Damit wir Sie beraten können</Text>
            
            <View style={styles.inputRow}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Alter</Text>
                <TextInput
                  style={styles.input}
                  value={form.age}
                  onChangeText={(v) => updateForm('age', v)}
                  keyboardType="numeric"
                />
              </View>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Gewicht (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={form.weight}
                  onChangeText={(v) => updateForm('weight', v)}
                  keyboardType="numeric"
                />
              </View>
            </View>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Größe (cm)</Text>
              <TextInput
                style={styles.input}
                value={form.height}
                onChangeText={(v) => updateForm('height', v)}
                keyboardType="numeric"
              />
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Ihr Ziel</Text>
            <Text style={styles.stepSubtitle}>Was möchten Sie erreichen?</Text>
            
            {HEALTH_GOALS.map((goal) => (
              <TouchableOpacity
                key={goal.value}
                style={[styles.goalCard, form.healthGoal === goal.value && styles.goalCardActive]}
                onPress={() => updateForm('healthGoal', goal.value)}
              >
                <Text style={[styles.goalText, form.healthGoal === goal.value && styles.goalTextActive]}>
                  {goal.labelDE}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.progress}>
        {[0, 1, 2].map((i) => (
          <View key={i} style={[styles.progressDot, i <= step && styles.progressDotActive]} />
        ))}
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderStep()}
      </ScrollView>

      <View style={styles.footer}>
        {step > 0 && (
          <TouchableOpacity style={styles.backButton} onPress={() => setStep(s => s - 1)}>
            <Text style={styles.backButtonText}>Zurück</Text>
          </TouchableOpacity>
        )}
        
        {step < 2 ? (
          <TouchableOpacity 
            style={[styles.nextButton, !canProceed() && styles.nextButtonDisabled]} 
            onPress={() => setStep(s => s + 1)}
            disabled={!canProceed()}
          >
            <Text style={styles.nextButtonText}>Weiter</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.nextButton} onPress={handleComplete}>
            <Text style={styles.nextButtonText}>Fertig</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  progress: { flexDirection: 'row', justifyContent: 'center', paddingTop: 60, paddingBottom: 20, gap: 10 },
  progressDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#ddd' },
  progressDotActive: { backgroundColor: '#6B8E6B', width: 30 },
  
  scrollView: { flex: 1 },
  step: { padding: 24 },
  stepTitle: { fontSize: 28, fontWeight: '700', color: '#2D2D2D', marginBottom: 8 },
  stepSubtitle: { fontSize: 18, color: '#666', marginBottom: 24 },
  
  input: { backgroundColor: '#fff', borderRadius: 12, padding: 18, fontSize: 20, borderWidth: 1, borderColor: '#e0e0e0', marginBottom: 16 },
  inputGroup: { marginBottom: 16 },
  inputLabel: { fontSize: 16, fontWeight: '600', color: '#2D2D2D', marginBottom: 8 },
  inputRow: { flexDirection: 'row', gap: 12 },
  
  goalCard: { backgroundColor: '#fff', borderRadius: 14, padding: 20, marginBottom: 12, borderWidth: 2, borderColor: '#e0e0e0' },
  goalCardActive: { borderColor: '#6B8E6B', backgroundColor: '#f5f9f5' },
  goalText: { fontSize: 20, color: '#2D2D2D', fontWeight: '500' },
  goalTextActive: { color: '#6B8E6B', fontWeight: '600' },

  footer: { flexDirection: 'row', padding: 24, paddingBottom: 40, gap: 12 },
  backButton: { flex: 1, padding: 18, borderRadius: 14, borderWidth: 2, borderColor: '#ddd', alignItems: 'center' },
  backButtonText: { fontSize: 18, color: '#666', fontWeight: '600' },
  nextButton: { flex: 2, backgroundColor: '#6B8E6B', padding: 18, borderRadius: 14, alignItems: 'center' },
  nextButtonDisabled: { backgroundColor: '#ccc' },
  nextButtonText: { fontSize: 18, color: '#fff', fontWeight: '600' },
});
