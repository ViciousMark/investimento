import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';

export default function InvestimentoScreen() {
  const [mensal, setMensal] = useState('');
  const [meses, setMeses] = useState('');
  const [juros, setJuros] = useState('');
  const [modalVisible, setModalVisible] = useState(false);

  const [montanteSimples, setMontanteSimples] = useState(0);
  const [montanteComposto, setMontanteComposto] = useState(0);

  const calcularInvestimento = () => {
    const mensalFloat = parseFloat(mensal);
    const mesesInt = parseInt(meses);
    const jurosFloat = parseFloat(juros) / 100;

    if (isNaN(mensalFloat) || isNaN(mesesInt) || isNaN(jurosFloat)) {
      alert('Preencha todos os campos corretamente.');
      return;
    }

    const montanteS = mensalFloat * mesesInt;

    let montanteR = 0;
    for (let j = 1; j <= mesesInt; j++) {
      montanteR = montanteR + montanteR * jurosFloat + mensalFloat;
    }

    setMontanteSimples(montanteS);
    setMontanteComposto(montanteR);
    setModalVisible(true);
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <ScrollView contentContainerStyle={styles.inner}>
        <Text style={styles.title}>Simulador de Investimento</Text>

        <TextInput
          style={styles.input}
          placeholder="Valor mensal investido (R$)"
          keyboardType="numeric"
          value={mensal}
          onChangeText={setMensal}
        />
        <TextInput
          style={styles.input}
          placeholder="Número de meses"
          keyboardType="numeric"
          value={meses}
          onChangeText={setMeses}
        />
        <TextInput
          style={styles.input}
          placeholder="Taxa de juros mensal (%)"
          keyboardType="numeric"
          value={juros}
          onChangeText={setJuros}
        />

        <TouchableOpacity style={styles.button} onPress={calcularInvestimento}>
          <Text style={styles.buttonText}>Calcular Investimento</Text>
        </TouchableOpacity>

        {/* MODAL DE RESULTADO */}
        <Modal
          visible={modalVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>Resultado do Investimento</Text>

              <View style={styles.resultRow}>
                <Text style={styles.label}>Montante sem juros:</Text>
                <Text style={styles.value}>R$ {montanteSimples.toFixed(2)}</Text>
              </View>

              <View style={styles.resultRow}>
                <Text style={styles.label}>Montante com juros:</Text>
                <Text style={styles.value}>R$ {montanteComposto.toFixed(2)}</Text>
              </View>

              <Pressable style={styles.closeButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.closeButtonText}>Fechar</Text>
              </Pressable>
            </View>
          </View>
        </Modal>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#edf2f4',
  },
  inner: {
    padding: 20,
    justifyContent: 'center',
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    color: '#2b2d42',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#fff',
    padding: 12,
    marginVertical: 8,
    borderRadius: 8,
    borderColor: '#8d99ae',
    borderWidth: 1,
  },
  button: {
    backgroundColor: '#2b6ef2', // esse aqui amigo
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#edf2f4',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    width: '85%',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0b2f75ff',
    textAlign: 'center',
    marginBottom: 16,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  label: {
    fontSize: 16,
    color: '#15336eff',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0c3588ff',
  },
  closeButton: {
    backgroundColor: '#2b6ef2',
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});