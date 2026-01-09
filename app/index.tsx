import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { styles } from "./styles";

const menu = [
  { itemName: "Cheese Burger", price: 16 },
  { itemName: "Hot Dog", price: 12 },
  { itemName: "Chili", price: 8 },
  { itemName: "Pizza (slice)", price: 6 },
  { itemName: "Pizza (whole)", price: 30 },
]

export default function Index() {
  const insets = useSafeAreaInsets();
  const menuItems = menu.map((obj) => <View key={obj.itemName} style={{flexDirection: "row", justifyContent: "space-between"}}><Text style={styles.paragraph}>{obj.itemName}</Text><Text style={styles.paragraph}>${obj.price}</Text></View>)
  return (
    <View>
      <View style={[styles.container, {paddingTop: insets.top}]}>
        <Text style={styles.title}>Welcome to Foodville!</Text>
      </View>
      <View
        style={{
          justifyContent: "center",
          padding: 20,
          paddingBottom: 20 + insets.bottom,
        }}
      >
        {menuItems}
      </View>
    </View>
  );
}
