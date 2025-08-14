import React, { useState } from 'react';
import { StyleSheet, View, TextInput, Text, Button } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { uploadskills } from '../redux/Uploadskills';
import { useDispatch, useSelector } from 'react-redux';
import { fetchuserdetails } from '../redux/userdetailsslice';

const Skillsform = ({  goback }) => {
 
  const {userid}=useSelector(state=>state.logid)
  const dispatch=useDispatch()

  const validationSchema = Yup.object().shape({
    skill: Yup.string().required('Skill is required'),
    proficiency: Yup.string().required('Level is required'),
  });

  const onSubmit=async(values)=>{
     const formdata=new FormData()
        for(let i in values){
            formdata.append(i,values[i])
        }
        formdata.append("userid",userid)
      
        await dispatch(uploadskills(formdata))
        await dispatch(fetchuserdetails(userid))
        goback()
  }

  return (
    <View style={styles.container}>
      <Formik
        initialValues={{skill:'',proficiency:''}}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
          <>
            <TextInput
              style={styles.input}
              placeholder="Skill"
              value={values.skill}
              onChangeText={handleChange('skill')}
              onBlur={handleBlur('skill')}
            />
            {touched.skill && errors.skill && (
              <Text style={styles.error}>{errors.skill}</Text>
            )}

            <Text style={{ marginBottom: 6 }}>Level</Text>
            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={values.proficiency}
                onValueChange={(itemValue) => {
                  setFieldValue('proficiency', itemValue);
               
                }}
              >
                <Picker.Item label="Select level..." value="" />
                <Picker.Item label="Beginner" value="Beginner" />
                <Picker.Item label="Intermediate" value="Intermediate" />
                <Picker.Item label="Advanced" value="Advanced" />
                <Picker.Item label="Expert" value="Expert" />
              </Picker>
            </View>
            {touched.proficiency && errors.proficiency && (
              <Text style={styles.error}>{errors.level}</Text>
            )}
 <View style={{flexDirection:'row',justifyContent:'space-between'}}>
                        <Button onPress={handleSubmit} title="Submit" />
                        <Button onPress={goback} title="Cancel" color={'grey'} />
            
                      </View>
          </>
        )}
      </Formik>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: {
    borderColor: '#999',
    borderWidth: 1,
    padding: 10,
    marginVertical: 8,
    borderRadius: 4,
  },
  pickerContainer: {
    borderColor: '#999',
    borderWidth: 1,
    borderRadius: 4,
    marginBottom: 12,
  },
  error: {
    color: 'red',
    marginBottom: 6,
  },
});

export default Skillsform;
