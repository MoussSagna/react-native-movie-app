import { Text, View } from "react-native";
import {Link} from "expo-router";

export default function Index() {
  return (
    <View className=" flex-1 items-center h-full">
      <Text className="text-5xl text-secondary">test </Text>
        <Link href="/onboarding">On Boarding</Link>
        <Link href="/movie/avengers">Movie</Link>
    </View>
  );
}
