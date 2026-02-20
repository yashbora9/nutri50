import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../src/context/AppContext';
import { Button } from '../src/components/Button';
import { HEALTH_GOALS, DIETARY_RESTRICTIONS, COOKING_SKILLS, COOKING_TIMES, BUDGET_RANGES, UserProfile } from '../src/types';
import { COMMON_MEDICATIONS } from '../src/data/meals';

const STEPS = ['basics', 'goals', 'medications', 'preferences', 'budget'];

export default function Onboarding() {
  const router = useRouter();
  const { saveUser } = useApp();
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    weight: '',
    height: '',
    gender: '' as 'male' | 'female' | 'other' | '',
    healthGoals: [] as string[],
    medications: [] as typeof COMMON_MEDICATIONS,
    dietaryRestrictions: [] as string[],
    cookingSkill: '' as '' | 'beginner' | 'intermediate' | 'experienced',
    cookingTime: 30 as 15 | 30 | 45 | 999,
    budgetPerWeek: 100 as number,
  });

  const updateForm = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const toggleArrayItem = (key: 'healthGoals' | 'dietaryRestrictions', item: string) => {
    setFormData(prev => ({
      ...prev,
      [key]: prev[key].includes(item)
        ? prev[key].filter(i => i !== item)
        : [...prev[key], item]
    }));
  };

  const toggleMedication = (med: typeof COMMON_MEDICATIONS[0]) => {
    setFormData(prev => ({
      ...prev,
      medications: prev.medications.some(m => m.id === med.id)
        ? prev.medications.filter(m => m.id !== med.id)
        : [...prev.medications, med]
    }));
  };

  const handleComplete = async () => {
    const user: UserProfile = {
      id: Date.now().toString(),
      name: formData.name,
      age: parseInt(formData.age) || 50,
      weight: parseInt(formData.weight) || 70,
      height: parseInt(formData.height) || 170,
      gender: formData.gender || 'other',
      healthGoals: formData.healthGoals,
      medications: formData.medications,
      dietaryRestrictions: formData.dietaryRestrictions,
      cookingSkill: formData.cookingSkill || 'intermediate',
      cookingTime: formData.cookingTime,
      budgetPerWeek: formData.budgetPerWeek,
      hasCompletedOnboarding: true,
    };

    await saveUser(user);
    router.replace('/(tabs)');
  };

  const canProceed = () => {
    switch (step) {
      case 0: return formData.name.length > 0;
      case 1: return formData.healthGoals.length > 0;
      case 3: return formData.cookingSkill !== '';
      case 4: return true;
      default: return true;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Let's get to know you</Text>
            <Text style={styles.stepSubtitle}>Basic information helps us personalize your meals</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.label}>What's your name?</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(v) => updateForm('name', v)}
                placeholder="Enter your name"
                placeholderTextColor="#aaa"
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Age</Text>
                <TextInput
                  style={styles.input}
                  value={formData.age}
                  onChangeText={(v) => updateForm('age', v)}
                  placeholder="50"
                  keyboardType="numeric"
                  placeholderTextColor="#aaa"
                />
              </View>
              <View style={{ width: 16 }} />
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Gender</Text>
                <View style={styles.genderRow}>
                  {['male', 'female', 'other'].map(g => (
                    <TouchableOpacity
                      key={g}
                      style={[styles.genderButton, formData.gender === g && styles.genderActive]}
                      onPress={() => updateForm('gender', g as any)}
                    >
                      <Text style={[styles.genderText, formData.gender === g && styles.genderTextActive]}>
                        {g.charAt(0).toUpperCase() + g.slice(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Weight (kg)</Text>
                <TextInput
                  style={styles.input}
                  value={formData.weight}
                  onChangeText={(v) => updateForm('weight', v)}
                  placeholder="70"
                  keyboardType="numeric"
                  placeholderTextColor="#aaa"
                />
              </View>
              <View style={{ width: 16 }} />
              <View style={[styles.inputGroup, { flex: 1 }]}>
                <Text style={styles.label}>Height (cm)</Text>
                <TextInput
                  style={styles.input}
                  value={formData.height}
                  onChangeText={(v) => updateForm('height', v)}
                  placeholder="170"
                  keyboardType="numeric"
                  placeholderTextColor="#aaa"
                />
              </View>
            </View>
          </View>
        );

      case 1:
        return (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>What are your health goals?</Text>
            <Text style={styles.stepSubtitle}>Select all that apply</Text>
            
            <View style={styles.chipsContainer}>
              {HEALTH_GOALS.map(goal => (
                <TouchableOpacity
                  key={goal}
                  style={[styles.chip, formData.healthGoals.includes(goal) && styles.chipActive]}
                  onPress={() => toggleArrayItem('healthGoals', goal)}
                >
                  <Text style={[styles.chipText, formData.healthGoals.includes(goal) && styles.chipTextActive]}>
                    {goal}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Any medications?</Text>
            <Text style={styles.stepSubtitle}>We check for nutrient interactions (optional)</Text>
            
            <View style={styles.chipsContainer}>
              {COMMON_MEDICATIONS.map(med => (
                <TouchableOpacity
                  key={med.id}
                  style={[styles.chip, formData.medications.some(m => m.id === med.id) && styles.chipActive]}
                  onPress={() => toggleMedication(med)}
                >
                  <Text style={[styles.chipText, formData.medications.some(m => m.id === med.id) && styles.chipTextActive]}>
                    {med.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {formData.medications.length > 0 && (
              <View style={styles.warningCard}>
                <Text style={styles.warningTitle}>⚠️ We'll adjust your meal suggestions</Text>
                <Text style={styles.warningText}>
                  {formData.medications.map(m => m.interactions[0]).join('. ')}
                </Text>
              </View>
            )}
          </View>
        );

      case 3:
        return (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Your cooking style</Text>
            <Text style={styles.stepSubtitle}>Help us suggest appropriate recipes</Text>
            
            <Text style={styles.label}>Cooking skill level</Text>
            <View style={styles.optionsContainer}>
              {COOKING_SKILLS.map(skill => (
                <TouchableOpacity
                  key={skill.label}
                  style={[styles.optionCard, formData.cookingSkill === skill.label.toLowerCase() && styles.optionCardActive]}
                  onPress={() => updateForm('cookingSkill', skill.label.toLowerCase())}
                >
                  <Text style={[styles.optionTitle, formData.cookingSkill === skill.label.toLowerCase() && styles.optionTitleActive]}>
                    {skill.label}
                  </Text>
                  <Text style={styles.optionDesc}>{skill.description}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Time available for cooking</Text>
            <View style={styles.chipsContainer}>
              {COOKING_TIMES.map(time => (
                <TouchableOpacity
                  key={time.value}
                  style={[styles.chip, formData.cookingTime === time.value && styles.chipActive]}
                  onPress={() => updateForm('cookingTime', time.value)}
                >
                  <Text style={[styles.chipText, formData.cookingTime === time.value && styles.chipTextActive]}>
                    {time.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      case 4:
        return (
          <View style={styles.step}>
            <Text style={styles.stepTitle}>Budget & Diet</Text>
            <Text style={styles.stepSubtitle}>Final touches</Text>
            
            <Text style={styles.label}>Weekly grocery budget</Text>
            <View style={styles.budgetContainer}>
              {BUDGET_RANGES.map(budget => (
                <TouchableOpacity
                  key={budget.value}
                  style={[styles.budgetButton, formData.budgetPerWeek === budget.value && styles.budgetActive]}
                  onPress={() => updateForm('budgetPerWeek', budget.value)}
                >
                  <Text style={[styles.budgetText, formData.budgetPerWeek === budget.value && styles.budgetTextActive]}>
                    {budget.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Dietary restrictions</Text>
            <View style={styles.chipsContainer}>
              {DIETARY_RESTRICTIONS.map(rest => (
                <TouchableOpacity
                  key={rest}
                  style={[styles.chip, formData.dietaryRestrictions.includes(rest) && styles.chipActive]}
                  onPress={() => toggleArrayItem('dietaryRestrictions', rest)}
                >
                  <Text style={[styles.chipText, formData.dietaryRestrictions.includes(rest) && styles.chipTextActive]}>
                    {rest}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.progress}>
        {STEPS.map((_, i) => (
          <View key={i} style={[styles.progressDot, i <= step && styles.progressDotActive]} />
        ))}
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderStep()}
      </ScrollView>

      <View style={styles.footer}>
        {step > 0 && (
          <Button title="Back" variant="outline" onPress={() => setStep(s => s - 1)} style={{ marginRight: 12 }} />
        )}
        {step < STEPS.length - 1 ? (
          <Button 
            title="Next" 
            onPress={() => setStep(s => s + 1)} 
            disabled={!canProceed()}
            style={{ flex: 1 }}
          />
        ) : (
          <Button 
            title="Complete Setup" 
            onPress={handleComplete}
            style={{ flex: 1 }}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAF8',
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingTop: 60,
    paddingBottom: 20,
    gap: 8,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
  },
  progressDotActive: {
    backgroundColor: '#6B8E6B',
    width: 24,
  },
  scrollView: {
    flex: 1,
  },
  step: {
    padding: 24,
  },
  stepTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#2D2D2D',
    marginBottom: 8,
  },
  stepSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  row: {
    flexDirection: 'row',
  },
  genderRow: {
    flexDirection: 'row',
    gap: 8,
  },
  genderButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  genderActive: {
    backgroundColor: '#6B8E6B',
    borderColor: '#6B8E6B',
  },
  genderText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  genderTextActive: {
    color: '#fff',
  },
  chipsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  chipActive: {
    backgroundColor: '#6B8E6B',
    borderColor: '#6B8E6B',
  },
  chipText: {
    fontSize: 14,
    color: '#666',
  },
  chipTextActive: {
    color: '#fff',
    fontWeight: '500',
  },
  optionsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  optionCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  optionCardActive: {
    borderColor: '#6B8E6B',
    backgroundColor: '#f5f9f5',
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 4,
  },
  optionTitleActive: {
    color: '#6B8E6B',
  },
  optionDesc: {
    fontSize: 14,
    color: '#888',
  },
  budgetContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 24,
  },
  budgetButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  budgetActive: {
    backgroundColor: '#E8A87C',
    borderColor: '#E8A87C',
  },
  budgetText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  budgetTextActive: {
    color: '#fff',
  },
  warningCard: {
    backgroundColor: '#fff3cd',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  warningTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#856404',
    marginBottom: 8,
  },
  warningText: {
    fontSize: 14,
    color: '#856404',
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    padding: 24,
    paddingBottom: 40,
  },
});
