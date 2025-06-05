import Button from "@/components/Button";
import FloatingInputLabel from "@/components/FloatingInputLabel";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AddingShippingAddress = () => {
  const [fullName, setFullName] = useState<string>("");
  const [address, setAddress] = useState<string>("");
  const [city, setCity] = useState<string>("");
  const [stateProvinceRegion, setStateProvinceRegion] = useState<string>("");
  const [zipCode, setZipCode] = useState<string>("");
  const [country, setCountry] = useState<string>("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header isRightIcon={false} title="Adding Shipping Address" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.container}>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label="Full name"
                value={fullName}
                onChangeText={setFullName}
              />
            </View>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label="Address"
                value={address}
                onChangeText={setAddress}
              />
            </View>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label="City"
                value={city}
                onChangeText={setCity}
              />
            </View>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label="State/Province/Region"
                value={stateProvinceRegion}
                onChangeText={setStateProvinceRegion}
              />
            </View>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label="Zip Code (Postal Code)"
                value={zipCode}
                onChangeText={setZipCode}
              />
            </View>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label="Country"
                value={country}
                onChangeText={setCountry}
              />
            </View>
          </View>
          <View style={styles.buttonView}>
            <Button
              isFilled
              title="SAVE ADDRESS"
              onPress={() => router.push("/(app)/success")}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddingShippingAddress;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120,
  },
  floatingInputLabelView: {
    width: "100%",
    marginVertical: 8,
  },
  container: {
    padding: 16,
  },
  buttonView: {
    paddingHorizontal: 16,
  },
});
