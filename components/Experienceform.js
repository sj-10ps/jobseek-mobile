import React from 'react';
import { StyleSheet, View, TextInput, Text, Button, ScrollView } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import uploadexperience from '../redux/uploadexperience';
import { fetchuserdetails } from '../redux/userdetailsslice';

const ExperienceForm = ({goback} ) => {
    const {userid}=useSelector(state=>state.logid)
    const dispatch=useDispatch()
  // Validation schema with Yup
  const validationSchema = Yup.object().shape({
    company: Yup.string().required('Company is required'),
    role: Yup.string().required('Role is required'),
    startdate: Yup.date()
      .required('Start date is required')
      .typeError('Invalid date format (YYYY-MM-DD)'),
    enddate: Yup.date()
      .nullable()
      .min(
        Yup.ref('startdate'),
        'End date cannot be before start date'
      )
      .typeError('Invalid date format (YYYY-MM-DD)'),
    location: Yup.string(),
    description: Yup.string(),
  });

  const onSubmit=async(values)=>{
    const formdata=new FormData()
    for(let i in values){
        formdata.append(i,values[i])
    }
    formdata.append("userid",userid)
    await dispatch(uploadexperience(formdata))
    dispatch(fetchuserdetails(userid))
    goback()
  }


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Formik
        initialValues={{
          company:  '',
          role:  '',
          startdate:  '',
          enddate:  '',
          location: '',
          description: '',
        }}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <View>
            <TextInput
              placeholder="Company"
              style={styles.input}
              value={values.company}
              onChangeText={handleChange('company')}
              onBlur={handleBlur('company')}
            />
            {touched.company && errors.company && (
              <Text style={styles.error}>{errors.company}</Text>
            )}

            <TextInput
              placeholder="Role"
              style={styles.input}
              value={values.role}
              onChangeText={handleChange('role')}
              onBlur={handleBlur('role')}
            />
            {touched.role && errors.role && (
              <Text style={styles.error}>{errors.role}</Text>
            )}

            <TextInput
              placeholder="Start Date (YYYY-MM-DD)"
              style={styles.input}
              value={values.startdate}
              onChangeText={handleChange('startdate')}
              onBlur={handleBlur('startdate')}
            />
            {touched.startdate && errors.startdate && (
              <Text style={styles.error}>{errors.startdate}</Text>
            )}

            <TextInput
              placeholder="End Date (YYYY-MM-DD, optional)"
              style={styles.input}
              value={values.enddate}
              onChangeText={handleChange('enddate')}
              onBlur={handleBlur('enddate')}
            />
            {touched.enddate && errors.enddate && (
              <Text style={styles.error}>{errors.enddate}</Text>
            )}

            <TextInput
              placeholder="Location"
              style={styles.input}
              value={values.location}
              onChangeText={handleChange('location')}
              onBlur={handleBlur('location')}
            />
            {touched.location && errors.location && (
              <Text style={styles.error}>{errors.location}</Text>
            )}

            <TextInput
              placeholder="Description"
              style={[styles.input, {height: 80}]}
              multiline
              value={values.description}
              onChangeText={handleChange('description')}
              onBlur={handleBlur('description')}
            />
            {touched.description && errors.description && (
              <Text style={styles.error}>{errors.description}</Text>
            )}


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

export default ExperienceForm;
