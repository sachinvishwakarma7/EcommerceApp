import { Colors } from "@/constants/Colors";
import React from "react";
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

interface ButtonProps {
  title?: string;
  isFilled?: boolean;
  onPress: () => void;
  buttonContainer?: StyleProp<ViewStyle>;
}

const Button: React.FC<ButtonProps> = ({
  title = "",
  isFilled = true,
  onPress,
  buttonContainer,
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
      <Text style={isFilled ? styles.titleTextFilled : styles.titleText}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default Button;

const styles = StyleSheet.create({
  componentFilled: {
    width: "100%",
    padding: 18,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    backgroundColor: Colors.light.primary,
    marginVertical: 5,
  },
  component: {
    width: "100%",
    padding: 18,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: Colors.light.white,
    marginVertical: 5,
  },
  titleTextFilled: {
    color: Colors.light.white,
    fontSize: 18,
    fontFamily: "MetropolisRegular",
  },
  titleText: {
    color: Colors.light.white,
    fontFamily: "MetropolisRegular",
    fontSize: 18,
  },
});
