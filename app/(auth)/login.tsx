import Button from "@/components/Button";
import FloatingInputLabel from "@/components/FloatingInputLabel";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  const db = useSQLiteContext();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginHandler = async (email: string, password: string) => {
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      Alert.alert("Validation Error", "Email and password are required.");
      return;
    }

    try {
      const result = await db.getAllAsync(
        "SELECT * FROM users WHERE email = ? AND password = ?",
        trimmedEmail,
        trimmedPassword
      );

      if (result.length > 0) {
        console.log("result", result);
        const user = result[0];
        Alert.alert("Login Success", `Welcome back, ${user.uesrName}!`);
        router.replace("/(tabs)/home");
      } else {
        Alert.alert("Login Failed", "Invalid email or password.");
      }
    } catch (error) {
      console.error("Login error:", error);
      Alert.alert("Error", "Something went wrong during login.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header />
      <View style={styles.component}>
        <View style={styles.titleView}>
          <Text style={styles.titleText}>Login</Text>
        </View>
        <View style={styles.inputWrapper}>
          <View style={styles.floatingInputLabelView}>
            <FloatingInputLabel
              label={"Email"}
              value={email}
              onChangeText={setEmail}
            />
          </View>
          <View style={styles.floatingInputLabelView}>
            <FloatingInputLabel
              label={"Password"}
              value={password}
              onChangeText={setPassword}
            />
          </View>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => router.push("/(auth)/forgotPassword")}
            style={styles.alreadyAccountView}
          >
            <Text style={styles.alreadyAccountText}>Forgot your password?</Text>
            {/* <Image
              resizeMode="contain"
              style={styles.icon}
              source={require("../../assets/images/roundArrowRight.png")}
            /> */}
          </TouchableOpacity>
          <Button title="LOGIN" onPress={() => loginHandler(email, password)} />
        </View>
        <View style={styles.socialWrapper}>
          <View style={styles.socialView}>
            <Text style={styles.socialText}>Or login with social account</Text>
          </View>
          <View style={styles.socialIconView}>
            <TouchableOpacity activeOpacity={0.6}>
              <Image
                resizeMode="contain"
                style={styles.icon}
                source={require("../../assets/images/Google.png")}
              />
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.6}>
              <Image
                resizeMode="contain"
                style={styles.icon}
                source={require("../../assets/images/Facebook.png")}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  component: {
    flex: 1,
    padding: 16,
  },
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
    paddingTop: 20,
  },
  content: {
    marginTop: 6,
    marginLeft: 24,
  },
  titleView: {
    paddingVertical: 20,
  },
  titleText: {
    fontSize: 34,
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
  },
  floatingInputLabelView: {
    width: "100%",
    marginVertical: 8,
  },
  icon: {
    height: 30,
    width: 30,
  },
  alreadyAccountView: {
    paddingVertical: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  alreadyAccountText: {
    fontSize: 14,
    color: Colors.light.black,
    fontFamily: "MetropolisRegular",
  },
  socialView: {
    width: "100%",
    padding: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  socialText: {
    fontSize: 14,
    color: Colors.light.black,
    fontFamily: "MetropolisRegular",
  },
  socialIconView: {
    width: "100%",
    padding: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 100,
  },
  inputWrapper: {
    flex: 1,
    marginTop: "20%",
  },
  socialWrapper: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: "20%",
  },
});
