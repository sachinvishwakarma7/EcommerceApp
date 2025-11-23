import BottomSheetModal from "@/components/BottomSheetModal";
import Button from "@/components/Button";
import FloatingInputLabel from "@/components/FloatingInputLabel";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import { requestPermission } from "@/utils/PermissionsHelper";
import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { useFocusEffect } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Settings = () => {
  const [fullName, setFullName] = useState<string>("");
  const [dateOfBirth, setDateOfBirth] = useState<string>("");
  const [oldPassword, setOldPassword] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [repeatPassword, setRepeatPassword] = useState<string>("");
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [permission, setPermission] = useState(false);

  const [expoPushToken, setExpoPushToken] = useState("");
  const [channels, setChannels] = useState<Notifications.NotificationChannel[]>(
    []
  );
  console.log("channels", channels);

  const [notification, setNotification] = useState<
    Notifications.Notification | undefined
  >(undefined);
  const notificationListener = useRef<Notifications.EventSubscription>();
  const responseListener = useRef<Notifications.EventSubscription>();

  const toggleSwitch = () => setIsEnabled((previousState) => !previousState);

  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldPlaySound: false,
      shouldSetBadge: false,
      shouldShowBanner: true,
      shouldShowList: true,
    }),
  });

  useEffect(() => {
    registerForPushNotificationsAsync().then(
      (token) => token && setExpoPushToken(token)
    );

    if (Platform.OS === "android") {
      Notifications.getNotificationChannelsAsync().then((value) =>
        setChannels(value ?? [])
      );
    }
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        setNotification(notification);
      });

    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log(response);
      });

    return () => {
      if (notificationListener.current) {
        notificationListener.current.remove();
      }
      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, []);

  async function registerForPushNotificationsAsync() {
    let token;

    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync("myNotificationChannel", {
        name: "A channel is needed for the permissions prompt to appear",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
      });
    }

    if (Device.isDevice) {
      const { status: existingStatus } =
        await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        alert("Failed to get push token for push notification!");
        return;
      }
      // Learn more about projectId:
      // https://docs.expo.dev/push-notifications/push-notifications-setup/#configure-projectid
      // EAS projectId is used here.
      try {
        const projectId =
          Constants?.expoConfig?.extra?.eas?.projectId ??
          Constants?.easConfig?.projectId;
        if (!projectId) {
          throw new Error("Project ID not found");
        }
        token = (
          await Notifications.getExpoPushTokenAsync({
            projectId,
          })
        ).data;
        console.log(token);
      } catch (e) {
        token = `${e}`;
      }
    } else {
      alert("Must use physical device for Push Notifications");
    }

    return token;
  }

  async function schedulePushNotification() {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "You've got mail! 📬",
        body: "Here is the notification body",
        data: { data: "goes here", test: { test1: "more data" } },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 2,
      },
    });
  }

  useFocusEffect(
    useCallback(() => {
      const getPermission = async () => {
        try {
          const granted = await requestPermission("notifications");
          setPermission(granted);
          await schedulePushNotification();
          console.log("granted", granted);
        } catch (err) {
          console.log("err", err);
        }
      };
      getPermission();
    }, [permission])
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header
        component={styles.component}
        isBackIcon={true}
        isRightIcon={true}
      />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.titleView}>
          <Text style={styles.title}>Settings</Text>
        </View>
        <View>
          <Text style={styles.informationText}>Personal Information</Text>
          <View style={styles.inputView}>
            <FloatingInputLabel
              label={"Full name"}
              value={fullName}
              onChangeText={setFullName}
            />
          </View>
          <View style={styles.inputView}>
            <FloatingInputLabel
              label={"Date of Birth"}
              value={dateOfBirth}
              onChangeText={setDateOfBirth}
            />
          </View>
          <View style={styles.passwordView}>
            <Text style={styles.passwordText}>Password</Text>
            <TouchableOpacity
              onPress={() => setIsVisible(true)}
              activeOpacity={0.6}
            >
              <Text style={styles.changeText}>Change</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.inputView}>
            <FloatingInputLabel
              label={"Password"}
              value={password}
              onChangeText={setPassword}
            />
          </View>
          <Text style={styles.notificationsText}>Notifications</Text>
          <View style={styles.notificationView}>
            <View style={styles.switchView}>
              <Text style={styles.regularText}>Sales</Text>
              <Switch onValueChange={toggleSwitch} value={isEnabled} />
            </View>
            <TouchableOpacity activeOpacity={0.6}>
              <Text style={styles.regularText}>New arrivals</Text>
            </TouchableOpacity>
            <TouchableOpacity activeOpacity={0.6}>
              <Text style={styles.regularText}>Delivery status changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      <BottomSheetModal onClose={() => setIsVisible(false)} visible={isVisible}>
        <View>
          <Text style={styles.bottomSheetTitle}>Password Change</Text>
          <View style={styles.inputView}>
            <FloatingInputLabel
              label={"Old Password"}
              value={oldPassword}
              onChangeText={setOldPassword}
            />
          </View>
          <TouchableOpacity
            activeOpacity={0.6}
            style={styles.forgotPasswordView}
          >
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
          <View style={styles.inputView}>
            <FloatingInputLabel
              label={"New Password"}
              value={newPassword}
              onChangeText={setNewPassword}
            />
          </View>
          <View style={styles.inputView}>
            <FloatingInputLabel
              label={"Repeat New Password"}
              value={repeatPassword}
              onChangeText={setRepeatPassword}
            />
          </View>
          <View style={styles.buttonView}>
            <Button isFilled={true} title="SAVE PASSWORD" onPress={() => {}} />
          </View>
        </View>
      </BottomSheetModal>
    </SafeAreaView>
  );
};

export default Settings;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  titleView: {
    paddingTop: 10,
    paddingBottom: 20,
  },
  title: {
    color: Colors.light.black,
    fontSize: 34,
    fontFamily: "MetropolisBold",
    paddingHorizontal: 16,
  },
  informationText: {
    color: Colors.light.black,
    fontSize: 16,
    fontFamily: "MetropolisBold",
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  notificationsText: {
    color: Colors.light.black,
    fontSize: 16,
    fontFamily: "MetropolisBold",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  buttonView: {
    margin: 16,
  },
  component: {
    padding: 20,
  },
  inputView: {
    width: "100%",
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  forgotPasswordView: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  forgotPasswordText: {
    color: Colors.light.black,
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    padding: 16,
  },
  passwordView: {
    padding: 16,
    // paddingHorizontal:
    flexDirection: "row",
    justifyContent: "space-between",
  },
  notificationView: {
    padding: 16,
    justifyContent: "space-between",
  },
  regularText: {
    color: Colors.light.black,
    fontSize: 16,
    fontFamily: "MetropolisRegular",
    paddingVertical: 10,
  },
  changeText: {
    color: Colors.light.icon,
    fontSize: 14,
    fontFamily: "MetropolisRegular",
  },
  passwordText: {
    color: Colors.light.black,
    fontSize: 16,
    fontFamily: "MetropolisBold",
  },
  switchView: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 120,
  },
  bottomSheetTitle: {
    fontSize: 18,
    color: Colors.light.black,
    alignSelf: "center",
    fontFamily: "MetropolisBold",
    marginTop: 10,
    marginBottom: 20,
  },
});
