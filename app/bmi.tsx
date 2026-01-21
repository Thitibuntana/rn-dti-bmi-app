import React, { useState } from "react";
import {
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function Index() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(0.0);
  const [bmiText, setBmiText] = useState("การแปรผล");

  const handleCalc = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (w <= 0 || h <= 0) {
      setBmi(0.0);
      setBmiText("ข้อมูลไม่ถูกต้อง");
      return;
    }
    if (w && h) {
      const bmiValue = w / (h / 100) ** 2;
      setBmi(bmiValue);
      if (bmiValue < 18.5) {
        setBmiText("ต่ำกว่าเกณฑ์");
      } else if (bmiValue < 25) {
        setBmiText("ปกติ");
      } else if (bmiValue < 30) {
        setBmiText("เกินเกณฑ์");
      } else {
        setBmiText("อ้วน");
      }
    }
  };

  const handleReset = () => {
    setWeight("");
    setHeight("");
    setBmi(0.0);
    setBmiText("การแปรผล");
  };

  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss}>
      <View style={styles.container}>
        <Image
          source={require("../assets/images/bmi_logo.png")}
          style={styles.logo}
        />
        <Text style={[styles.title, { fontWeight: "bold", fontSize: 50 }]}>
          BMI Calculator
        </Text>
        <View style={styles.cardInput}>
          <Text style={styles.labelInput}>WEIGHT INPUT</Text>
          <TextInput
            value={weight}
            onChangeText={setWeight}
            style={styles.textInput}
            placeholder="Enter your weight"
            keyboardType="numeric"
          />
          <Text style={styles.labelInput}>HEIGHT INPUT</Text>
          <TextInput
            value={height}
            onChangeText={setHeight}
            style={styles.textInput}
            placeholder="Enter your height"
            keyboardType="numeric"
          />
          <View style={{ flexDirection: "row", gap: 20, marginTop: 30 }}>
            <TouchableOpacity
              onPress={handleReset}
              style={[styles.button, { flex: 1, backgroundColor: "#ff0000" }]}
            >
              RESET
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleCalc}
              style={[styles.button, { flex: 1, backgroundColor: "#10c000" }]}
            >
              CALCULATE
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.cardResult}>
          <Text style={styles.text}>Your BMI is:</Text>
          <Text style={styles.text}>{bmi.toFixed(2)}</Text>
          <Text style={styles.text}>{bmiText}</Text>
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ff0000",
  },
  button: {
    padding: 15,
    alignItems: "center",
    borderRadius: 8,
  },
  cardResult: {
    width: "80%",
    marginTop: 25,
    padding: 20,
    backgroundColor: "#ffa9a9",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  cardInput: {
    backgroundColor: "#f3f3f3",
    width: "80%",
    padding: 20,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  labelInput: {
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "black",
  },
  textInput: {
    borderWidth: 1,
    padding: 10,
    fontFamily: "Kanit_400Regular",
    fontSize: 16,
    color: "black",
  },
  logo: {
    width: 120,
    height: 120,
    marginTop: 40,
  },
  title: {
    color: "#ffffff",
    marginTop: 10,
    marginBottom: 10,
    fontFamily: "Kanit_700Bold",
  },
  text: {
    color: "#ffffff",
    fontFamily: "Kanit_400Regular",
  },
});
