import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  homeContainer: {
    alignItems: "center",
    padding: 20,
    backgroundColor: "#fff",
  },

  logo: {
    width: 220,
    height: 80,
    resizeMode: "contain",
    marginBottom: 40,
  },

  img: {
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
    width: "100%",
    height: 45,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 5,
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
    paddingHorizontal: 20,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },

  botao: {
    width: "100%",
    marginTop: 20,
    alignSelf: "stretch",
  },

  contBaixo: {
    width: "100%",
    marginTop: 10,
  },

  baixo: {
    alignItems: "flex-end",
  },

  direita: {
    color: "purple",
    fontSize: 12,
    marginBottom: 5,
  },

  voltar: {
    alignSelf: "flex-start",
    marginBottom: 20,
    color: "#333",
  },

  profileArea: {
    alignItems: "center",
    marginBottom: 30,
  },

  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 50,
    marginBottom: 10,
  },

  profileName: {
    fontSize: 20,
    fontWeight: "bold",
  },

  card: {
    width: 350,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },

  cardImage: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    resizeMode: "cover",
    marginBottom: 15,
  },

  cardDescribe: {
    marginTop: 10,
    color: "#555",
    textAlign: "center",
  },

  likeButton: {
    marginTop: 20,
    backgroundColor: "#f2f2f2",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  likeText: {
    fontSize: 16,
    fontWeight: "bold",
  },

});

export default styles;