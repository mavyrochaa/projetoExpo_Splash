import { StatusBar } from "expo-status-bar";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

import styles from "./css/style";

import HeaderImage from "./componentes/HeaderImage";
import FormField from "./componentes/FormField";
import ButtonArea from "./componentes/ButtonArea";

export default function Cadastro(){

  const router = useRouter();

  return(
    <View style={styles.container}>

      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.voltar}>
          ← Voltar
        </Text>
      </TouchableOpacity>

      <HeaderImage />

      <Text style={styles.label}>
        NOME:
      </Text>

      <FormField
        placeholder="Digite seu nome"
      />

      <Text style={styles.label}>
        CPF:
      </Text>

      <FormField
        placeholder="Digite seu CPF"
      />

      <Text style={styles.label}>
        EMAIL:
      </Text>

      <FormField
        placeholder="Digite seu email"
      />

      <Text style={styles.label}>
        SENHA:
      </Text>

      <FormField
        placeholder="Crie uma senha"
        secureTextEntry
      />

      <Text style={styles.label}>
        CONFIRMAR SENHA:
      </Text>

      <FormField
        placeholder="Confirme sua senha"
        secureTextEntry
      />

      <ButtonArea
        text="CADASTRAR"
      />

      <StatusBar style="auto" />

    </View>
  )
}