  // Template1.js
  import React, { useState } from 'react';
  import { View, TouchableOpacity, Text, StyleSheet, useWindowDimensions } from 'react-native';
  import { WebView } from 'react-native-webview';
  import { generateResumeHTML } from './html1'; // Import the HTML generator
  import { generateContemporarySidebarResumeHTML } from './html2';
  import { generatetemp3 } from './html3';
  import * as Print from 'expo-print';
  import * as Sharing from 'expo-sharing';
  import { useDispatch, useSelector } from 'react-redux';
  import { uploadcustomresume } from '../../redux/Uploadresume';
  import { useNavigation } from '@react-navigation/native';

  const Template1 = ({
    profiledata,
    skillsdata,
    certificatedata,
    educationdata,
    experiencedata,
    templateid
  }) => {
    const { width,height } = useWindowDimensions();
    const [loading,setloading]=useState(false)
    const {userid}=useSelector(state=>state.logid)
    const dispatch=useDispatch()
    let htmlContent
    const navigate=useNavigation().navigate


  if(templateid===1)  {
    htmlContent = generateResumeHTML(
      profiledata,
      experiencedata,
      educationdata,
      certificatedata,
      skillsdata
    );

  }else if(templateid===2){
    htmlContent=generateContemporarySidebarResumeHTML(
      profiledata,
      experiencedata,
      educationdata,
      certificatedata,
      skillsdata

    )
  }else{
    htmlContent=generatetemp3(
      profiledata,
      experiencedata,
      educationdata,
      certificatedata,
      skillsdata
    )
  }
    

    const saveresume =async () => {
      
      setloading(true)

      const {uri}=await Print.printToFileAsync({
        html:htmlContent,
        base64:true
      })
      const filename=uri.split('/').pop()

      
      const formdata=new FormData()
      formdata.append('pdf',{
        uri:uri,
        name:filename,
        type:'application/pdf'

      })
      formdata.append('userid',userid)
    await dispatch(uploadcustomresume(formdata))
    navigate('userdrawer')
      
    };

    return (
      <View style={{ width:width ,height:height }}>
        <TouchableOpacity style={styles.saveButton} onPress={saveresume}>
          <Text style={styles.saveButtonText}>Save Resume</Text>
        </TouchableOpacity>

        <WebView
          originWhitelist={['*']}
          source={{ html: htmlContent }}
          
        />
      </View>
    );
  };

  const styles = StyleSheet.create({
    saveButton: {
      backgroundColor: 'red',
      paddingVertical: 14,
      margin: 16,
      borderRadius: 6,
      alignItems: 'center',
    },
    saveButtonText: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 16,
    },
  });

  export default Template1;
