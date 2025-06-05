import { Colors } from "@/constants/Colors";
import React, { useEffect, useState } from "react";
import { Platform, StyleSheet } from "react-native";
import { FloatingLabelInput } from "react-native-floating-label-input";

export default function FloatingInputLabel({
  label = "",
  value,
  onChangeText,
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShow(!show);
    }, 5000);
    return () => clearTimeout(timeout);
  }, [show]);

  return (
    <FloatingLabelInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      containerStyles={{
        paddingVertical: Platform.OS === "ios" ? 20 : 12,
        paddingHorizontal: 10,
        backgroundColor: Colors.light.white,
        borderRadius: 8,
        shadowColor: Colors.light.primary,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5,
      }}
      customLabelStyles={{
        colorFocused: Colors.light.icon,
        fontSizeFocused: 11,
      }}
      labelStyles={{
        backgroundColor: Colors.light.white,
        paddingHorizontal: 5,
      }}
      inputStyles={{
        color: Colors.light.black,
        fontFamily: "MetropolisRegular",
        fontSize: 14,
        paddingHorizontal: 10,
      }}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
