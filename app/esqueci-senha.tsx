import { StatusBar } from 'expo-status-bar';
import { View, Text, TextInput, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import styles from './css/style';

export default function EsqueciSenha() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      {/* VOLTAR */}
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{ marginBottom: 20 }}>← Voltar</Text>
      </TouchableOpacity>

      {/* LOGO */}
      <Image
        source={require('../assets/sesisenai.png')}
        style={styles.logo}
      />

      {/* TEXTO */}
      <Text style={[styles.label, { marginBottom: 10 }]}>
        Digite seu CPF para recuperar a senha:
      </Text>

      {/* INPUT */}
      <TextInput
        placeholder="Insira seu CPF"
        style={styles.input}
        keyboardType="numeric"
      />

      {/* BOTÃO */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>RECUPERAR SENHA</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}