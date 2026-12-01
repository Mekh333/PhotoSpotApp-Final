
import React, { useCallback, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import {
  CameraView,
  useCameraPermissions,
} from 'expo-camera';

import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, useIsFocused } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CameraScreen() {
  const cameraRef = useRef(null);
  const isFocused = useIsFocused();

  const [permission, requestPermission] =
    useCameraPermissions();

  const [facing, setFacing] = useState('back');
  const [photo, setPhoto] = useState(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [picking, setPicking] = useState(false);

  useFocusEffect(useCallback(() => () => setCameraReady(false), []));

  // Capture a photograph
  const takePhoto = async () => {
    if (!cameraRef.current || !cameraReady || capturing || picking) {
      return;
    }

    setCapturing(true);

    try {
      const picture = await cameraRef.current.takePictureAsync({
        quality: 0.8,
        skipProcessing: false,
      });

      if (picture?.uri) {
        setPhoto(picture.uri);
        setCameraReady(false);
      } else {
        throw new Error('No photo returned');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Camera Error', 'Unable to capture photo.');
    } finally {
      setCapturing(false);
    }
  };

  // Select a photograph from gallery
  const pickImage = async () => {
    if (capturing || picking) return;

    setPicking(true);

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.8,
      });

      if (!result.canceled && result.assets?.[0]?.uri) {
        setPhoto(result.assets[0].uri);
        setCameraReady(false);
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Gallery Error', 'Unable to select image.');
    } finally {
      setPicking(false);
    }
  };

  // Switch between front and rear cameras
  const flipCamera = () => {
    if (capturing || picking) return;

    setCameraReady(false);
    setFacing(current =>
      current === 'back' ? 'front' : 'back'
    );
  };

  const resetPhoto = () => {
    setCameraReady(false);
    setPhoto(null);
  };

  // Check camera permissions
  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#38BDF8" />
        <Text style={styles.message}>
          Checking camera permission...
        </Text>
      </View>
    );
  }

  // Display captured or selected image
  if (photo) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <Text style={styles.heading}>Photo Preview</Text>

        <Text style={styles.subtitle}>
          Your captured or selected photograph
        </Text>

        <Image
          source={{ uri: photo }}
          style={styles.preview}
          resizeMode="contain"
          onError={() =>
            Alert.alert('Image Error', 'Unable to display photo.')
          }
        />

        <View style={styles.previewControls}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={resetPhoto}
          >
            <Ionicons
              name="refresh-outline"
              size={22}
              color="#FFFFFF"
            />
            <Text style={styles.whiteText}>Retake</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={pickImage}
            disabled={picking}
          >
            <Ionicons
              name="images-outline"
              size={22}
              color="#0F172A"
            />
            <Text style={styles.buttonText}>
              {picking ? 'Opening...' : 'Gallery'}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Request camera permission
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Ionicons
          name="camera-outline"
          size={65}
          color="#38BDF8"
        />

        <Text style={styles.heading}>
          Camera Permission
        </Text>

        <Text style={styles.message}>
          PhotoSpot needs camera access to capture photos.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>
            Allow Camera Access
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={pickImage}
          disabled={picking}
        >
          <Text style={styles.whiteText}>
            Select from Gallery
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Main camera interface
  return (
    <SafeAreaView style={styles.container} edges={['top']}>

      <Text style={styles.heading}>
        PhotoSpot Camera
      </Text>

      <Text style={styles.subtitle}>
        Capture your favourite photography moments.
      </Text>

      <View style={styles.cameraContainer}>
        {isFocused && (
          <CameraView
            key={facing}
            ref={cameraRef}
            style={styles.camera}
            facing={facing}
            mode="picture"
            onCameraReady={() => setCameraReady(true)}
            onMountError={(error) => {
              setCameraReady(false);
              console.error(error);
              Alert.alert(
                'Camera Error',
                'Unable to start camera.'
              );
            }}
          />
        )}
      </View>

      {/* Controls are outside CameraView */}
      <View style={styles.cameraControls}>

        {/* Gallery button */}
        <TouchableOpacity
          style={styles.controlItem}
          onPress={pickImage}
          disabled={capturing || picking}
        >
          <View style={styles.iconButton}>
            <Ionicons
              name="images-outline"
              size={27}
              color="#FFFFFF"
            />
          </View>
          <Text style={styles.controlLabel}>Gallery</Text>
        </TouchableOpacity>

        {/* Shutter button */}
        <TouchableOpacity
          style={[
            styles.captureButton,
            (!cameraReady || capturing || picking) &&
              styles.disabledButton,
          ]}
          onPress={takePhoto}
          disabled={!cameraReady || capturing || picking}
        >
          {capturing ? (
            <ActivityIndicator color="#0F172A" />
          ) : (
            <View style={styles.captureInner} />
          )}
        </TouchableOpacity>

        {/* Flip camera button */}
        <TouchableOpacity
          style={styles.controlItem}
          onPress={flipCamera}
          disabled={capturing || picking}
        >
          <View style={styles.iconButton}>
            <Ionicons
              name="camera-reverse-outline"
              size={27}
              color="#FFFFFF"
            />
          </View>
          <Text style={styles.controlLabel}>Flip</Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.status}>
        {capturing
          ? 'Capturing photo...'
          : cameraReady
          ? 'Ready to capture'
          : 'Starting camera...'}
      </Text>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 16,
  },
  center: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    gap: 15,
  },
  heading: {
    color: '#F1F5F9',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    marginBottom: 16,
  },
  message: {
    color: '#94A3B8',
    fontSize: 15,
    textAlign: 'center',
    marginVertical: 10,
  },
  cameraContainer: {
    flex: 1,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#000000',
  },
  camera: {
    flex: 1,
  },
  cameraControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 20,
  },
  controlItem: {
    alignItems: 'center',
    gap: 7,
    width: 65,
  },
  iconButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlLabel: {
    color: '#CBD5E1',
    fontSize: 12,
  },
  captureButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 3,
    borderColor: '#0F172A',
  },
  disabledButton: {
    opacity: 0.4,
  },
  status: {
    color: '#94A3B8',
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 8,
  },
  preview: {
    flex: 1,
    width: '100%',
    backgroundColor: '#000000',
    borderRadius: 15,
  },
  previewControls: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
    marginBottom: 12,
  },
  primaryButton: {
    flexGrow: 1,
    backgroundColor: '#38BDF8',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  secondaryButton: {
    flexGrow: 1,
    backgroundColor: '#1E293B',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#0F172A',
    fontSize: 15,
    fontWeight: 'bold',
  },
  whiteText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
});
