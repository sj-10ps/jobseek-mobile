import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Text, Image, ScrollView, TouchableOpacity, Linking, Pressable } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchuserdetails } from '../redux/userdetailsslice';
import { IP } from '../Ip';
import { Button } from 'react-native';
import Profileform from './Profileform';
import Certificationform from './Certificationform';
import { deleteprofiledata } from '../redux/deleteprofiledata';
import Educationform from './Educationform';
import Experienceform from './Experienceform';
import Skillsform from './Skillsform';
import Viewdefualtresume from './Viewdefualtresume';
import { useNavigation } from '@react-navigation/native';
import * as Documentpicker from 'expo-document-picker'
import { updateprofile } from '../redux/updateprofileslice';


const Userprofile = () => {
    const [location,setlocation]=useState('/')
    const {userid}=useSelector(state=>state.logid)
    const {loading,success,profiledata,certificatedata,educationdata,experiencedata,skillsdata}=useSelector(state=>state.userdetails)
   
    const dispatch=useDispatch()
    const navigater=useNavigation().navigate
  
    const handledelete=async(type,id)=>{
      
       await dispatch(deleteprofiledata({type,id}))
       dispatch(fetchuserdetails(userid))

    }
  
    
    useEffect(()=>{
        dispatch(fetchuserdetails(userid))
      
    },[userid])


    const rendermedia=(mediaurl,medianame)=>{
        const extention=medianame.split('.').pop().toLowerCase()
        if(['png', 'jpg', 'jpeg', 'gif'].includes(extention)){
        return(
            <Image source={{uri:mediaurl}}  style={{ width: 200, height: 200, borderRadius: 12 }} resizeMode="cover" ></Image>
        )
        }else{
            return(
            <TouchableOpacity onPress={()=>Linking.openURL(mediaurl)}>
                 <Text style={{ color: 'blue', textDecorationLine: 'underline' }}>
          Open Document
        </Text>

            </TouchableOpacity>
            )
        }
    }

    const handleimagechange=async()=>{
        const res=await Documentpicker.getDocumentAsync({type:'image/*'})
        const image=res.assets[0]
        const formdata=new FormData()
        formdata.append("image",{uri:image.uri,type:image.mimeType,name:image.name})
        formdata.append("userid",userid)
        await dispatch(updateprofile(formdata))
        dispatch(fetchuserdetails(userid))
    }


    if(loading){
        return(
            <View>
                <Text>
                    loading profile....
                </Text>
            </View>
        )
    }


  return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom:20}}>
      
      {/* User Info */}
      {
        profiledata&&
         <View style={styles.profileHeader}>
          <Pressable onPress={handleimagechange}>
        <Image source={profiledata.image?{ uri: `${IP}/media/profile/${profiledata.image}` }:''} style={styles.profileImage} /></Pressable>
        <Text style={styles.name}>{profiledata.firstname} {profiledata.lastname}</Text>
        <Text style={styles.title}>{profiledata.professionaltitle}</Text>
        <Text style={styles.email}>{profiledata.email}</Text>
        <Text style={styles.summary}>{profiledata.summary}</Text>
        <View style={{flexDirection:'row',gap:10}}>
       <Button title='Update Profile' onPress={()=>setlocation('profileform')}></Button>
       <Button title='Generate resume' color={'grey'} onPress={()=>navigater('Generate Custom Resume')}></Button>
       </View>
      </View>
        
      }
      {location==="profileform"&&<Profileform data={profiledata} goback={()=>setlocation('/')}/>}
     
    
      {/* Certifications */}
       <Text style={styles.sectionTitle}>Certifications</Text>
     
     
      {certificatedata.map(item => (
          <View style={styles.card} key={item._id}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text>Issued By: {item.issued}</Text>
          <Text>
            Issue Date: {new Date(item.issuedate).toLocaleDateString()}
          </Text>

          {item.credentialid ? (
            <Text>Credential ID: {item.credentialid}</Text>
          ) : null}

             {item.media? rendermedia(`${IP}/media/certificate/${item.media}`,item.media):null}

          {item.credentialurl ? (
            <TouchableOpacity onPress={() => Linking.openURL(item.credentialurl)}>
              <Text style={styles.link}>Credential URL</Text>
            </TouchableOpacity>
          ) : null}
          <TouchableOpacity style={{backgroundColor:'red',marginTop:2,width:30,height:30,alignItems:'center',justifyContent:'center',borderRadius:50,padding:5}} onPress={()=>handledelete('certificate',item._id)}>
            <Text>🗑️</Text>
          </TouchableOpacity>

    
           
     
        </View>
      ))}
      <Button title='Add Certificate' onPress={()=>setlocation('certificate')}></Button>

      {location==="certificate"&&<Certificationform goback={()=>setlocation('/')}/>}

      {/* Education */}
      <Text style={styles.sectionTitle}>Education</Text>
      {educationdata.map(item => (
        <View style={styles.card} key={item._id}>
          <Text style={styles.cardTitle}>{item.institute}</Text>
          <Text>{item.degree} - {item.field}</Text>
          <Text>{new Date(item.startdate).toLocaleDateString()} - {new Date(item.enddate).toLocaleDateString()}</Text>
          <TouchableOpacity style={{backgroundColor:'red',marginTop:2,width:30,height:30,alignItems:'center',justifyContent:'center',borderRadius:50,padding:5}} onPress={()=>handledelete('education',item._id)}>
            <Text>🗑️</Text>
          </TouchableOpacity>
        </View>
        
      ))}
        <Button title='Add education ' onPress={()=>setlocation('education')}></Button>


