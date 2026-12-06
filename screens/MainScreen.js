import { useState } from 'react';
import { ScrollView, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { calculatePay, parseNumber } from '../utils/payCalculator';

export default function MainScreen() {
  // --- State: user input (stored as strings, because TextInput works with text) ---
  const [hours, setHours] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  // --- State: calculated results and error message ---
  const [result, setResult] = useState(null); // null = nothing calculated yet
  const [error, setError] = useState('');

  const handleCalculate = () => {
    const h = parseNumber(hours);
    const r = parseNumber(hourlyRate);
    const t = parseNumber(taxRate);

    // Validation: stop here instead of crashing or showing NaN
    if (isNaN(h) || isNaN(r) || isNaN(t)) {
      setError('Please fill in all fields with valid numbers.');
      setResult(null);
      return;
    }
    if (h < 0 || r < 0) {
      setError('Hours and hourly rate cannot be negative.');
      setResult(null);
      return;
    }
    if (t < 0 || t > 100) {
      setError('Tax rate must be between 0 and 100 (%).');
      setResult(null);
      return;
    }

    // Valid input: clear the error and store results (user types 13, we pass 0.13)
    setError('');
    setResult(calculatePay(h, r, t / 100));
  };

  const handleClear = () => {
    setHours('');
    setHourlyRate('');
    setTaxRate('');
    setResult(null);
    setError('');
  };

  // Formats a number as money, e.g. 950 -> "$950.00"
  const money = (value) => `$${value.toFixed(2)}`;

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.heading}>Enter your details</Text>

      <Text style={styles.label}>Hours worked</Text>
      <TextInput
        style={styles.input}
        value={hours}
        onChangeText={setHours}
        keyboardType="decimal-pad"
        placeholder="e.g. 45"
      />

      <Text style={styles.label}>Hourly rate ($)</Text>
      <TextInput
        style={styles.input}
        value={hourlyRate}
        onChangeText={setHourlyRate}
        keyboardType="decimal-pad"
        placeholder="e.g. 20"
      />

      <Text style={styles.label}>Tax rate (%)</Text>
      <TextInput
        style={styles.input}
        value={taxRate}
        onChangeText={setTaxRate}
        keyboardType="decimal-pad"
        placeholder="e.g. 13"
      />

      {error !== '' && <Text style={styles.error}>{error}</Text>}

      <View style={styles.buttonRow}>
        <Pressable style={[styles.button, styles.calcButton]} onPress={handleCalculate}>
          <Text style={styles.buttonText}>Calculate</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.clearButton]} onPress={handleClear}>
          <Text style={styles.buttonText}>Clear</Text>
        </Pressable>
      </View>

      {/* Only show results once a valid calculation exists */}
      {result && (
        <View style={styles.resultCard}>
          <ResultRow label="Pay" value={money(result.pay)} />
          <ResultRow label="Overtime Pay" value={money(result.overtimePay)} />
          <ResultRow label="Total Pay" value={money(result.totalPay)} bold />
          <ResultRow label="Tax" value={money(result.tax)} />
        </View>
      )}
    </ScrollView>
  );
}

// Small reusable component for one line of output
function ResultRow({ label, value, bold }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.rowLabel, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.rowValue, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f4f6f8', flexGrow: 1 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: '#222' },
  label: { fontSize: 15, marginTop: 12, marginBottom: 4, color: '#444' },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#ccc',
    borderRadius: 8, padding: 12, fontSize: 16,
  },
  error: { color: '#c62828', marginTop: 12, fontSize: 14 },
  buttonRow: { flexDirection: 'row', marginTop: 20, gap: 12 },
  button: { flex: 1, padding: 14, borderRadius: 8, alignItems: 'center' },
  calcButton: { backgroundColor: '#2563eb' },
  clearButton: { backgroundColor: '#6b7280' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  resultCard: { backgroundColor: '#fff', borderRadius: 12, padding: 16, marginTop: 24, elevation: 3 },
  row: {
    flexDirection: 'row', justifyContent: 'space-between',
    paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee',
  },
  rowLabel: { fontSize: 16, color: '#444' },
  rowValue: { fontSize: 16, color: '#222' },
  bold: { fontWeight: 'bold', color: '#111' },
});