import React, { useEffect } from 'react';
import { StyleSheet, View,FlatList,Image,Text ,TouchableOpacity} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchmessagingusers } from '../redux/Messagingusers';
import icon from '../assets/icon.png'
import { IP } from '../Ip';
import { useNavigation } from '@react-navigation/native';

const Messaging = () => {
    const dispatch=useDispatch()
    const {logid}=useSelector(state=>state.logid)
    const {fetchmessagingusersloading,fetchmessaginguserssuccess,fetchmessagingusersdata}=useSelector(state=>state.fetchmessagingusers)
    const navigator=useNavigation().navigate
    useEffect(()=>{
      dispatch(fetchmessagingusers(logid))
    },[logid])


    

     const renderItem = ({ item }) =>  {
        if(item.usertype==="user"){

    
        
        return(
    <TouchableOpacity style={styles.userItem}  onPress={()=>navigator('messagingarea',{name:item.userdetails.firstname,receiverId:item._id})}>
      <Image source={item.userdetails.image?{uri:`${IP}/media/profile/${item.userdetails.image}`}:icon} style={styles.profileImage} />
      <Text style={styles.userName}>{item.userdetails?.firstname} {item.userdetails?.lastname}</Text>
    </TouchableOpacity>
  )    }else{
    return(
         <TouchableOpacity style={styles.userItem}  onPress={()=>navigator('messagingarea',{name:item.companydetails.name,receiverId:item._id})}>
       <Image source={item.companydetails.logo?{uri:`${IP}/media/profile/${item.companydetails.logo}`}:icon} style={styles.profileImage} />
      <Text style={styles.userName}>{item.companydetails.name}</Text>
    </TouchableOpacity>

    )
  }};

  if(fetchmessagingusersloading){
     return(
        <Text>loading details...</Text>
     )
  }

     return (
    <View style={styles.container}>
      <FlatList
        data={fetchmessagingusersdata}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  userItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 12,
  },
  userName: {
    fontSize: 16,
    fontWeight: '500',
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 5,
  },
});


export default Messaging;
