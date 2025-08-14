import React, { useState } from 'react';
import { Button, Image, StyleSheet, TextInput, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker'
import { useDispatch, useSelector } from 'react-redux';
import { uploadpost } from '../redux/uploadpostslice';
import AsyncStorage from '@react-native-async-storage/async-storage';


const Uploadpost = () => {
    const [image,setimage]=useState(null)
    const [buttonname,setbuttonname]=useState('pick')
    const [des,setdes]=useState('')
    const dispatch=useDispatch()
    const {loading,success}=useSelector(state=>state.uploadpost)
    const handleupload=async()=>{
        const formdata=new FormData()
        formdata.append('file', {
  uri: image,
  name:'image.jpg',
  type:'image/jpeg'
  
});
        formdata.append('des',des)
        formdata.append('userid',await AsyncStorage.getItem("userid"))
        await dispatch(uploadpost(formdata))
       if(success){
        setimage('')
        setdes('')
        setbuttonname('pick')
       }
    }

    const pickimage=async()=>{
        
        const permission=await ImagePicker.requestMediaLibraryPermissionsAsync()
        if(permission.granted===false){
            alert("no permission to camera roll")
            return
        }
        const result=await ImagePicker.launchImageLibraryAsync({
            mediaTypes:ImagePicker.MediaTypeOptions.Images,
            allowsEditing:true,
            quality:1
        })
        if(!result.canceled){
             setimage(result.assets[0].uri)
             console.log(result.assets[0].uri)
             setbuttonname('upload')
        }
    }
    return (
        <View style={styles.container}>

             {image&&
              <Image source={{uri:image}} style={{height:100,width:100}}/>
             }
             {buttonname==="pick"?<Button  title='Upload Post' onPress={pickimage} ></Button>:<><TextInput value={des} onChangeText={setdes} style={{backgroundColor:'white'}} placeholder='type your description...'/> <Button title='upload post' onPress={handleupload}/></>} 
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        flexDirection:'column',
        backgroundColor:'#FFFFFF',
        padding:10,
        borderRadius:12,
         elevation:5
        
    }
})

export default Uploadpost;
