 import { Stack } from "expo-router";
//stack coloca uma página em cima da outra

export default function RootLayout() {
 return <Stack screenOptions={{headerShown: false}} />;
}
