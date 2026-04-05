import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={sheet.view}>
      <Text>This is index</Text>
    </View>
  );
}

const sheet = StyleSheet.create({
  view: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  naviBtb: {
    width: 100,
    height: 30,
    backgroundColor: "black",
    borderRadius: 10,
    textAlign: "center",
    color: "white",
  },
});
