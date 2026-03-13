// hooks/useImagePicker.ts
import * as ImagePicker from 'expo-image-picker';
import { Alert } from 'react-native';

export function useImagePicker() {
  /**
   * Function to handle requesting permissions and picking an image from the library
   * @returns URI of the image if successful, null if canceled or error
   */
  const pickImage = async (): Promise<string | null> => {
    try {
      // 1. Request media library access permission
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert(
          'Permission Denied',
          'The app needs access to your photo library to upload images.'
        );
        return null;
      }

      // 2. Open image library (only allow images, crop 1:1 ratio)
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      // 3. Return the image URI
      if (!result.canceled && result.assets && result.assets.length > 0) {
        return result.assets[0].uri;
      }

      return null;
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Could not load image. Please try again.');
      return null;
    }
  };

  return { pickImage };
}
