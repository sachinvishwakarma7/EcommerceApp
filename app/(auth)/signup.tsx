import Button from "@/components/Button";
import FloatingInputLabel from "@/components/FloatingInputLabel";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignupScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.component}>
        <Header />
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
            <Image
              resizeMode="contain"
              style={styles.icon}
              source={require("../../assets/images/roundArrowRight.png")}
            />
          </TouchableOpacity>
          <Button title="SIGN UP" onPress={() => {}} />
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
  },
  content: {
    marginTop: 6,
    marginLeft: 24,
  },
  titleView: {
    paddingVertical: 30,
  },
  titleText: {
    fontSize: 34,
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
  },
  socialWrapper: {
    flex: 1,
    justifyContent: "flex-end",
    marginBottom: "20%",
  },
});
