import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";

export default function Page2() {
  const router = useRouter();

  const [radius, setRadius] = useState("");
  const [height, setHeight] = useState("");
  const [volume, setVolume] = useState(0);

  function calculateVolume() {
    const r = parseFloat(radius);
    const h = parseFloat(height);

    // ป้องกันการขึ้น NaN กรณีกรอกไม่ครบหรือไม่ใช่ตัวเลข
    if (isNaN(r) || isNaN(h)) {
      setVolume(0);
      return;
    }

    // ปริมาตรทรงกระบอก = π × r² × h
    const result = Math.PI * r * r * h;
    setVolume(result);
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>🧪 คำนวณปริมาตรทรงกระบอก</Text>
        <Text style={styles.subtitle}>สูตร: π × รัศมี² × สูง</Text>

        {/* กล่องแสดงผลลัพธ์ */}
        <View style={styles.resultBox}>
          <Text style={styles.resultDetail}>
            รัศมี {radius || 0} ม.  •  สูง {height || 0} ม.
          </Text>
          <Text style={styles.resultValue}>{volume.toFixed(2)}</Text>
          <Text style={styles.resultUnit}>ลูกบาศก์เมตร</Text>
        </View>

        {/* ช่องกรอกรัศมี */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>รัศมีฐาน (เมตร)</Text>
          <TextInput
            style={styles.input}
            placeholder="เช่น 5"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={radius}
            onChangeText={setRadius}
          />
        </View>

        {/* ช่องกรอกความสูง */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>ความสูง (เมตร)</Text>
          <TextInput
            style={styles.input}
            placeholder="เช่น 10"
            placeholderTextColor="#94A3B8"
            keyboardType="numeric"
            value={height}
            onChangeText={setHeight}
          />
        </View>

        {/* ปุ่มคำนวณ */}
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={calculateVolume}
        >
          <Text style={styles.buttonText}>คำนวณปริมาตร</Text>
        </TouchableOpacity>

        {/* ปุ่มย้อนกลับหน้าแรก */}
        <TouchableOpacity
          style={styles.linkButton}
          onPress={() => router.back()}
        >
          <Text style={styles.linkText}>← กลับหน้าแรก</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: "#C8E6C9", // สีพื้นหลังเขียวอ่อนเต็มจอ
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
    fontSize: 20,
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
    borderColor: "#A5D6A5",
  },
  resultDetail: {
    fontSize: 14,
    color: "#558B2F",
    marginBottom: 4,
  },
  resultValue: {
    fontSize: 36,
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