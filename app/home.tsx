import { StatusBar } from "expo-status-bar";

import {
  View,
  Text,
  Image,
  ScrollView
} from "react-native";

import styles from "./css/style";

import CourseCard from "./componentes/CourseCard";
import ButtonArea from "./componentes/ButtonArea";

export default function Home(){

  return(
    <ScrollView
      contentContainerStyle={styles.homeContainer}
    >

      <View style={styles.profileArea}>

        <Image
          source={require("../assets/usuario.png")}
          style={styles.profileImage}
        />

        <Text style={styles.profileName}>
          Usuário Teste
        </Text>

      </View>

      <CourseCard
        title="Desenvolvimento de Sistemas"
        describe="Curso técnico focado em programação e desenvolvimento web."
        likes={12}
        image={require("../assets/cursoreactnative.png")}
      />

      <CourseCard
        title="Internet das Coisas"
        describe="Aprenda automação, sensores e dispositivos inteligentes."
        likes={8}
        image={require("../assets/iot.png")}
      />

      <CourseCard
      title="Power BI"
      describe="Criação de dashboards e análise de dados."
      likes={15}
      image={require("../assets/powerbi.png")}
      />

      <ButtonArea
        text="SAIR"
        href="/login"
      />

      <StatusBar style="dark" />

    </ScrollView>
  )
}