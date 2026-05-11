import React, {
  useState,
  useReducer,
  useEffect,
} from "react";

import {
  View,
  Text,
  TextInput,
  FlatList,
} from "react-native";

import Header from "../components/Header";

import ProductCard from "../components/ProductCard";

import { products } from "../data/products";

import { Product } from "../types/Product";

import { favoritesReducer } from "../reducers/favoritesReducer";

import { homeStyles } from "../styles/HomeStyles";

import { TouchableOpacity } from "react-native";

import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const [filter, setFilter] =
    useState<string>("");

  const [favorites, dispatch] = useReducer(
    favoritesReducer,
    []
  );

  useEffect(() => {
    console.log("Filtro atualizado:", filter);
  }, [filter]);

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(filter.toLowerCase())
  );

  const navigation = useNavigation<any>();

  function isFavorite(product: Product) {
    return favorites.some(
      (item) => item.id === product.id
    );
  }

  return (
    <View style={homeStyles.container}>
      <Header />

      <TextInput
        style={homeStyles.input}
        placeholder="Buscar produto..."
        value={filter}
        onChangeText={setFilter}
      />

    <TouchableOpacity
      style={homeStyles.favoriteButton}
      onPress={() =>
        navigation.navigate("Favorites", {
          favorites,
          dispatch,
        })
      }
    >
  <Text style={homeStyles.favoriteButtonText}>
    Ver Favoritos ({favorites.length})
  </Text>
</TouchableOpacity>

      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            isFavorite={isFavorite(item)}
            onFavorite={() =>
              dispatch({
                type: "TOGGLE_FAVORITE",
                payload: item,
              })
            }
          />
        )}
      />
    </View>
  );
}