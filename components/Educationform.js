import React from 'react';
import { StyleSheet, View, TextInput, Text, Button, ScrollView } from 'react-native';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { uploadedducation } from '../redux/uploadeducations';
import { fetchuserdetails } from '../redux/userdetailsslice';

const Educationform = ({ goback}) => {
  const {userid}=useSelector(state=>state.logid)
  const dispatch=useDispatch()
  const defaultValues =  {
    institute: '',
    field: '',
    degree: '',
    startdate: '',
    enddate: '',
    extra: '',
  };

  const validationSchema = Yup.object().shape({
    institute: Yup.string().required('Institute is required'),
    field: Yup.string().required('Field of study is required'),
    degree: Yup.string().required('Degree is required'),
    startdate: Yup.date()
      .required('Start date is required')
      .typeError('Enter a valid date (YYYY-MM-DD)'),
    enddate: Yup.date()
      .nullable()
      .min(Yup.ref('startdate'), "End date can't be before start date")
      .typeError('Enter a valid date (YYYY-MM-DD)'),
    extra: Yup.string(),
  });


  const onSubmit=async(values)=>{
     const formdata=new FormData()
     for(i in values){
        formdata.append(i,values[i])
     }
     formdata.append("userid",userid)
     await dispatch(uploadedducation(formdata))
     dispatch(fetchuserdetails(userid))
     goback()
  }


  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Formik
        initialValues={defaultValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
          <View>
            <TextInput
              placeholder="Institute"
              style={styles.input}
              value={values.institute}
              onChangeText={handleChange('institute')}
              onBlur={handleBlur('institute')}
              autoCapitalize="words"
            />
            {touched.institute && errors.institute && <Text style={styles.error}>{errors.institute}</Text>}

            <TextInput
              placeholder="Field of Study"
              style={styles.input}
              value={values.field}
              onChangeText={handleChange('field')}
              onBlur={handleBlur('field')}
              autoCapitalize="words"
            />
            {touched.field && errors.field && <Text style={styles.error}>{errors.field}</Text>}

            <TextInput
              placeholder="Degree"
              style={styles.input}
              value={values.degree}
              onChangeText={handleChange('degree')}
              onBlur={handleBlur('degree')}
              autoCapitalize="words"
            />
            {touched.degree && errors.degree && <Text style={styles.error}>{errors.degree}</Text>}

            <TextInput
              placeholder="Start Date (YYYY-MM-DD)"
              style={styles.input}
              value={values.startdate}
              onChangeText={handleChange('startdate')}
              onBlur={handleBlur('startdate')}
              keyboardType="numeric"
            />
            {touched.startdate && errors.startdate && <Text style={styles.error}>{errors.startdate}</Text>}

            <TextInput
              placeholder="End Date (YYYY-MM-DD)"
              style={styles.input}
              value={values.enddate}
              onChangeText={handleChange('enddate')}
              onBlur={handleBlur('enddate')}
              keyboardType="numeric"
            />
            {touched.enddate && errors.enddate && <Text style={styles.error}>{errors.enddate}</Text>}

            <TextInput
              placeholder="Extra Information"
              style={styles.input}
              value={values.extra}
              onChangeText={handleChange('extra')}
              onBlur={handleBlur('extra')}
              multiline
              numberOfLines={3}
            />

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

export default Educationform;
