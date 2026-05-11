import { Product } from "../types/Product";

type Action =
  | {
      type: "TOGGLE_FAVORITE";
      payload: Product;
    };

export function favoritesReducer(
  state: Product[],
  action: Action
): Product[] {
  switch (action.type) {
    case "TOGGLE_FAVORITE":
      const exists = state.find(
        (item) => item.id === action.payload.id
      );

      if (exists) {
        return state.filter(
          (item) => item.id !== action.payload.id
        );
      }

      return [...state, action.payload];

    default:
      return state;
  }
}