{location==="education"&&<Educationform goback={()=>setlocation('/')}/>}

      {/* Experience */}
      <Text style={styles.sectionTitle}>Experience</Text>
      {experiencedata.map(item => (
        <View style={styles.card} key={item._id}>
          <Text style={styles.cardTitle}>{item.company}</Text>
          <Text>{item.role}</Text>
          <Text>{new Date(item.startdate).toLocaleDateString()} - {new Date(item.enddate).toLocaleDateString()}</Text>
          <Text>{item.location}</Text>
          <TouchableOpacity style={{backgroundColor:'red',marginTop:2,width:30,height:30,alignItems:'center',justifyContent:'center',borderRadius:50,padding:5}} onPress={()=>handledelete('experience',item._id)}>
            <Text>🗑️</Text>
          </TouchableOpacity>
        </View>
      ))}
        <Button title='Add Experience ' onPress={()=>setlocation('experience')}></Button>

{location==="experience"&&<Experienceform goback={()=>setlocation('/')}/>}
      {/* Skills */}
      <Text style={styles.sectionTitle}>Skills</Text>
      {skillsdata.map(item => (
        <View style={styles.card} key={item._id}>
          <Text style={styles.cardTitle}>{item.skill}</Text>
          <Text>{item.level}</Text>
          <TouchableOpacity style={{backgroundColor:'red',marginTop:2,width:30,height:30,alignItems:'center',justifyContent:'center',borderRadius:50,padding:5}} onPress={()=>handledelete('skill',item._id)}>
            <Text>🗑️</Text>
          </TouchableOpacity>

        </View>
        
      ))}
       <Button title='Add Skill ' onPress={()=>setlocation('skill')}></Button>
      {location==="skill"&&<Skillsform goback={()=>setlocation('/')}/>}

        <Viewdefualtresume/>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16 },
  profileHeader: { alignItems: 'center', marginBottom: 16 },
  profileImage: { width: 100, height: 100, borderRadius: 50 },
  name: { fontSize: 20, fontWeight: 'bold' },
  title: { color: 'gray' },
  email: { fontSize: 14, marginTop: 4 },
  summary: { marginTop: 8, textAlign: 'center' ,marginBottom:3},
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginVertical: 8 },
  card: { backgroundColor: '#f9f9f9', padding: 10, borderRadius: 8, marginBottom: 8 },
  cardTitle: { fontSize: 16, fontWeight: '600' },
 mediaImage: {
    width: '100%',
    height: 200,
    marginTop: 10,
    borderRadius: 8,
  },
    link: {
    color: 'blue',
    textDecorationLine: 'underline',
    marginTop: 5,
  },

});

export default Userprofile;
