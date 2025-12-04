import { View, Text , StyleSheet, Pressable, Image} from 'react-native';
import { useEffect, useState , useRef} from 'react';
import { Camera, CameraType, CameraView, useCameraPermissions, CameraCapturedPicture } from 'expo-camera';
import { ActivityIndicator } from 'react-native';
import { Stack , router} from 'expo-router';

import {MaterialIcons} from '@expo/vector-icons';
export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] =  useState<CameraType>('back');
  const cameraRef = useRef<CameraView>(null);
  const [picture, setPicture] = useState<CameraCapturedPicture>();

  useEffect(() => {
    if(permission && !permission.granted ){
      requestPermission();
    }
  }, [permission]);

  const toggleCameraFacing = () => {
    setFacing((prevFacing) => prevFacing === 'back' ? 'front' : 'back');
  }
  const takePicture = async () => {
    const res = await cameraRef.current?.takePictureAsync();
    setPicture(res);
    //console.log(res);
  };


  if (!permission?.granted) {
    return <ActivityIndicator />;
  }

  if(picture){
    return <View>
      <Image source={{uri: picture.uri}} style={{width:'100%', height:'100%'}} />
      <MaterialIcons name="close"  color="white" size={30} style={styles.close} onPress={() => setPicture(undefined)}/>
    </View>;
  }
  
  return <View style={styles.container}>
          
          <CameraView ref = {cameraRef} style={styles.camera} facing={facing}>
            <View style={styles.footer}>
              <View />
              <Pressable style = {styles.recordButton} onPress={takePicture}/>
              <MaterialIcons name="flip-camera-android"  color="white" size={30} onPress={toggleCameraFacing}/>
            </View>
          </CameraView>
          <MaterialIcons name="close"  color="white" size={30} style={styles.close} onPress={() => router.back()}/>
          
    </View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,    
    backgroundColor: '#68f73dff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text:{
    fontSize:20,
    fontWeight:'bold',
    color:'#db0f9eff'
  }, 
  camera : {
    width: '100%',
    height: '100%'
  }, 
  close:{
    position:'absolute',
    top:50,
    left:20,
    
  }, 
  footer:{
    marginTop:'auto',
    padding:20,
    paddingBottom:50,
    backgroundColor:'#00000099',
    flexDirection:'row',
    justifyContent:'space-around',
    alignItems:'center'
  },
  recordButton:{
    width:50,
    height:50,
    borderRadius:50,
    backgroundColor:'white',
    
  }
});