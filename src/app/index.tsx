import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";

export default function Index() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [, refresh] = useState(0);

  const pressCount = useRef(0);

  const registerPress = () => {
    pressCount.current += 1;
    refresh((prev) => prev + 1);
  };

  const increase = () => {
    if (count < 10) {
      registerPress();
      setCount((prev) => Math.min(prev + step, 10));
    }
  };

  const decrease = () => {
    if (count > 0) {
      registerPress();
      setCount((prev) => Math.max(prev - step, 0));
    }
  };

  const reset = () => {
    registerPress();
    setCount(0);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Counter App</Text>
      <Text style={styles.subtitle}>Sayğacını idarə et</Text>

      <View style={styles.counterBox}>
        <Text style={[styles.number, count === 10 && styles.limitNumber]}>
          {count}
        </Text>
        <Text style={styles.counterLabel}>Cari rəqəm</Text>
      </View>

      <Text style={styles.sectionTitle}>Addım seç</Text>

      <View style={styles.stepRow}>
        {[1, 5, 10].map((value) => (
          <TouchableOpacity
            key={value}
            style={[
              styles.stepButton,
              step === value && styles.selectedStep,
            ]}
            onPress={() => setStep(value)}
          >
            <Text
              style={[
                styles.stepText,
                step === value && styles.selectedStepText,
              ]}
            >
              {value}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={[
            styles.actionButton,
            styles.minusButton,
            count === 0 && styles.disabledButton,
          ]}
          disabled={count === 0}
          onPress={decrease}
        >
          <Text style={styles.actionText}>−</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            styles.plusButton,
            count === 10 && styles.disabledButton,
          ]}
          disabled={count === 10}
          onPress={increase}
        >
          <Text style={styles.actionText}>+</Text>
        </TouchableOpacity>
      </View>

      {count !== 0 && (
        <TouchableOpacity
          style={styles.resetButton}
          onPress={reset}
        >
          <Text style={styles.resetText}>Sıfırla</Text>
        </TouchableOpacity>
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Düymələrə basılma sayı: {pressCount.current}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F5FB",
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
  },
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#222B45",
  },
  subtitle: {
    fontSize: 15,
    color: "#858DA5",
    marginTop: 8,
    marginBottom: 35,
  },
  counterBox: {
    width: "100%",
    backgroundColor: "white",
    borderRadius: 25,
    padding: 35,
    alignItems: "center",
    elevation: 5,
  },
  number: {
    fontSize: 85,
    fontWeight: "bold",
    color: "#3157D5",
  },
  limitNumber: {
    color: "#E53935",
  },
  counterLabel: {
    color: "#858DA5",
    fontSize: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 15,
  },
  stepRow: {
    flexDirection: "row",
    gap: 15,
  },
  stepButton: {
    width: 65,
    height: 50,
    borderRadius: 12,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  selectedStep: {
    backgroundColor: "#3157D5",
  },
  stepText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  selectedStepText: {
    color: "white",
  },
  buttons: {
    flexDirection: "row",
    gap: 25,
    marginTop: 35,
  },
  actionButton: {
    width: 85,
    height: 65,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  minusButton: {
    backgroundColor: "#E67E22",
  },
  plusButton: {
    backgroundColor: "#3157D5",
  },
  disabledButton: {
    backgroundColor: "#BDBDBD",
  },
  actionText: {
    color: "white",
    fontSize: 35,
    fontWeight: "bold",
  },
  resetButton: {
    marginTop: 25,
    paddingVertical: 12,
    paddingHorizontal: 35,
    backgroundColor: "#FFE5E5",
    borderRadius: 12,
  },
  resetText: {
    color: "#E53935",
    fontWeight: "bold",
    fontSize: 16,
  },
  footer: {
    position: "absolute",
    bottom: 25,
  },
  footerText: {
    color: "#858DA5",
    fontSize: 14,
  },
});