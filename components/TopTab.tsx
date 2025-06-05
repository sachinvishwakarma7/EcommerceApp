import { Colors } from "@/constants/Colors";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Women from "./Women";

const tabs = [
  { label: "Women", component: <Women /> },
  { label: "Men", component: <Women /> },
  { label: "Kids", component: <Women /> },
];

const TopTab = () => {
  const [activeTab, setActiveTab] = useState("Women");

  const renderContent = () => {
    const foundTab = tabs.find((tab) => tab.label === activeTab);
    return foundTab?.component ?? null;
  };

  return (
    <View style={styles.safeArea}>
      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            activeOpacity={0.6}
            key={tab.label}
            onPress={() => setActiveTab(tab.label)}
            style={styles.tabButton}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.label && styles.activeTabText,
              ]}
            >
              {tab.label}
            </Text>
            {activeTab === tab.label && <View style={styles.activeIndicator} />}
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.contentContainer}>{renderContent()}</View>
    </View>
  );
};

export default TopTab;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.white,
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: Colors.light.white,
  },
  tabButton: {
    alignItems: "center",
    paddingVertical: 14,
    flex: 1,
  },
  tabText: {
    color: Colors.light.icon,
    fontSize: 16,
    fontFamily: "MetropolisRegular",
  },
  activeTabText: {
    color: Colors.light.primary,
    fontFamily: "MetropolisBold",
  },
  activeIndicator: {
    marginTop: 8,
    height: 3,
    width: "100%",
    backgroundColor: Colors.light.primary,
    borderRadius: 2,
  },
  contentContainer: {
    flex: 1,
  },
});
