import { Colors } from "@/constants/Colors";
import React, { useEffect, useState } from "react";
import { StyleSheet } from "react-native";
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
    // <View style={{ flex: 1 }}>
    <FloatingLabelInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      containerStyles={{
        paddingVertical: 20,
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
        colorFocused: Colors.light.black,
        fontSizeFocused: 12,
      }}
      labelStyles={{
        backgroundColor: Colors.light.white,
        paddingHorizontal: 5,
      }}
      inputStyles={{
        color: Colors.light.black,
        fontSize: 14,
        paddingHorizontal: 10,
      }}
    />
    // </View>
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
