import React from 'react';
import { View, Button, Image, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function ImagePickerComponent({ images, setImages }) {
  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: true,
      quality: 1,
    });
    if (!result.canceled) {
      setImages([...images, ...result.assets]);
    }
  };

  const takePhoto = async () => {
    let result = await ImagePicker.launchCameraAsync({
      quality: 1,
    });
    if (!result.canceled) {
      setImages([...images, ...result.assets]);
    }
  };

  return (
    <View style={{ marginVertical: 10 }}>
      <Button title="Pick Images from Gallery" onPress={pickImage} />
      <Button title="Take Photo" onPress={takePhoto} />
      <ScrollView horizontal>
        {images.map((img, idx) => (
          <Image
            key={idx}
            source={{ uri: img.uri }}
            style={{ width: 80, height: 80, margin: 5, borderRadius: 5 }}
          />
        ))}
      </ScrollView>
    </View>
  );
} 