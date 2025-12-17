import Button from "@/components/Button";
import FloatingInputLabel from "@/components/FloatingInputLabel";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { Formik } from "formik";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Yup from "yup";

export default function LoginScreen() {
  const db = useSQLiteContext();

  const loginSchema = Yup.object().shape({
    email: Yup.string()
      .email("Enter valid email")
      .required("Email is required"),
    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),
  });

  const loginHandler = async (email: string, password: string) => {
    try {
      const result = await db.getAllAsync(
        "SELECT * FROM users WHERE email = ? AND password = ?",
        email.trim(),
        password.trim()
      );

      if (result.length > 0) {
        const user = result[0];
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

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={loginSchema}
          onSubmit={(values) => loginHandler(values.email, values.password)}
        >
          {({ handleChange, handleSubmit, values, errors, touched }) => (
            <View style={styles.inputWrapper}>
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
                activeOpacity={0.6}
                onPress={() => router.push("/(auth)/forgotPassword")}
                style={styles.alreadyAccountView}
              >
                <Text style={styles.alreadyAccountText}>
                  Forgot your password?
                </Text>
              </TouchableOpacity>

              <Button title="LOGIN" onPress={handleSubmit} />
            </View>
          )}
        </Formik>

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
