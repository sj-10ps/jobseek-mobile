import React, { useEffect } from 'react';
import { StyleSheet, View, Image, Text, TouchableOpacity, ScrollView, Dimensions, Linking } from 'react-native';
import template1 from '../assets/template1.png';
import template2 from '../assets/template2.png';
import template3 from '../assets/template3.png';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchcustomresume } from '../redux/fetchresume';
import { IP } from '../Ip';

const images = [template1, template2, template3];
const screenWidth = Dimensions.get('window').width;

const Customresume = () => {
    const {userid}=useSelector(state=>state.logid)
    const {customsuccess,customloading,customresume}=useSelector(state=>state.fetchresume)
  const navigate = useNavigation().navigate;
  const dispatch=useDispatch()
  useEffect(()=>{
    dispatch(fetchcustomresume(userid))
  },[userid])

  return (
    <View style={{flexDirection: 'column', flex: 1}}>
      <Text style={styles.title}>Choose A Template</Text>
      <ScrollView
        contentContainerStyle={styles.container}
        horizontal={true}
        showsHorizontalScrollIndicator={false}
      >
        {images.map((image, index) => (
          <TouchableOpacity
            onPress={() => navigate('resumepreview', { templateid: index + 1 })}
            key={index}
            style={styles.imageWrapper}
          >
            <Image source={image} style={styles.image} resizeMode="contain" />
          </TouchableOpacity>
        ))}
      </ScrollView>
   
        {customloading&&<Text>Loading resume....</Text>}
        {customresume?(
                  <TouchableOpacity onPress={()=>Linking.openURL(`${IP}/media/resume/${customresume.generatedPdf}`)} style={{padding:30,backgroundColor:'red'}}>
           <Text style={{color:'white',alignSelf:'center'}}>View Resume</Text>
           </TouchableOpacity>
        ):<Text>No Resume Yet</Text>}
        
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: 10,
   
  },
  title: {
    fontWeight: 'bold',
    color: 'red',
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 30,
  },
  imageWrapper: {
    marginRight: 20,
    backgroundColor:'#ccc',
    elevation:10,
    borderRadius:12,
    justifyContent:'center',
  
  },
  image: {
    width: screenWidth * 0.7, 
    height: 500,
    borderRadius: 10,
   
   
  },
});

export default Customresume;
