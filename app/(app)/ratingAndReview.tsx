import BottomSheetModal from "@/components/BottomSheetModal";
import Button from "@/components/Button";
import Header from "@/components/Header";
import { Colors } from "@/constants/Colors";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const reviews = [
  {
    id: "1",
    name: "Kim Shine",
    date: "August 13, 2019",
    rating: 4,
    review:
      "I loved this dress so much as soon as I tried it on I knew I had to buy it in another color. I am 5’3 about 155lbs and I carry all my weight in my upper body. When I put it on I felt like it thinned me out and I got so many compliments.",
    images: [],
  },
  {
    id: "2",
    name: "Matilda Brown",
    date: "August 14, 2019",
    rating: 4,
    review:
      "I loved this dress so much as soon as I tried it on I knew I had to buy it in another color. I am 5’3 about 155lbs and I carry all my weight in my upper body.",
    images: [],
  },
];

const RatingAndReview = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const RatingCard = ({ item }: { item: any }) => (
    <View style={styles.cardWrapper}>
      <View style={styles.avatarView}>
        <Image
          source={require("../../assets/images/avatar.png")}
          style={styles.avatar}
        />
      </View>
      <View style={styles.card}>
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.name}</Text>
            <View style={styles.starRow}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Image
                  key={index}
                  source={require("../../assets/images/Star.png")}
                  style={[
                    styles.star,
                    { opacity: index < item.rating ? 1 : 0.3 },
                  ]}
                />
              ))}
            </View>
          </View>
          <Text style={styles.date}>{item.date}</Text>
        </View>

        <Text style={styles.review}>{item.review}</Text>

        {item.images?.length > 0 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {item.images.map((img: any, index: number) => (
              <Image key={index} source={img} style={styles.reviewImage} />
            ))}
          </ScrollView>
        )}

        <View style={styles.footer}>
          <Text style={styles.helpful}>Helpful</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <Header title="Rating & Reviews" isRightIcon={false} />
      <View>
        <FlatList
          data={reviews}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <RatingCard item={item} />}
          ListHeaderComponent={
            <>
              <View style={styles.starContainer}>
                <View style={styles.averageBox}>
                  <Text style={styles.averageText}>4.3</Text>
                  <Text style={styles.ratingText}>23 ratings</Text>
                </View>

                <View style={styles.middleBox}>
                  {[5, 4, 3, 2, 1].map((stars, index) => (
                    <View key={stars} style={styles.ratingRow}>
                      <View style={styles.starView}>
                        {Array.from({ length: stars }).map((_, i) => (
                          <Image
                            key={i}
                            source={require("../../assets/images/Star.png")}
                            style={styles.star}
                            resizeMode="cover"
                          />
                        ))}
                      </View>
                      <View
                        style={[
                          styles.progressBar,
                          { width: `${25 - index * 5}%` },
                        ]}
                      />
                    </View>
                  ))}
                </View>

                <View style={styles.countBox}>
                  {[...Array(5)].map((_, index) => (
                    <Text key={index} style={styles.countText}>
                      10
                    </Text>
                  ))}
                </View>
              </View>
              <View style={styles.reviewsHeader}>
                <View>
                  <Text style={styles.reviewsText}>8 reviews</Text>
                </View>
                <View style={styles.withPhotoContainer}>
                  {true ? (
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
                  <Text style={styles.withPhotoText}>With photo</Text>
                </View>
              </View>
            </>
          }
          contentContainerStyle={styles.listContent}
        />
        <TouchableOpacity
          onPress={() => setIsVisible(true)}
          activeOpacity={0.6}
          style={styles.floatingButton}
        >
          <Image
            resizeMode="contain"
            style={styles.arrowIcon}
            source={require("../../assets/images/editIcon.png")}
          />
          <Text style={styles.buttonText}>Write a review</Text>
        </TouchableOpacity>
      </View>
      <BottomSheetModal onClose={() => setIsVisible(false)} visible={isVisible}>
        <>
          <Text style={styles.title}>What is you rate?</Text>

          <View style={styles.starsContainer}>
            {Array.from({ length: 5 }).map((_, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setRating(index + 1)}
              >
                <Image
                  source={
                    index < rating
                      ? require("../../assets/images/Star.png")
                      : require("../../assets/images/big.png")
                  }
                  style={styles.ratingStar}
                />
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.subtitle}>
            Please share your opinion about the product
          </Text>

          <TextInput
            style={styles.textInput}
            placeholder="Your review"
            multiline
            value={review}
            onChangeText={setReview}
          />

          <View style={styles.photoBox}>
            <TouchableOpacity
              activeOpacity={0.6}
              style={styles.cameraContainer}
            >
              <View style={styles.cameraIconView}>
                <Image
                  source={require("../../assets/images/CameraIcon.png")}
                  style={styles.cameraIcon}
                />
              </View>
              <Text style={styles.photoText}>Add your photos</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonView}>
            <Button
              buttonContainer={styles.applyButtonContainer}
              buttonText={styles.applyButtonText}
              isFilled={true}
              title="SEND REVIEW"
              onPress={() => {
                setIsVisible(false);
              }}
            />
          </View>
        </>
      </BottomSheetModal>
    </SafeAreaView>
  );
};

