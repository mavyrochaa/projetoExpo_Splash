import { StatusBar } from "expo-status-bar";
import { View, Text } from "react-native";

import styles from "./css/style";

import HeaderImage from "./componentes/HeaderImage";
import FormField from "./componentes/FormField";
import BottomLinks from "./componentes/BottomLinks";
import ButtonArea from "./componentes/ButtonArea";

export default function Login(){

  return(
    <View style={styles.container}>

      <HeaderImage />

      <Text style={styles.label}>
        LOGIN:
      </Text>

      <FormField
        placeholder="Insira seu CPF"
      />

      <Text style={styles.label}>
        SENHA:
      </Text>

      <FormField
        placeholder="Insira sua senha"
        secureTextEntry
      />

      <BottomLinks
        links={[
          {
            text: "cadastrar",
            href: "/cadastro"
          },
          {
            text: "esqueci a senha",
            href: "/esqueci-senha"
          }
        ]}
      />

      <ButtonArea
        text="ENTRAR"
        href="/home"
      />

      <StatusBar style="auto" />

    </View>
  )
}