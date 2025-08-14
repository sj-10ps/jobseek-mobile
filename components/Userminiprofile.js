import React, { useCallback, useEffect } from 'react';
import { StyleSheet, View,Text, Image, Button, Pressable } from 'react-native';
import icon from '../assets/icon.png'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useDispatch, useSelector } from 'react-redux';
import { fetchuserdetails } from '../redux/userdetailsslice';
import { IP } from '../Ip';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { followcountdata } from '../redux/followercountdata';


const Userminiprofile = () => {
    const {loading,profiledata}=useSelector(state=>state.userdetails)
    const {userid,logid}=useSelector(state=>state.logid)
    const {followcountloading,followcountsuccess,followercount,followingcount,followerdata,followingdata}=useSelector(state=>state.followcountdata)
    const dispatch=useDispatch()
    const navigater=useNavigation().navigate


     useFocusEffect(
        useCallback(()=>{
               dispatch(fetchuserdetails(userid))
               dispatch(followcountdata(logid))

        },[dispatch,userid])
     )

     
  
 
    return (
    
        <View style={styles.container} >
            {loading||followcountloading&&<Text>fetching details...</Text>}
         
            {profiledata&&(<>
             <Image source={{uri:`${IP}/media/profile/${profiledata.image}`}} style={{height:100,width:100,borderRadius:50}}></Image>
             <Text>{profiledata.firstname} {profiledata.lastname}</Text>
             <Text>{profiledata.email}</Text>
                 <Pressable onPress={()=>navigater('friends')}>
             <View style={styles.containerfollow}>
      <Text style={styles.text}>Followers : {followercount}</Text>
      <Text style={styles.text}>Following : {followingcount}</Text>
    </View>
    </Pressable>
             <Button title='View Profile' onPress={()=>navigater('profile')}/>
             </>)
            }
            
            
        </View>
     
    );
}

const styles = StyleSheet.create({
    container:{
         flexDirection:'column',
         gap:2,
         borderRadius:8,
         
         alignItems:'center',
         justifyContent:'center',
         padding:20,
         backgroundColor: '#FFFFFF',
         width:'60%',
         elevation:5
         
    },
     containerfollow: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
    width:'100%',
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2, 
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
})

export default Userminiprofile;
