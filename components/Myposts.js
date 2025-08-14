  import React, { useEffect, useState } from 'react';
  import { StyleSheet, View,Text ,FlatList,Image} from 'react-native';
  import { useDispatch, useSelector } from 'react-redux';

  import AsyncStorage from '@react-native-async-storage/async-storage';
  import { IP } from '../Ip';
  import updatelikereducer, { updatelike } from '../redux/Updatelikeslice';
  import Comments from './Comments';
import { fetchallposts } from '../redux/fetchposts';




  const Myposts = () => {
    const {postloading,postsuccess,postdata}=useSelector(state=>state.fetchpost)
    const [commentview,setCommentview]=useState(false)
    const [COMpostid,setCOMpostid]=useState(null)


    const dispatch=useDispatch()
    const [likecount,setcount]=useState({})
    const [likestatus,setstatus]=useState({})
    const {logid}=useSelector(state=>state.logid)
    


    useEffect(()=>{
        dispatch(fetchallposts(logid))

    },[dispatch,logid])

    useEffect(()=>{
    
        const initiallikes={}
      const initialstatus={}
      if(postsuccess){
        postdata.forEach((item)=>{
        initiallikes[item._id]=item.likes ||0
        initialstatus[item._id]=item.likedby.includes(logid)
        })
        setcount(initiallikes)
        setstatus(initialstatus)
      }
    
    },[logid])

    const togglelike=(postid)=>{
        const likedstatus=likestatus[postid]
        setstatus((prev)=>({...prev,[postid]:!likedstatus}))
        setcount((prev)=>({...prev,[postid]:likedstatus?prev[postid]-1:prev[postid]+1}))
        dispatch(updatelike({postid,logid,isliked:!likedstatus}))
    }

  const renderItem = ({ item }) => {
    return (
      <View style={styles.card}>
    
        {item.media ? (
          <Image source={{ uri: `${IP}/media/post/${item.media}` }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.placeholder]}>
            <Text style={{ color: '#999' }}>No Image</Text>
          </View>
        )}

      
        <Text style={styles.description} numberOfLines={2}>
          {item.description || 'No description'}
        </Text>


      <View style={{flexDirection:'row',justifyContent:'space-between'}}>
        <Text style={styles.likes} onPress={()=>togglelike(item._id)}>{likestatus[item._id]?'❤️':'🤍'} {likecount[item._id] || 0} Likes</Text>
        <Text onPress={()=>{setCommentview(true);setCOMpostid(item._id)}}>💬</Text>
      </View>
      
      </View>
    );
  };



      return (
      
          <View style={styles.container}>
            {postloading&&<Text>loading posts....</Text>}
              {commentview?
              (
              <>
             <View>
              <Comments postid={COMpostid} onback={()=>setCommentview(false)}/>
                </View>
                 </>
                )
              :
              (
                <>
                <Text style={{textAlign:'center',fontSize:20}}>My Posts</Text>
              <FlatList data={postdata} renderItem={renderItem} keyExtractor={item=>item._id} contentContainerStyle={{paddingBottom:20}}/>
              </>
              )
            
            }
              
              
          </View>

      );
    
  }

  const styles = StyleSheet.create({
      container:{
          padding:10,
          flexDirection:'column',
          
        
      },
      card: {
      backgroundColor: 'white',
      marginVertical: 8,
      marginHorizontal: 10,
      borderRadius: 12,
      padding: 10,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 3,
    },
    image: {
      width: '100%',
      height: 150,
      borderRadius: 10,
      marginBottom: 10,
      resizeMode: 'contain',
    },
    placeholder: {
      backgroundColor: '#eee',
      justifyContent: 'center',
      alignItems: 'center',
    },
    description: {
      fontSize: 16,
      color: '#333',
      marginBottom: 6,
    },
    likes: {
      fontSize: 14,
      color: '#888',
    },
  })

  export default Myposts;
