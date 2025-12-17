import BottomSheetModal from "@/components/BottomSheetModal";
import Button from "@/components/Button";
import FloatingInputLabel from "@/components/FloatingInputLabel";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import React, { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const PaymentCard = () => {
  const [isChecked, setIsChecked] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [cardName, setCardName] = useState<string>("");
  const [cardNumber, setCardNumber] = useState<string>("");
  const [expDate, setExpDate] = useState<string>("");
  const [cvv, setCvv] = useState<string>("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header isRightIcon={false} title="Payment methods" />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={styles.title}>Your payment cards</Text>

        <View style={styles.imageWrapper}>
          <Image
            resizeMode="cover"
            style={styles.paymentCardImage}
            source={require("../../assets/images/paymentCard.png")}
          />
        </View>

        <TouchableOpacity
          onPress={() => setIsChecked(!isChecked)}
          activeOpacity={0.6}
          style={styles.selectedView}
        >
          {isChecked ? (
            <View style={styles.selectedBox}>
              <Image
                resizeMode="contain"
                style={styles.arrowIcon}
                source={require("../../assets/images/checkIcon.png")}
              />
            </View>
          ) : (
            <View style={styles.unSelectedBox} />
          )}
          <Text style={styles.defaultText}>Use as default payment method</Text>
        </TouchableOpacity>
      </ScrollView>
      <TouchableOpacity
        style={styles.addView}
        onPress={() => setIsVisible(true)}
        activeOpacity={0.6}
      >
        <View>
          <Text style={styles.addText}>+</Text>
        </View>
      </TouchableOpacity>
      <BottomSheetModal onClose={() => setIsVisible(false)} visible={isVisible}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
        >
          <View style={styles.bottomSheetWrapper}>
            <Text style={styles.bottomSheetTitle}>Add new card</Text>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label={"Name on card"}
                value={cardName}
                onChangeText={setCardName}
              />
            </View>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label={"Card number"}
                value={cardNumber}
                onChangeText={setCardNumber}
              />
            </View>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label={"Expire Date"}
                value={expDate}
                onChangeText={setExpDate}
              />
            </View>
            <View style={styles.floatingInputLabelView}>
              <FloatingInputLabel
                label={"CVV"}
                value={cvv}
                onChangeText={setCvv}
              />
            </View>
            <TouchableOpacity
              onPress={() => setIsChecked(!isChecked)}
              activeOpacity={0.6}
              style={styles.selectedView}
            >
              {isChecked ? (
                <View style={styles.selectedBox}>
                  <Image
                    resizeMode="contain"
                    style={styles.arrowIcon}
                    source={require("../../assets/images/checkIcon.png")}
                  />
                </View>
              ) : (
                <View style={styles.unSelectedBox} />
              )}
              <Text style={styles.defaultText}>
                Set as default payment method
              </Text>
            </TouchableOpacity>
            <Button
              buttonContainer={styles.discardButtonContainer}
              isFilled={true}
              title="ADD CARD"
              onPress={() => {
                setIsVisible(false);
              }}
            />
          </View>
        </ScrollView>
      </BottomSheetModal>
    </SafeAreaView>
  );
};

export default PaymentCard;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120,
    paddingHorizontal: 16,
  },
  bottomSheetWrapper: {
    paddingHorizontal: 16,
    // paddingBottom: 16,
  },
  bottomSheetTitle: {
    fontSize: 16,
    alignSelf: "center",
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
    paddingVertical: 10,
  },
  title: {
    fontSize: 16,
    fontFamily: "MetropolisSemiBold",
    color: Colors.light.black,
    paddingVertical: 10,
  },
  defaultText: {
    fontSize: 16,
    marginLeft: 6,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    paddingVertical: 10,
  },
  imageWrapper: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    overflow: "hidden",
    marginVertical: 12,
  },
  paymentCardImage: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },
  arrowIcon: {
    height: 16,
    width: 16,
    tintColor: Colors.light.white,
  },
  selectedView: {
    flexDirection: "row",
    // justifyContent: "center",
    alignItems: "center",
  },
  selectedBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    backgroundColor: Colors.light.black,
    justifyContent: "center",
    alignItems: "center",
  },
  unSelectedBox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.light.icon,
  },
  addView: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.light.black,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    zIndex: 1,
    bottom: 60,
    right: 30,
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  addText: {
    color: Colors.light.white,
    fontSize: 28,
    fontFamily: "MetropolisBold",
    textAlign: "center",
  },
  floatingInputLabelView: {
    width: "100%",
    marginVertical: 8,
  },
  discardButtonContainer: {
    marginVertical: 16,
  },
});
