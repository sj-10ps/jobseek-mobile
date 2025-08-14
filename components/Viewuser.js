import React, { useEffect } from 'react';
import { StyleSheet, View ,ScrollView,Image,Text, TouchableOpacity, Linking, Button} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchuserdetails } from '../redux/userdetailsslice';
import { IP } from '../Ip';
import { checkfollow } from '../redux/checkfollowstatus';
import { followunfollow } from '../redux/Followunfollow';


const Viewuser = ({route}) => {
    const dispatch=useDispatch()
    const {otheruserid,otherlogid}=route.params
    const {logid,userid}=useSelector(state=>state.logid)
    
    const {loading,success,profiledata,certificatedata,educationdata,experiencedata,skillsdata}=useSelector(state=>state.userdetails)
      const {followloading,followdata}=useSelector(state=>state.checkfollow)
      const {changeloading}=useSelector(state=>state.followunfollow)
    useEffect(()=>{
        dispatch(fetchuserdetails(otheruserid))
    },[dispatch,otheruserid])

    useEffect(()=>{
        dispatch(checkfollow({followingid:otherlogid,followerid:logid}))
    },[dispatch,otherlogid,logid])



const rendermedia = (mediaUrl, mediaName) => {

    const mediext=mediaName.split('.').pop()
    if(mediext==="pdf"){
          return (
    <TouchableOpacity style={{ marginVertical: 10 }} onPress={()=>Linking.openURL(mediaUrl)}>
      <Text>View Pdf</Text>
    </TouchableOpacity>
          )

    }else{
         return (
    <View style={{ marginVertical: 10 }}>
      <Image
        source={{ uri: mediaUrl }}
        style={{ width: 200, height: 120, borderRadius: 8 }}
        resizeMode="cover"
        accessibilityLabel={mediaName}
      />
    </View>
    );

    }
  
 
  
};

const handlefollow=async()=>{
    await dispatch(followunfollow({followingid:otherlogid,followerid:logid}));
    dispatch(checkfollow({followingid:otherlogid,followerid:logid}))

}



    if(loading){
        return(
            <View>
                <Text>loading profile....</Text>
            </View>
        )

    }

      return (
    <ScrollView style={styles.container} contentContainerStyle={{paddingBottom:20}}>

      {
        profiledata&&
         <View style={styles.profileHeader}>
        <Image source={profiledata.image?{ uri: `${IP}/media/profile/${profiledata.image}` }:''} style={styles.profileImage} />
        <Text style={styles.name}>{profiledata.firstname} {profiledata.lastname}</Text>
        <Text style={styles.title}>{profiledata.professionaltitle}</Text>
        <Text style={styles.email}>{profiledata.email}</Text>
        <Text style={styles.summary}>{profiledata.summary}</Text>
        {profiledata._id!==userid&& 

        (followdata!==null?<Button title='unfollow' onPress={handlefollow} disabled={followloading||changeloading} ></Button>:<Button title='follow' onPress={handlefollow}  disabled={followloading||changeloading}></Button>)
        }
       
      </View>
        
      }
     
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
         

    
           
     
        </View>
      ))}




      {/* Education */}
      <Text style={styles.sectionTitle}>Education</Text>
      {educationdata.map(item => (
        <View style={styles.card} key={item._id}>
          <Text style={styles.cardTitle}>{item.institute}</Text>
          <Text>{item.degree} - {item.field}</Text>
          <Text>{new Date(item.startdate).toLocaleDateString()} - {new Date(item.enddate).toLocaleDateString()}</Text>
          
        </View>
        
      ))}
  



      {/* Experience */}
      <Text style={styles.sectionTitle}>Experience</Text>
      {experiencedata.map(item => (
        <View style={styles.card} key={item._id}>
          <Text style={styles.cardTitle}>{item.company}</Text>
          <Text>{item.role}</Text>
          <Text>{new Date(item.startdate).toLocaleDateString()} - {new Date(item.enddate).toLocaleDateString()}</Text>
          <Text>{item.location}</Text>
         
        </View>
      ))}
       

      {/* Skills */}
      <Text style={styles.sectionTitle}>Skills</Text>
      {skillsdata.map(item => (
        <View style={styles.card} key={item._id}>
          <Text style={styles.cardTitle}>{item.skill}</Text>
          <Text>{item.level}</Text>

        </View>
        
      ))}
      

     
    </ScrollView>
  );
}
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

export default Viewuser;
