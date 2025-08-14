import React from 'react';
import { StyleSheet, View, TextInput, Text, Button } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch } from 'react-redux';
import { registeruser } from '../redux/register';
import { useNavigation } from '@react-navigation/native';

// Validation Schema
const RegisterSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(2, 'Too short!')
    .required('First name is required'),
  lastName: Yup.string()
    .min(2, 'Too short!')
    .required('Last name is required'),
  email: Yup.string()
    .email('Invalid email')
    .required('Email is required'),
  password: Yup.string()
    .min(6, 'Password must be at least 6 characters')
    .required('Password is required'),
});

const Registeruser = () => {
    const dispatch=useDispatch()
    const navigation=useNavigation().navigate
  return (
    <View style={styles.container}>
        <View  style={styles.form}>
      <Formik
        initialValues={{ firstName: '', lastName: '', email: '', password: '' }}
        validationSchema={RegisterSchema}
        onSubmit={async(values) => {
           const formdata=new FormData()
           for(let i in values){
            formdata.append(i,values[i])
           }
           await dispatch(registeruser(formdata))
           navigation('publichome')
        }}
       
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <>
            <TextInput
              style={styles.input}
              placeholder="First Name"
              onChangeText={handleChange('firstName')}
              onBlur={handleBlur('firstName')}
              value={values.firstName}
            />
            {touched.firstName && errors.firstName && (
              <Text style={styles.error}>{errors.firstName}</Text>
            )}

            <TextInput
              style={styles.input}
              placeholder="Last Name"
              onChangeText={handleChange('lastName')}
              onBlur={handleBlur('lastName')}
              value={values.lastName}
            />
            {touched.lastName && errors.lastName && (
              <Text style={styles.error}>{errors.lastName}</Text>
            )}

            <TextInput
              style={styles.input}
              placeholder="Email"
              onChangeText={handleChange('email')}
              onBlur={handleBlur('email')}
              value={values.email}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            {touched.email && errors.email && (
              <Text style={styles.error}>{errors.email}</Text>
            )}

            <TextInput
              style={styles.input}
              placeholder="Password"
              onChangeText={handleChange('password')}
              onBlur={handleBlur('password')}
              value={values.password}
              secureTextEntry
            />
            {touched.password && errors.password && (
              <Text style={styles.error}>{errors.password}</Text>
            )}

            <Button title="Register" onPress={handleSubmit} />
          </>
        )}
      </Formik>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent:'center',
  },
  form:{
           backgroundColor: '#f7fafaff',
           padding:30,
           borderRadius:12,
           elevation:5

  },
  input: {
    borderWidth: 1,
    borderColor: '#010000ff',
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
});

export default Registeruser;
