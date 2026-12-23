// นำเข้า UI
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
// นำเข้า useState
import { useState } from "react";
// นำเข้า router
import { useRouter } from "expo-router";

// พื้นที่สามเหลี่ยม = 1/2 * ฐาน * สูง
// output          = 1/2 * input1 * input2

export default function Index() {
  // ตัวนำทาง
  const router = useRouter();

  // base = 0 ผิด, setBase(9) ถูก
  //   ชื่อstate, กำหนดค่าstate    ค่าเริ่มต้น
  const [base, setBase] = useState('');
  const [height, setHeight] = useState('');
  const [area, setArea] = useState(0);

  function calculateArea() {
    const b = parseFloat(base);
    const h = parseFloat(height);

    setArea(b * h * 0.5);
  }

  return (
     <View style={{backgroundColor:"beige"}}>
    <View style={styles.container}>
      <Text>คำนวณพื้นที่สามเหลี่ยม</Text>

      <Text>ความยาวฐาน {base} เมตร ความสูง {height} เมตร</Text>
      <Text>พื้นที่เท่ากับ {area} ตารางเมตร</Text>

      <Text>ความยาวฐาน</Text>
      <TextInput
        style={styles.input}
        placeholder="กรอกความยาวฐาน"
        placeholderTextColor="gray"
        value={base}
        onChangeText={setBase}
      />

      <Text>ความสูง</Text>
      <TextInput
        style={styles.input}
        placeholder="กรอกความสูง"
        placeholderTextColor="gray"
        value={height}
        onChangeText={setHeight}
      />

      {/* ปุ่ม */}
      <TouchableOpacity
        style={styles.button}
        onPress={calculateArea}
      >
        <Text style={{ textAlign: "center" }}>คำนวณ</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/pase2")}>
        <Text>หน้าที่ 2</Text>
      </TouchableOpacity>

    </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10
  },
  input: {
    backgroundColor: "lightgreen",
    padding: 10,
    width: 300,
    borderRadius: 8,
    borderColor: "green",
    borderWidth: 2
  },
  button: {
    backgroundColor: "green",
    padding: 10,
    width: 300,
    borderRadius: 8,
  }
});
