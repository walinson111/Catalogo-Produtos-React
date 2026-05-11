import { Product } from "../types/Product";

export const products: Product[] = [
  {
    id: "1",
    name: "Headphone Gamer",
    price: 299.99,
    image: require("../../assets/headphone.jpg"),
  },

  {
    id: "2",
    name: "Mouse RGB",
    price: 149.99,
    image: require("../../assets/mouse.png"),
  },

  {
    id: "3",
    name: "Teclado Mecânico",
    price: 399.99,
    image: require("../../assets/keyboard.png"),
  },

  {
    id: "4",
    name: "Monitor 24 Polegadas",
    price: 899.99,
    image: require("../../assets/monitor.jpg"),
  },
];