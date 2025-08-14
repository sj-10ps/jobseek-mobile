import React from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/LoginSlice';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setLogid, setUserid } from '../redux/fetchlogid';

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Required'),
  password: Yup.string().min(4, 'Too Short!').required('Required'),
});




const LoginForm = () => {
  const {loading,success}=useSelector(state=>state.login)
const dispatch=useDispatch()
const navigation=useNavigation()
    const handlelogin=async(values)=>{
         const formdata=new FormData()
         for(let i in values){
          formdata.append(i,values[i])
         }
      const result=await dispatch(loginUser(formdata))
      if(result.payload.usertype==="user"){
        //  AsyncStorage.setItem("logid",loginid)
        //   AsyncStorage.setItem("userid",userid)
       dispatch(setUserid(result.payload.userId))
       dispatch(setLogid(result.payload.log_id))
        
         navigation.navigate('userdrawer')
      }
         

    }
  return (
    <Formik
      initialValues={{ email: 'pssoorajkbfc@gmail.com', password: 'sj1234' }}
      validationSchema={LoginSchema}
      onSubmit={handlelogin}
    >
        
     {({handleChange,handleBlur,handleSubmit,errors,values,touched})=>(
        <View style={styles.container}>
           <Text style={{alignSelf:'center',marginBottom:10,fontSize:20}}>Login</Text>
        <TextInput placeholder='Enter Email' 
        onChangeText={handleChange('email')} 
        onBlur={handleBlur('email')} 
        value={values.email} style={styles.input}/>
        {touched.email&&errors.email &&<Text style={styles.error}>{errors.email}</Text>}
  
         <TextInput
            placeholder="Password"
            secureTextEntry
            onChangeText={handleChange('password')}
            onBlur={handleBlur('password')}
            value={values.password}
            style={styles.input}
          />
          {touched.password && errors.password && <Text style={styles.error}>{errors.password}</Text>}

        <View style={{gap:5}}>
         <Button title='Login' onPress={handleSubmit} disabled={loading}></Button> 
          <Button title='Register' onPress={()=>navigation.navigate('register')} disabled={loading} color={"gray"}></Button>
          </View>
        </View>

     )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: { padding: 40 },
  input: { borderWidth: 1, borderColor: '#a49f9fff', padding: 10, marginBottom: 10, borderRadius: 5 },
  error: { color: 'red', marginBottom: 5 },
});

export default LoginForm;
