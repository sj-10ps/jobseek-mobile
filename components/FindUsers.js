import React, { useState, useEffect, useCallback } from 'react';
import { StyleSheet, View, TextInput, FlatList, Text, Image, Pressable } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchallusers } from '../redux/fetchallusercompanies';
import { IP } from '../Ip';
import { useFocusEffect, useNavigation } from '@react-navigation/native';



const FindUsers = () => {
  const [search, setSearch] = useState('');
  const [filteredUsers, setFilteredUsers] = useState([]);
  const navigation=useNavigation().navigate
  
  const {userloading,usersuccess,userdata}=useSelector(state=>state.fetchallusers)
  const dispatch=useDispatch()


  useFocusEffect(
    useCallback(()=>{
       if(search!==''){
        dispatch(fetchallusers(search))

    }
    },[dispatch,search])
  )







  useEffect(()=>{
        setFilteredUsers(userdata)
  },[usersuccess,userdata])



  const renderUser = ({ item }) => { 
    

          if(item.type==="user"){
         return(
    
    <Pressable onPress={()=>navigation('viewuser',{otheruserid:item._id,otherlogid:item.login})}>
    <View style={styles.userContainer} >
      <Image source={{ uri: `${IP}/media/profile/${item.image}` }} style={styles.avatar} />
      <View>
        <Text style={styles.name}>{item.firstname} {item.lastname}</Text>
        <Text style={styles.title}>{item.professionaltitle}</Text>
      </View>
    </View>
    </Pressable>
      );

    }else{
          return(
            <Pressable onPress={()=>navigation('viewcompany',{comid:item._id,comlogid:item.login})}>
            <View style={styles.userContainer}>
      <Image source={{uri: `${IP}/media/profile/${item.logo}`  }} style={styles.avatar} />
      <View>
        <Text style={styles.name}>{item.name} </Text>
       
      </View>
    </View>
    </Pressable>

          )
    }

    }
  
    
   

  

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchBar}
        placeholder="Search users..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredUsers}
        keyExtractor={item => item._id}
        renderItem={renderUser}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  searchBar: {
    height: 40,
    borderColor: '#aaa',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  userContainer: {
    flexDirection: 'row',
    marginVertical: 8,
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  title: {
    color: '#555',
  },
});

export default FindUsers;
