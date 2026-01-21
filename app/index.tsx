import { router } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/bmi");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/bmi_logo.png")}
        style={styles.logo}
      />
      <Text style={[styles.title, { fontWeight: "bold", fontSize: 50 }]}>
        BMI Calculator
      </Text>
      <Text style={[styles.title, { fontSize: 35 }]}></Text>
      <ActivityIndicator
        size="large"
        color="#ffffff"
        style={{ marginTop: 70 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ff0000",
  },
  logo: {
    width: 200,
    height: 200,
  },
  title: {
    color: "#ffffff",
    marginTop: 10,
    marginBottom: 10,
    fontFamily:
      "Kanit_700Bold                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           ",
  },
});
