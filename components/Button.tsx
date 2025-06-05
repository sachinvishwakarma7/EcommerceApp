import { Colors } from "@/constants/Colors";
import React from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

interface ButtonProps {
  title?: string;
  isFilled?: boolean;
  onPress: () => void;
  buttonContainer?: StyleProp<ViewStyle>;
  buttonText?: StyleProp<TextStyle>;
}

const Button: React.FC<ButtonProps> = ({
  title = "",
  isFilled = true,
  onPress,
  buttonContainer,
  buttonText,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={onPress}
      style={[
        isFilled ? styles.componentFilled : styles.component,
        buttonContainer,
      ]}
    >
      <Text
        style={[
          isFilled ? styles.titleTextFilled : styles.titleText,
          buttonText,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  componentFilled: {
    width: "100%",
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    backgroundColor: Colors.light.primary,
    marginVertical: 5,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  component: {
    width: "100%",
    padding: 15,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: Colors.light.white,
    marginVertical: 5,
  },
  titleTextFilled: {
    color: Colors.light.white,
    fontSize: 14,
    fontFamily: "MetropolisRegular",
  },
  titleText: {
    color: Colors.light.white,
    fontFamily: "MetropolisRegular",
    fontSize: 14,
  },
});
