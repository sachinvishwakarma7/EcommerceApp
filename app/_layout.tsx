import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import { SplashScreen } from "expo-router";
import React, { useEffect } from "react";
// import { SQLiteProvider } from "./context/SQLiteProvider";
import { SQLiteProvider } from "expo-sqlite";
// import { db } from "./db/database";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
    MetropolisRegular: require("../assets/fonts/Metropolis-Regular.otf"),
    MetropolisSemiBold: require("../assets/fonts/Metropolis-SemiBold.otf"),
    MetropolisBold: require("../assets/fonts/Metropolis-Bold.otf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) return null;

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <SQLiteProvider
        databaseName="Database.db"
        onInit={async (db) => {
          await db.execAsync(`
          PRAGMA journal_mode=WAL;
          CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            uesrName TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL
          );
          `);
        }}
        options={{ useNewConnection: false }}
      >
        <Stack screenOptions={{ headerShown: false }} />
        <StatusBar animated style="dark" backgroundColor={Colors.light.white} />
      </SQLiteProvider>
    </ThemeProvider>
  );
}
