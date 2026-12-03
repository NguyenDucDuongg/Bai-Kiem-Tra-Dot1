
import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [noiDung, setNoiDung] = useState('');
  const [ketQua, setKetQua] = useState('Chưa lưu nội dung');

  const luu = () => {
    let nd = noiDung.trim();
    if (nd !== '') {
      setKetQua('Nội dung đã lưu: ' + nd);
    }
  };

  const xoa = () => {
    setNoiDung('');
    setKetQua('Chưa lưu nội dung');
  };

  return (
    <View style={{ padding: 20, marginTop: 50 }}>
      <Text style={{ fontSize: 24, marginBottom: 15 }}>
        Ghi nhớ nhanh
      </Text>

      <TextInput
        placeholder="Nhập nội dung"
        value={noiDung}
        onChangeText={setNoiDung}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />

      <Button title="Lưu" onPress={luu} />
      <Button title="Xóa" onPress={xoa} />

      <Text style={{ marginTop: 20 }}>{ketQua}</Text>
    </View>
  );
}
