import React from "react";

import {
  View,
  Text,
  FlatList,
} from "react-native";

import ProductCard from "../components/ProductCard";

import { homeStyles } from "../styles/HomeStyles";

export default function FavoritesScreen({
  route,
}: any) {
  const { favorites, dispatch } = route.params;

  return (
    <View style={homeStyles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text>
            Nenhum favorito encontrado.
          </Text>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            isFavorite={true}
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