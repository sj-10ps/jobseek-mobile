import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  Text,
  Button,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker'
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';

import { fetchuserdetails } from '../redux/userdetailsslice';
import { uploadcertificate, uploadcertificatedata } from '../redux/Uploadcertificate';


const Certificationform = ({goback}) => {
  const [file, setfile] = useState(null);
  const {userid}=useSelector(state=>state.logid)
   const dispatch=useDispatch()
 
  const initialValues = {
    title: '',
    issued: '',
    issuedate: '',
    credentialid: '',
    credentialurl: '',
    media: '', 
  };

  const validationSchema = Yup.object().shape({
    title: Yup.string().required('Title is required'),
    issued: Yup.string().required('Issuer is required'),
    issuedate: Yup.date()
      .required('Issue date is required')
      .typeError('Please enter a valid date (YYYY-MM-DD)'),
    credentialid: Yup.string(),
    credentialurl: Yup.string().url('Must be a valid URL'),
    media: Yup.string().required('Please select a media file (PDF/image)'),
  });



const handlepress=async(setFieldValue)=>{
    const res=await DocumentPicker.getDocumentAsync({type:'*/*'})
        setfile(res.assets[0])
        setFieldValue('media',res.assets[0].name)
        console.log(res)
   

}


const handleupload=async(values)=>{
   
    const formdata=new FormData()
    for(let i in values){
        if(i!=="media"){
          formdata.append(i,values[i])
        }
       

    }
    
    formdata.append("userid",userid)
    formdata.append("media",{
        uri:file.uri,
        name:file.name,
        type: file.mimeType || 'application/octet-stream',
    })
   await dispatch(uploadcertificatedata(formdata))
   goback()
   dispatch(fetchuserdetails(userid))
}


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleupload}
      >
        {({
          handleChange,
          handleBlur,
          handleSubmit,
          values,
          errors,
          touched,
          setFieldValue,
        
        }) => (
          <View>
            <TextInput
              placeholder="Certification Title"
              style={styles.input}
              value={values.title}
              onChangeText={handleChange('title')}
              onBlur={handleBlur('title')}
              autoCapitalize="words"
            />
            {touched.title && errors.title && (
              <Text style={styles.error}>{errors.title}</Text>
            )}

            <TextInput
              placeholder="Issued By"
              style={styles.input}
              value={values.issued}
              onChangeText={handleChange('issued')}
              onBlur={handleBlur('issued')}
              autoCapitalize="words"
            />
            {touched.issued && errors.issued && (
              <Text style={styles.error}>{errors.issued}</Text>
            )}

            <TextInput
              placeholder="Issue Date (YYYY-MM-DD)"
              style={styles.input}
              value={values.issuedate}
              onChangeText={handleChange('issuedate')}
              onBlur={handleBlur('issuedate')}
              keyboardType="numeric"
            />
            {touched.issuedate && errors.issuedate && (
              <Text style={styles.error}>{errors.issuedate}</Text>
            )}

            <TextInput
              placeholder="Credential ID"
              style={styles.input}
              value={values.credentialid}
              onChangeText={handleChange('credentialid')}
              onBlur={handleBlur('credentialid')}
            />
            {touched.credentialid && errors.credentialid && (
              <Text style={styles.error}>{errors.credentialid}</Text>
            )}

            <TextInput
              placeholder="Credential URL"
              style={styles.input}
              value={values.credentialurl}
              onChangeText={handleChange('credentialurl')}
              onBlur={handleBlur('credentialurl')}
              keyboardType="url"
              autoCapitalize="none"
            />
            {touched.credentialurl && errors.credentialurl && (
              <Text style={styles.error}>{errors.credentialurl}</Text>
            )}

            <View style={{ marginVertical: 12 }}>
            <Button title='Choose File' disabled={file!=null} onPress={()=>handlepress(setFieldValue)} ></Button>
            </View>

             <View style={{flexDirection:'row',justifyContent:'space-between'}}>
                       <Button onPress={handleSubmit} title="Submit" />
                       <Button onPress={goback} title="Cancel" color={'grey'} />
           
                     </View>
          </View>
        )}
      </Formik>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderColor: '#999',
    borderWidth: 1,
    padding: 10,
    marginVertical: 8,
    borderRadius: 4,
  },
  error: {
    color: 'red',
    marginBottom: 6,
  },
});

export default Certificationform;
