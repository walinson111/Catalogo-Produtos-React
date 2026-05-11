import React from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { Product } from "../types/Product";

import { productCardStyles } from "../styles/ProductCardStyles";

interface Props {
  product: Product;
  isFavorite: boolean;
  onFavorite: () => void;
}

export default function ProductCard({
  product,
  isFavorite,
  onFavorite,
}: Props) {
  return (
    <View style={productCardStyles.card}>
      <Image
        source={product.image}
        style={productCardStyles.image}
      />

      <Text style={productCardStyles.name}>
        {product.name}
      </Text>

      <Text style={productCardStyles.price}>
        R$ {product.price.toFixed(2)}
      </Text>

      <TouchableOpacity
        style={productCardStyles.favoriteButton}
        onPress={onFavorite}
      >
        <Ionicons
          name={
            isFavorite
              ? "heart"
              : "heart-outline"
          }
          size={28}
          color="red"
        />
      </TouchableOpacity>
    </View>
  );
}