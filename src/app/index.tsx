import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  const [base, setBase] = useState("");
  const [height, setHeight] = useState("");
  const [area, setArea] = useState(0);

  function calculateArea() {
    const b = parseFloat(base);
    const h = parseFloat(height);

    if (isNaN(b) || isNaN(h)) {
      setArea(0);
      return;
    }

    setArea(0.5 * b * h);
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>📐 คำนวณพื้นที่สามเหลี่ยม</Text>
        <Text style={styles.subtitle}>สูตร: ½ × ฐาน × สูง</Text>

        <View style={styles.resultBox}>
          <Text style={styles.resultDetail}>
            ฐาน {base || 0} ม.  •  สูง {height || 0} ม.
          </Text>
          <Text style={styles.resultValue}>{area}</Text>
          <Text style={styles.resultUnit}>ตารางเมตร</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ความยาวฐาน (เมตร)</Text>
          <TextInput
            style={styles.input}
            placeholder="เช่น 10"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={base}
            onChangeText={setBase}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>ความสูง (เมตร)</Text>
          <TextInput
            style={styles.input}
            placeholder="เช่น 5"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={height}
            onChangeText={setHeight}
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={calculateArea}
        >
          <Text style={styles.buttonText}>คำนวณพื้นที่</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => router.push("/pase2")}
        >
          <Text style={styles.linkText}>ไปหน้าที่ 2 →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",          // เพิ่มให้เต็มความกว้าง
    height: "100%",         // เพิ่มให้เต็มความสูง
    backgroundColor: "#C8E6C9", // ปรับสีพื้นหลังให้เข้มขึ้นอีกนิดเพื่อให้เห็นชัด
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    shadowColor: "#1B5E20",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 6,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1B5E20",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginTop: 4,
    marginBottom: 20,
  },
  resultBox: {
    backgroundColor: "#E8F5E9",
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#A5D6A7",
  },
  resultDetail: {
    fontSize: 14,
    color: "#558B2F",
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#2E7D32",
  },
  resultUnit: {
    fontSize: 14,
    color: "#558B2F",
    fontWeight: "600",
  },
  inputGroup: {
    marginBottom: 14,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#F8FAFC",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderColor: "#CBD5E1",
    borderWidth: 1.5,
    fontSize: 16,
    color: "#0F172A",
  },
  button: {
    backgroundColor: "#2E7D32",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 8,
    shadowColor: "#2E7D32",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 3,
  },
  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
  linkButton: {
    marginTop: 16,
    paddingVertical: 8,
    alignItems: "center",
  },
  linkText: {
    color: "#2E7D32",
    fontSize: 15,
    fontWeight: "600",
  },
});