export default RatingAndReview;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  reviewsText: {
    fontSize: 18,
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
  },
  withPhotoContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  withPhotoText: {
    fontSize: 14,
    fontFamily: "MetropolisRegular",
    color: Colors.light.black,
    marginLeft: 20,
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
  arrowIcon: {
    height: 16,
    width: 16,
    tintColor: Colors.light.white,
  },
  reviewsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  starContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 12,
  },
  averageBox: {
    alignItems: "center",
    width: "20%",
  },
  averageText: {
    fontSize: 32,
    fontFamily: "MetropolisBold",
    color: Colors.light.black,
  },
  ratingText: {
    fontSize: 12,
    color: Colors.light.icon,
    marginTop: 4,
  },
  middleBox: {
    // flex: 1,
    justifyContent: "center",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
  },
  starView: {
    flexDirection: "row",
    justifyContent: "flex-end",
    width: 70,
  },
  progressBar: {
    height: 10,
    backgroundColor: Colors.light.primary,
    borderRadius: 5,
    marginLeft: 8,
  },
  countBox: {
    width: 40,
    alignItems: "center",
  },
  countText: {
    fontSize: 12,
    color: Colors.light.black,
    margin: 2,
  },
  star: {
    height: 12,
    width: 12,
    marginRight: 2,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  avatarView: {
    position: "absolute",
    left: 0,
    top: 0,
    zIndex: 2,
  },
  cardWrapper: {
    padding: 16,
  },
  card: {
    backgroundColor: Colors.light.white,
    borderRadius: 10,
    padding: 20,
    elevation: 4,
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  name: {
    fontFamily: "MetropolisBold",
    fontSize: 14,
    marginBottom: 2,
  },
  starRow: {
    flexDirection: "row",
  },
  date: {
    fontSize: 12,
    color: Colors.light.icon,
    marginLeft: 8,
  },
  review: {
    fontSize: 14,
    color: Colors.light.text,
    marginVertical: 10,
  },
  reviewImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 10,
  },
  footer: {
    marginTop: 10,
    alignItems: "flex-end",
  },
  helpful: {
    fontSize: 12,
    color: Colors.light.icon,
  },
  floatingButton: {
    position: "absolute",
    zIndex: 1,
    bottom: 60,
    right: 20,
    backgroundColor: Colors.light.primary,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    elevation: 5,
    flexDirection: "row",
  },
  buttonText: {
    color: Colors.light.white,
    fontSize: 14,
    fontFamily: "MetropolisBold",
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.light.background,
  },
  title: {
    fontSize: 18,
    fontFamily: "MetropolisBold",
    textAlign: "center",
    marginBottom: 12,
  },
  starsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 12,
    paddingBottom: 16,
  },
  ratingStar: {
    width: 32,
    height: 32,
    marginHorizontal: 4,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: "MetropolisSemiBold",
    width: "80%",
    alignSelf: "center",
    textAlign: "center",
    marginBottom: 12,
    color: Colors.light.black,
  },
  textInput: {
    height: 120,
    backgroundColor: Colors.light.white,
    marginHorizontal: 16,
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    textAlignVertical: "top",
    marginBottom: 20,
  },
  photoBox: {
    backgroundColor: Colors.light.white,
    borderRadius: 10,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    flexDirection: "row",
    marginBottom: 24,
  },
  cameraContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
  cameraIconView: {
    width: 50,
    height: 50,
    padding: 10,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.primary,
  },
  cameraIcon: {
    width: 20,
    height: 20,
  },
  photoText: {
    fontSize: 12,
    color: Colors.light.icon,
  },
  sendButton: {
    backgroundColor: Colors.light.primary,
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: "center",
  },
  sendText: {
    color: Colors.light.white,
    fontFamily: "MetropolisBold",
    fontSize: 16,
  },
  applyButtonText: {
    color: Colors.light.white,
    fontSize: 16,
  },
  applyButtonContainer: {
    width: "100%",
    alignSelf: "center",
  },
  buttonView: {
    paddingHorizontal: 20,
  },
});
