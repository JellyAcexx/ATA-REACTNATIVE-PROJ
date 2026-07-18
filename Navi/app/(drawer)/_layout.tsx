import { Drawer } from "expo-router/drawer";

export default function DrawerLayout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="(tabs)"
        options={{ drawerLabel: " 🏠Home",
            title: "🏠 Home",
        headerStyle:{backgroundColor:"#FFE9EF"},
        drawerStyle:{backgroundColor:"#FFE9EF"}
    }}
      />

      <Drawer.Screen
        name="about"
        options={{ 
            drawerLabel: "❓About",
            title: "About",
            headerStyle:{backgroundColor:"#FFE9EF"},
            drawerStyle:{backgroundColor:"#FFE9EF"}
        }}
      />

      <Drawer.Screen
        name="contact"
        options={{ 
            drawerLabel: "📞Contact",
            title: "Contact",
            headerStyle:{backgroundColor:"#FFE9EF"},
            drawerStyle:{backgroundColor:"#FFE9EF"}
        }}
      />
    </Drawer>
  );
}