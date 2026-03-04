import { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
export default function App() {
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState('Toque para começar!');
  useEffect(() => {
    if (count === 5) setMsg('Você bebeu água!!');
    if (count === 10) setMsg('Sedento 🔥🔥');
    if (count === 50) setMsg('Melancia (95% água)!!!!');
    if (count == 100) setMsg('A esse ponto ou você é um peixe, ou morreu afogado (meus peixames)')
  }, [count]);
  return (
    <View style={styles.container}>
      <Text style={styles.msg}>{msg}</Text>
      <Text style={styles.counter}>{count}</Text>
      <TouchableOpacity style={styles.btn} onPress={() => setCount(count + 1)}>
        <Text style={styles.btnText}>+</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn2} onPress={() => setCount(0)}>
        <Text style={styles.btnText}>Resetar</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#0f0f0f' },
  msg:       { color: '#aaa', fontSize: 16, marginBottom: 12 },
  counter:   { color: '#fff', fontSize: 72, fontWeight: 'bold' },
  btn:       { marginTop: 24, backgroundColor: '#6cff', paddingHorizontal: 40, paddingVertical: 16, borderRadius: 50 },
  btnText:   { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  btn2:      { marginTop: 24, backgroundColor: '#6aff', paddingHorizontal: 40, paddingVertical: 16, borderRadius: 50 }
});