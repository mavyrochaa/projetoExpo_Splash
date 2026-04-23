import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30, // IMPORTANTE
  },

  logo: {
    width: 220,
    height: 80,
    resizeMode: "contain",
    marginBottom: 40,
  },

  label: {
    alignSelf: "flex-start",
    fontSize: 13,
    color: "#555",
    marginBottom: 5,
  },

  input: {
    width: "100%", // 🔥 tira o 350
    height: 45,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 3,
    paddingHorizontal: 10,
    marginBottom: 15,
  },

  linksContainer: {
    width: "100%",
    alignItems: "flex-end",
    marginBottom: 30,
  },

  link: {
    color: "purple",
    fontSize: 12,
    marginBottom: 5,
  },

  button: {
    width: "100%",
    height: 50,
    backgroundColor: "#3f51b5",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default styles;