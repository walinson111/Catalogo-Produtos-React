import { StyleSheet } from "react-native";

export const productCardStyles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",

    borderRadius: 16,

    padding: 16,

    marginBottom: 16,

    alignItems: "center",

    elevation: 4,
  },

  image: {
    width: 140,

    height: 140,

    resizeMode: "contain",

    marginBottom: 12,
  },

  name: {
    fontSize: 18,

    fontWeight: "bold",

    marginBottom: 6,

    textAlign: "center",
  },

  price: {
    fontSize: 20,

    color: "#28a745",

    fontWeight: "bold",

    marginBottom: 10,
  },

  favoriteButton: {
    marginTop: 5,
  },
});