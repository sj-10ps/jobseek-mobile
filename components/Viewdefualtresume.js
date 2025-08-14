import React, { useEffect, useState } from 'react';
import { StyleSheet, View ,Button,Text, TouchableOpacity, Linking} from 'react-native';
import * as DocumentPicker from 'expo-document-picker'

import { useDispatch, useSelector } from 'react-redux';
import { uploaddefaultresume } from '../redux/Uploadresume';
import { fetchdefaultresume } from '../redux/fetchresume';
import { IP } from '../Ip';


const Viewdefualtresume = () => {
    const [file,setfile]=useState(null)
    const {userid}=useSelector(state=>state.logid)
    const dispatch=useDispatch()
    const {defaultloading,defaultsuccess,defaultresume}=useSelector(state=>state.fetchresume)
    const [refresh,setrefresh]=useState(false)

    useEffect(()=>{
          dispatch(fetchdefaultresume(userid))
    },[refresh])

    const handleresumeupload=async()=>{
         const res=await DocumentPicker.getDocumentAsync({type: ['application/pdf', 
         'application/msword', 
         'application/vnd.openxmlformats-officedocument.wordprocessingml.document']})
         setfile(res.assets[0])
    }

    const uploadresumefunc=async()=>{
        const formdata=new FormData()
        formdata.append("resume",{
            uri:file.uri,
            name:file.name,
            type:file.mimeType
        })
        formdata.append('userid',userid)
        await dispatch(uploaddefaultresume(formdata))
        setfile(null)
        setrefresh(prev=>!prev)
        
    }
    return (
        <View>
             <Text style={styles.sectionTitle}>Resume</Text>
                     <Button title={file!==null?'Replace file':'Upload Resume' }onPress={handleresumeupload}/>
                     {file!==null&&<Button title='Upload resume' onPress={uploadresumefunc}></Button>}
                     {defaultresume?<TouchableOpacity   style={{ padding: 10, backgroundColor: '#ddd' ,marginVertical:10}} onPress={()=>Linking.openURL(`${IP}/media/resume/${defaultresume}`)}><Text>View Resume</Text></TouchableOpacity>:<Text>No resume yet</Text>}
        </View>
    );
}

const styles = StyleSheet.create({})

export default Viewdefualtresume;
