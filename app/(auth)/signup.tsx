import Button from "@/components/Button";
import FloatingInputLabel from "@/components/FloatingInputLabel";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { Formik } from "formik";
import {
  Alert,
  LogBox,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from "yup";

LogBox.ignoreAllLogs(); // 🔥 Disable all warnings

export default function SignupScreen() {
  const db = useSQLiteContext();

  const signupSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string()
      .email("Enter valid email")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required"),
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header />
      <View style={styles.component}>
        <View style={styles.titleView}>
          <Text style={styles.titleText}>Sign up</Text>
        </View>
        <Formik
          initialValues={{ name: "", email: "", password: "" }}
          validationSchema={signupSchema}
          onSubmit={async (values) => {
            try {
              await db.runAsync(
                "INSERT INTO users (uesrName, email, password) VALUES (?, ?, ?)",
                [values.name, values.email, values.password]
              );
              Alert.alert("Success", "Account created successfully!");
              router.push("/(auth)/login");
            } catch (error) {
              console.error("Signup error:", error);
              Alert.alert("Error", "Failed to create account.");
            }
          }}
        >
          {({ handleChange, handleSubmit, values, errors, touched }) => (
            <View style={styles.inputWrapper}>
              {/* NAME */}
              <View style={styles.floatingInputLabelView}>
                <FloatingInputLabel
                  label="Name"
                  value={values.name}
                  onChangeText={handleChange("name")}
                />
                {touched.name && errors.name && (
                  <Text style={{ color: "red" }}>{errors.name}</Text>
                )}
              </View>

              {/* EMAIL */}
              <View style={styles.floatingInputLabelView}>
                <FloatingInputLabel
                  label="Email"
                  value={values.email}
                  onChangeText={handleChange("email")}
                />
                {touched.email && errors.email && (
                  <Text style={{ color: "red" }}>{errors.email}</Text>
                )}
              </View>

              {/* PASSWORD */}
              <View style={styles.floatingInputLabelView}>
                <FloatingInputLabel
                  label="Password"
                  value={values.password}
                  onChangeText={handleChange("password")}
                />
                {touched.password && errors.password && (
                  <Text style={{ color: "red" }}>{errors.password}</Text>
                )}
              </View>

              <TouchableOpacity
                onPress={() => router.push("/(auth)/login")}
                style={styles.alreadyAccountView}
              >
                <Text style={styles.alreadyAccountText}>
                  Already have an account?
                </Text>
              </TouchableOpacity>

              <Button title="SIGN UP" onPress={handleSubmit} />
            </View>
          )}
        </Formik>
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
