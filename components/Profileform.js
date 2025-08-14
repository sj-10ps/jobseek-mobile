import { Formik } from 'formik';
import React from 'react';
import { StyleSheet, View, Text, TextInput, Button, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import { updateprofile } from '../redux/updateprofileslice';
import { fetchuserdetails } from '../redux/userdetailsslice';

const Profileform = ({ data,goback }) => {
    const {userid}=useSelector(state=>state.logid)
    const dispatch=useDispatch()
  const initialValues = {
    firstname: data.firstname || '',
    lastname: data.lastname || '',
    email: data.email || '',
    professionaltitle: data.professionaltitle || '',
    summary: data.summary || '',
    age: data.age || '',
    gender: data.gender || '',
    district: data.district || '',
    state: data.state || '',
    phone: data.phone || '',
    linkedin: data.linkedin || '',
    github: data.github || '',
  };

  const validationSchema = Yup.object().shape({
    firstname: Yup.string()
      .min(3, 'Minimum 3 characters are required')
      .required('First name is required'),
    lastname: Yup.string()
      .required('Last name is required'),
    email: Yup.string()
      .email('Not a valid email')
      .required('Email is required'),
    linkedin: Yup.string()
      .url('Must be a valid URL')
      .nullable()
      .notRequired(),
    github: Yup.string()
      .url('Must be a valid URL')
      .nullable()
      .notRequired(),
    phone: Yup.string()
      .matches(/^\d+$/, 'Phone must contain only digits')
      .nullable()
      .notRequired(),
  });

  const handleupdate=async(values)=>{
          const formdata=new FormData()
          for(let i in values){
            formdata.append(i,values[i])
          }
          formdata.append("userid",userid)
          await dispatch(updateprofile(formdata))
          await dispatch(fetchuserdetails(userid))
          goback()
  }

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleupdate}
    >
      {({ handleChange, handleBlur, handleSubmit, errors, values, touched }) => (
        <ScrollView contentContainerStyle={styles.container}>
              <Text style={{fontWeight:'bold'}}>Update Profile</Text>
          <TextInput
            placeholder="Enter your first name"
            value={values.firstname}
            onChangeText={handleChange('firstname')}
            onBlur={handleBlur('firstname')}
            autoCapitalize="words"
            style={styles.input}
          />
          {touched.firstname && errors.firstname && (
            <Text style={styles.error}>{errors.firstname}</Text>
          )}

          <TextInput
            placeholder="Enter your last name"
            value={values.lastname}
            onChangeText={handleChange('lastname')}
            onBlur={handleBlur('lastname')}
            autoCapitalize="words"
            style={styles.input}
          />
          {touched.lastname && errors.lastname && (
            <Text style={styles.error}>{errors.lastname}</Text>
          )}

          <TextInput
            placeholder="Enter your email"
            value={values.email}
            onChangeText={handleChange('email')}
            onBlur={handleBlur('email')}
            keyboardType="email-address"
            style={styles.input}
          />
          {touched.email && errors.email && (
            <Text style={styles.error}>{errors.email}</Text>
          )}

          <TextInput
            placeholder="Phone number"
            value={values.phone}
            onChangeText={handleChange('phone')}
            onBlur={handleBlur('phone')}
            keyboardType="numeric"
            style={styles.input}
          />
          {touched.phone && errors.phone && (
            <Text style={styles.error}>{errors.phone}</Text>
          )}

          <TextInput
            placeholder="LinkedIn URL"
            value={values.linkedin}
            onChangeText={handleChange('linkedin')}
            onBlur={handleBlur('linkedin')}
            style={styles.input}
          />
          {touched.linkedin && errors.linkedin && (
            <Text style={styles.error}>{errors.linkedin}</Text>
          )}

          <TextInput
            placeholder="GitHub URL"
            value={values.github}
            onChangeText={handleChange('github')}
            onBlur={handleBlur('github')}
            style={styles.input}
          />
          {touched.github && errors.github && (
            <Text style={styles.error}>{errors.github}</Text>
          )}

          <View style={{flexDirection:'row',justifyContent:'space-between'}}>
            <Button onPress={handleSubmit} title="Submit" />
            <Button onPress={goback} title="Cancel" color={'grey'} />

          </View>

          
        </ScrollView>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    marginVertical: 8,
    borderRadius: 4,
  },
  error: {
    color: 'red',
    marginBottom: 8,
  },
});

export default Profileform;
