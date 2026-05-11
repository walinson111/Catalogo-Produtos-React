import { StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "#ffb8df",

    padding: 20,

    paddingTop: 60,
  },

  input: {
    backgroundColor: "#fff",

    borderRadius: 12,

    paddingHorizontal: 15,

    paddingVertical: 12,

    marginBottom: 15,

    fontSize: 16,
  },

  favoriteText: {
    fontSize: 18,

    fontWeight: "bold",

    marginBottom: 15,
  },

  favoriteButton: {
    backgroundColor: "#ff4757",

    padding: 14,

    borderRadius: 12,

    alignItems: "center",

    marginBottom: 15,
  },

  favoriteButtonText: {
    color: "#fff",

    fontWeight: "bold",

    fontSize: 16,
  },
});