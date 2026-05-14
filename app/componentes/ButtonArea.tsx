import { View } from "react-native";
import { Link } from "expo-router";

import styles from "../css/style";

import Button from "./Button";

type ButtonAreaProps = {
  text: string;
  href?: string;
};

export default function ButtonArea({
  text,
  href = ""
}: ButtonAreaProps){

  return(
    <View style={{ width: "100%" }}>

      <Link
        href={href}
        style={styles.botao}
      >
        <Button>
          {text}
        </Button>
      </Link>

    </View>
  )
}