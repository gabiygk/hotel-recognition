import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet, ScrollView, Image, Alert } from 'react-native';
import ImagePickerComponent from '../components/ImagePicker';
import axios from 'axios';

export default function UploadScreen() {
  const [images, setImages] = useState([]);
  const [hotelChain, setHotelChain] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [roomNumber, setRoomNumber] = useState('');

  const handleUpload = async () => {
    if (!hotelChain || !address || !city || !roomNumber || images.length === 0) {
      Alert.alert('Please fill all fields and select at least one image.');
      return;
    }
    const formData = new FormData();
    formData.append('hotelChain', hotelChain);
    formData.append('address', address);
    formData.append('city', city);
    formData.append('roomNumber', roomNumber);
    images.forEach((img, idx) => {
      formData.append('images', {
        uri: img.uri,
        name: `photo_${idx}.jpg`,
        type: 'image/jpeg',
      });
    });
    try {
      await axios.post('http://192.168.2.36:3001/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      Alert.alert('Upload successful!');
      setImages([]);
      setHotelChain('');
      setAddress('');
      setCity('');
      setRoomNumber('');
    } catch (err) {
      console.log(err)
      Alert.alert('Upload failed', err.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Hotel Chain</Text>
      <TextInput style={styles.input} value={hotelChain} onChangeText={setHotelChain} />
      <Text style={styles.label}>Address</Text>
      <TextInput style={styles.input} value={address} onChangeText={setAddress} />
      <Text style={styles.label}>City</Text>
      <TextInput style={styles.input} value={city} onChangeText={setCity} />
      <Text style={styles.label}>Room Number</Text>
      <TextInput style={styles.input} value={roomNumber} onChangeText={setRoomNumber} />
      <ImagePickerComponent images={images} setImages={setImages} />
      <Button title="Upload" onPress={handleUpload} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
  },
  label: {
    marginTop: 10,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    width: '100%',
    padding: 8,
    marginBottom: 10,
  },
  button: {
    marginTop: 1000,
  },
}); 