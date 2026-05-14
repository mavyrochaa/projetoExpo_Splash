import { ReactNode } from "react";
import { Text, View } from "react-native";
import styles from "../css/style";

type buttonProps = {
    children: ReactNode;
}

export default function Button(props: buttonProps){
    return(
        <View style={styles.button}>
            <Text style={styles.buttonText}>
                {props.children}
            </Text>
        </View>
    )
}