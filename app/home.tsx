import { StatusBar } from 'expo-status-bar';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: "#fff", padding: 20 }}>

      {/* FOTO + NOME */}
      <View style={{ alignItems: "center", marginBottom: 20 }}>
        <Image
          source={require('../assets/usuario.png')}
          style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            marginBottom: 10
          }}
        />

        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
          Usuário Teste
        </Text>
      </View>

      {/* CARD */}
      <View style={{
        backgroundColor: "#f5f5f5",
        borderRadius: 10,
        padding: 15,
        marginBottom: 20,
        elevation: 2
      }}>

        {/* NOME */}
        <View>
          <Text style={{ fontSize: 12, color: "#777" }}>Nome</Text>
          <Text style={{ fontSize: 16 }}>Usuário Teste</Text>
        </View>

        <View style={{ height: 1, backgroundColor: "#ddd", marginVertical: 10 }} />

        {/* CPF */}
        <View>
          <Text style={{ fontSize: 12, color: "#777" }}>CPF</Text>
          <Text style={{ fontSize: 16 }}>000.000.000-00</Text>
        </View>

        <View style={{ height: 1, backgroundColor: "#ddd", marginVertical: 10 }} />

        {/* EMAIL */}
        <View>
          <Text style={{ fontSize: 12, color: "#777" }}>Email</Text>
          <Text style={{ fontSize: 16 }}>usuario@email.com</Text>
        </View>

        <View style={{ height: 1, backgroundColor: "#ddd", marginVertical: 10 }} />

        {/* SENHA */}
        <View>
          <Text style={{ fontSize: 12, color: "#777" }}>Senha</Text>
          <Text style={{ fontSize: 16 }}>********</Text>
        </View>

      </View>

      {/* BOTÃO SAIR */}
      <TouchableOpacity
        onPress={() => router.replace("/login")}
        style={{
          backgroundColor: "#3f51b5",
          padding: 15,
          borderRadius: 10,
          alignItems: "center"
        }}
      >
        <Text style={{ color: "#fff", fontWeight: "bold" }}>
          SAIR
        </Text>
      </TouchableOpacity>

      <StatusBar style="dark" />
    </View>
  );
}