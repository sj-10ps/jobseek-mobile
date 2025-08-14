import React, { useEffect, useState } from 'react';
import { Button, StyleSheet, View ,Text,FlatList,Image, Pressable} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { followcountdata } from '../redux/followercountdata';
import { IP } from '../Ip';
import { useNavigation } from '@react-navigation/native';


const Friends = () => {
    const [follower,setfollower]=useState('follower')
    const {logid}=useSelector(state=>state.logid)
    const {followcountloading,followcountsuccess,followerdata,followingdata}=useSelector(state=>state.followcountdata)
    
    const dispatch=useDispatch()
    const navigate=useNavigation().navigate
    useEffect(()=>{
      dispatch(followcountdata(logid))
    },[logid])

    const renderitem=({item})=>{
        if(item.type==="user"){
               return(
                <Pressable onPress={()=>navigate(`viewuser`,{otherlogid:item.data.logid,otheruserid:item.data.id})}>
            <View style={styles.renderitemcontainer}>
              <Image style={styles.renderitemimage} source={{uri:`${IP}/media/profile/${item.data.image}`}}></Image>
              <Text style={{fontSize:17,fontWeight:'bold'}}>{item.data.firstname} {item.data.lastname}</Text>
            </View>
            </Pressable>
        )

        }else{
            return(
                 <Pressable onPress={()=>navigate(`viewcompany`,{comlogid:item.data.logid,comid:item.data.id})}>
                <View style={styles.renderitemcontainer}>
              <Image style={styles.renderitemimage} source={{uri:`${IP}/media/profile/${item.data.logo}`}}></Image>
              <Text style={{fontSize:17,fontWeight:'bold'}}>{item.data.name}</Text>
            </View>
            </Pressable>

            )
        }
        
     
    }

    return (
        <View style={styles.container}>
            <View style={styles.buttons}>
            <Button title='Follower'  onPress={()=>setfollower('follower')} disabled={follower==="follower"}></Button>
            <Button title='Following' onPress={()=>setfollower('following')} disabled={follower==="following"}></Button>
            </View>
            {followcountloading&&<Text>loading data.....</Text>}
           
            {follower==="follower"&& <FlatList data={followerdata} renderItem={renderitem} keyExtractor={(item)=>item.data._id} ItemSeparatorComponent={()=>(<View style={{}}></View>)}></FlatList> }
             {follower==="following"&& <FlatList data={followingdata} renderItem={renderitem} keyExtractor={(item)=>item.data._id}></FlatList>}
            
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        padding:10,
        flexDirection:'column',
        gap:2,
        flex:1
    },
    buttons:{
        flexDirection:'row',
        gap:5,
        justifyContent:'center',
        marginBottom:20

    },
    renderitemcontainer:{
        flexDirection:'row',
        padding:10,
        gap:10,
       
        marginBottom:4,
        borderRadius:8,
      
        
    },
    renderitemimage:{
        height:60,
        width:60,
        borderRadius:50,
        resizeMode:'contain'
    }
})

export default Friends;
