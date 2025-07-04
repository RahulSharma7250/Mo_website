import type { Product } from "./store"

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Earbuds Pro",
    price: 129.99,
    category: "Audio",
    image: "/earbud.png?height=400&width=400",
    rating: 4.8,
    reviews: 120,
    description:
      "Experience crystal-clear audio with our premium Wireless Earbuds Pro. Featuring active noise cancellation, touch controls, and a comfortable fit for all-day wear.",
    features: [
      "Active Noise Cancellation",
      "Touch Controls",
      "30-Hour Battery Life",
      "Water and Sweat Resistant",
      "Wireless Charging Case",
      "Voice Assistant Compatible",
    ],
    specifications: {
      "Bluetooth Version": "5.2",
      "Battery Life": "8 hours (earbuds), 22 hours (with case)",
      Charging: "USB-C, Wireless Qi",
      "Water Resistance": "IPX4",
      Weight: "5.4g per earbud, 45g case",
      Dimensions: "21.8 x 18.5 x 22.5 mm (earbuds)",
    },
    colors: [
      { name: "Black", value: "#000000" },
      { name: "White", value: "#FFFFFF" },
      { name: "Navy Blue", value: "#000080" },
      { name: "Rose Gold", value: "#B76E79" },
    ],
    stock: 45,
  },
  {
    id: 2,
    name: "Smart Watch Ultra",
    price: 299.99,
    category: "Wearables",
    image: "/watch.png?height=400&width=400",
    rating: 4.9,
    reviews: 84,
    description:
      "The ultimate smartwatch for fitness enthusiasts and tech lovers. Track your health, stay connected, and express your style.",
    features: [
      "Health Monitoring",
      "GPS Tracking",
      "Water Resistant",
      "Long Battery Life",
      "Customizable Watch Faces",
      "Smart Notifications",
    ],
    specifications: {
      Display: "1.9 inch AMOLED",
      "Battery Life": "Up to 7 days",
      "Water Resistance": "50m",
      Connectivity: "Bluetooth 5.0, WiFi",
      Sensors: "Heart rate, SpO2, GPS",
      Compatibility: "iOS and Android",
    },
    colors: [
      { name: "Space Gray", value: "#4A4A4A" },
      { name: "Silver", value: "#C0C0C0" },
      { name: "Gold", value: "#FFD700" },
    ],
    stock: 28,
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    price: 79.99,
    category: "Audio",
    image: "/speaker.png?height=400&width=400",
    rating: 4.7,
    reviews: 56,
    description:
      "Portable speaker with rich, room-filling sound. Perfect for outdoor adventures or home entertainment.",
    features: ["360° Sound", "Waterproof Design", "12-Hour Battery", "Voice Assistant", "Party Mode", "Compact Design"],
    specifications: {
      "Power Output": "20W",
      "Battery Life": "12 hours",
      "Bluetooth Range": "30 feet",
      "Water Rating": "IPX7",
      Dimensions: "7.9 x 2.9 x 2.9 inches",
      Weight: "1.3 lbs",
    },
    colors: [
      { name: "Black", value: "#000000" },
      { name: "Blue", value: "#0066CC" },
      { name: "Red", value: "#CC0000" },
    ],
    stock: 36,
  },
  {
    id: 4,
    name: "Phone Stand Pro",
    price: 24.99,
    category: "Accessories",
    image: "/stand.png?height=400&width=400",
    rating: 4.5,
    reviews: 42,
    description:
      "Adjustable phone stand with premium aluminum construction. Perfect for video calls, streaming, and hands-free use.",
    features: [
      "Adjustable Angle",
      "Aluminum Construction",
      "Non-slip Base",
      "Foldable Design",
      "Universal Compatibility",
      "Cable Management",
    ],
    specifications: {
      Material: "Aluminum Alloy",
      Compatibility: "4-12 inch devices",
      "Angle Range": "0-85 degrees",
      Weight: "0.5 lbs",
      Dimensions: "4.3 x 3.1 x 0.6 inches (folded)",
      Color: "Space Gray",
    },
    colors: [
      { name: "Space Gray", value: "#4A4A4A" },
      { name: "Silver", value: "#C0C0C0" },
    ],
    stock: 52,
  },
  {
    id: 5,
    name: "Tablet Pro 12.9",
    price: 499.99,
    category: "Electronics",
    image: "/ipad.png?height=400&width=400",
    rating: 4.9,
    reviews: 76,
    description:
      "Professional-grade tablet with stunning display and powerful performance. Perfect for creative work and productivity.",
    features: [
      "12.9-inch Display",
      "All-day Battery",
      "Stylus Support",
      "Keyboard Compatible",
      "High-res Cameras",
      "Fast Performance",
    ],
    specifications: {
      Display: "12.9-inch Liquid Retina",
      Processor: "M2 Chip",
      Storage: "128GB",
      Battery: "Up to 10 hours",
      Cameras: "12MP Wide, 10MP Ultra Wide",
      Connectivity: "Wi-Fi 6E, Bluetooth 5.3",
    },
    colors: [
      { name: "Space Gray", value: "#4A4A4A" },
      { name: "Silver", value: "#C0C0C0" },
    ],
    stock: 17,
  },
  {
    id: 6,
    name: "Wireless Charger Pad",
    price: 39.99,
    category: "Accessories",
    image: "/wireless.png?height=400&width=400",
    rating: 4.6,
    reviews: 38,
    description: "Fast wireless charging pad with sleek design. Compatible with all Qi-enabled devices.",
    features: [
      "Fast Wireless Charging",
      "LED Indicator",
      "Case Friendly",
      "Temperature Control",
      "Foreign Object Detection",
      "Sleek Design",
    ],
    specifications: {
      Input: "9V/2A, 5V/3A",
      Output: "15W Max",
      Efficiency: ">75%",
      "Charging Distance": "≤8mm",
      Dimensions: "4.3 x 4.3 x 0.4 inches",
      Weight: "0.4 lbs",
    },
    colors: [
      { name: "Black", value: "#000000" },
      { name: "White", value: "#FFFFFF" },
    ],
    stock: 63,
  },
]

export const getProductById = (id: number): Product | undefined => {
  return products.find((product) => product.id === id)
}

export const getRelatedProducts = (productId: number, category: string, limit = 4): Product[] => {
  return products.filter((product) => product.id !== productId && product.category === category).slice(0, limit)
}
