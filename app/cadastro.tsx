import { StatusBar } from 'expo-status-bar';
import { View, Text, TextInput, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import styles from './css/style';

export default function Cadastro() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      {/* BOTÃO VOLTAR */}
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={{ marginBottom: 20 }}>← Voltar</Text>
      </TouchableOpacity>

      {/* LOGO */}
      <Image
        source={require('../assets/sesisenai.png')}
        style={styles.logo}
      />

      {/* CAMPOS */}
      <Text style={styles.label}>NOME:</Text>
      <TextInput
        placeholder="Digite seu nome"
        style={styles.input}
      />

      <Text style={styles.label}>CPF:</Text>
      <TextInput
        placeholder="Digite seu CPF"
        style={styles.input}
        keyboardType="numeric"
      />

      <Text style={styles.label}>EMAIL:</Text>
      <TextInput
        placeholder="Digite seu email"
        style={styles.input}
        keyboardType="email-address"
      />

      <Text style={styles.label}>SENHA:</Text>
      <TextInput
        placeholder="Crie uma senha"
        secureTextEntry
        style={styles.input}
      />

      <Text style={styles.label}>CONFIRMAR SENHA:</Text>
      <TextInput
        placeholder="Confirme sua senha"
        secureTextEntry
        style={styles.input}
      />

      {/* BOTÃO */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>CADASTRAR</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}