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

export default function SignupScreen() {
  const db = useSQLiteContext();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const signupHandler = async (
    name: string,
    email: string,
    password: string
  ) => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPassword) {
      Alert.alert("Validation Error", "All fields are required.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      Alert.alert("Validation Error", "Please enter a valid email address.");
      return;
    }

    try {
      await db.runAsync(
        "INSERT INTO users (uesrName, email, password) VALUES (?, ?, ?)",
        [trimmedName, trimmedEmail, trimmedPassword]
      );
      Alert.alert("Success", "Account created successfully!");
      router.push("/(auth)/login");
    } catch (error) {
      console.error("Signup error:", error);
      Alert.alert("Error", "Failed to create account.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header />
      <View style={styles.component}>
        <View style={styles.titleView}>
          <Text style={styles.titleText}>Sign up</Text>
        </View>
        <View style={styles.inputWrapper}>
          <View style={styles.floatingInputLabelView}>
            <FloatingInputLabel
              label={"Name"}
              value={name}
              onChangeText={setName}
            />
          </View>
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
            onPress={() => router.push("/(auth)/login")}
            style={styles.alreadyAccountView}
          >
            <Text style={styles.alreadyAccountText}>
              Already have an account?
            </Text>
            {/* <Image
              resizeMode="contain"
              style={styles.icon}
              source={require("../../assets/images/roundArrowRight.png")}
            /> */}
          </TouchableOpacity>
          <Button
            title="SIGN UP"
            onPress={() => signupHandler(name, email, password)}
          />
        </View>
        <View style={styles.socialWrapper}>
          <View style={styles.socialView}>
            <Text style={styles.socialText}>
              Or sign up with social account
            </Text>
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
    justifyContent: "center",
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
    marginTop: "10%",
  },
  socialWrapper: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: "16%",
  },
});
