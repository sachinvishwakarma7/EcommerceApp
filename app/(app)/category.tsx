import BottomSheetModal from "@/components/BottomSheetModal";
import Header from "@/components/Header";
import ProductList from "@/components/ProductList";
import { Colors } from "@/constants/Colors";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SortByDataType = {
  id: string;
  title: string;
  selected: boolean;
};

type CategoryDataType = {
  id: string;
  title: string;
  image: string;
};

const CategoryData = [
  {
    id: "1",
    title: "T-shirts",
    image: "",
  },
  {
    id: "2",
    title: "Crop tops",
    image: "",
  },
  {
    id: "3",
    title: "Sleeveless",
    image: "",
  },
  {
    id: "4",
    title: "Blouses",
    image: "",
  },
  {
    id: "5",
    title: "Shirts",
    image: "",
  },
];

const SortByData = [
  {
    id: "1",
    title: "Popular",
    selected: true,
  },
  {
    id: "2",
    title: "Newest",
    selected: false,
  },
  {
    id: "3",
    title: "Customer review",
    selected: false,
  },
  {
    id: "4",
    title: "Price: lowest to high",
    selected: false,
  },
  {
    id: "5",
    title: "Price: highest to low",
    selected: false,
  },
];

const Category = () => {
  const [isGrid, setIsGrid] = useState<boolean>(true);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [sortOptions, setSortOptions] = useState<SortByDataType[]>(SortByData);

  const toggleView = () => setIsGrid((prev) => !prev);

  const handleSortSelect = (selectedItem: SortByDataType) => {
    const updated = sortOptions.map((item) => ({
      ...item,
      selected: item.id === selectedItem.id,
    }));
    setSortOptions(updated);
    setIsVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header isRightIcon={true} title={"Women’s tops"} />
      <View>
        <Text style={styles.title}>{"Women’s tops"}</Text>
      </View>
      <View style={styles.container}>
        <FlatList
          data={CategoryData}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.contentContainer}
          renderItem={({ item }) => (
            <TouchableOpacity activeOpacity={0.6} style={styles.item}>
              <Text style={styles.title}>{item.title}</Text>
            </TouchableOpacity>
          )}
        />
      </View>
      <View style={styles.filterContainer}>
        <TouchableOpacity
          onPress={() => router.push("/(app)/filters")}
          activeOpacity={0.6}
          style={styles.filterView}
        >
          <Image
            resizeMode="contain"
            style={styles.icon}
            source={require("../../assets/images/baselineFilterList.png")}
          />
          <Text style={styles.filtersTitle}>{"Filters"}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setIsVisible(true)}
          activeOpacity={0.6}
          style={styles.filterView}
        >
          <Image
            resizeMode="contain"
            style={styles.icon}
            source={require("../../assets/images/baselineSwapVert.png")}
          />
          <Text style={styles.filtersTitle}>{"Price: lowest to high"}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={toggleView}
          style={styles.filterView}
        >
          <Image
            resizeMode="contain"
            style={styles.icon}
            source={
              isGrid
                ? require("../../assets/images/viewList.png")
                : require("../../assets/images/viewModule.png")
            }
          />
        </TouchableOpacity>
      </View>
      <View style={{ flex: 1 }}>
        <ProductList isGrid={isGrid} setIsGrid={setIsGrid} />
      </View>
      <BottomSheetModal onClose={() => setIsVisible(false)} visible={isVisible}>
        <>
          <Text style={styles.bottomSheetTitle}>Sort by</Text>
          {SortByData.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleSortSelect(item)}
              style={[styles.option, item.selected && styles.selectedOption]}
            >
              <Text
                style={[
                  styles.optionText,
                  item.selected && styles.selectedText,
                ]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>
          ))}
        </>
      </BottomSheetModal>
    </SafeAreaView>
  );
};

export default Category;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  headerComponent: {
    backgroundColor: Colors.light.white,
  },
  container: {
    paddingVertical: 12,
    backgroundColor: Colors.light.white,
  },
  contentContainer: {
    paddingHorizontal: 12,
  },
  item: {
    backgroundColor: Colors.light.black,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.white,
  },
  filterContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: Colors.light.white,
  },
  filterView: {
    flexDirection: "row",
    alignItems: "center",
    padding: 8,
  },
  icon: {
    height: 20,
    width: 20,
  },
  filtersTitle: {
    color: Colors.light.black,
    fontSize: 12,
    fontFamily: "MetropolisRegular",
  },
  option: {
    padding: 16,
  },
  optionText: {
    fontSize: 16,
    color: Colors.light.black,
  },
  selectedOption: {
    backgroundColor: Colors.light.primary,
  },
  selectedText: {
    fontFamily: "MetropolisRegular",
    color: Colors.light.white,
  },
  bottomSheetTitle: {
    fontSize: 18,
    color: Colors.light.black,
    alignSelf: "center",
    fontFamily: "MetropolisBold",
    marginBottom: 40,
  },
});
