import Button from "@/components/Button";
import FloatingInputLabel from "@/components/FloatingInputLabel";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.component}>
        <Header />
        <View style={styles.titleView}>
          <Text style={styles.titleText}>Forgot password</Text>
        </View>

        <View style={styles.inputWrapper}>
          <View style={styles.alreadyAccountView}>
            <Text style={styles.alreadyAccountText}>
              Please, enter your email address. You will receive a link to
              create a new password via email.
            </Text>
          </View>
          <View style={styles.floatingInputLabelView}>
            <FloatingInputLabel
              label={"Email"}
              value={email}
              onChangeText={setEmail}
            />
          </View>
          <View style={styles.buttonView}>
            <Button
              title="SEND"
              onPress={() => router.push("/(auth)/visualSearch")}
            />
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
    fontFamily: "MetropolisSemiBold",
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
    fontFamily: "MetropolisSemiBold",
  },
  inputWrapper: {
    flex: 1,
    marginTop: "20%",
  },
  buttonView: {
    marginVertical: "10%",
  },
});
