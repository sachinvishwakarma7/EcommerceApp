import { Stack } from "expo-router";

export default function AppLayout() {
  return (
    <Stack initialRouteName="category" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="category" />
      <Stack.Screen name="brand" />
      <Stack.Screen name="filters" />
      <Stack.Screen name="productCard" />
      <Stack.Screen name="ratingAndReview" />
      <Stack.Screen name="checkout" />
      <Stack.Screen name="orderDetails" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="shippingAddress" />
      <Stack.Screen name="success" />
      <Stack.Screen name="addingShippingAddress" />
      <Stack.Screen name="myOrders" />
      <Stack.Screen name="paymentCard" />
    </Stack>
  );
}
