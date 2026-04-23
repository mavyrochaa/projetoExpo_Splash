import { StatusBar } from 'expo-status-bar';
import { Text, TextInput, Image, View, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import styles from './css/style';

export default function Login() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      
      <Image
        source={require('../assets/sesisenai.png')}
        style={styles.logo}
      />

      <Text style={styles.label}>LOGIN:</Text>
      <TextInput
        placeholder="Insira seu CPF"
        style={styles.input}
      />

      <Text style={styles.label}>SENHA:</Text>
      <TextInput
        placeholder="Insira sua senha"
        secureTextEntry
        style={styles.input}
      />

      <View style={styles.linksContainer}>
        
        <TouchableOpacity onPress={() => router.push("/cadastro")}>
          <Text style={styles.link}>cadastrar</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/esqueci-senha")}>
          <Text style={styles.link}>esqueci a senha</Text>
        </TouchableOpacity>
      </View>

      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push("/home")}
>
        <Text style={styles.buttonText}>ENTRAR</Text>
      </TouchableOpacity>

      <StatusBar style="auto" />
    </View>
  );
}