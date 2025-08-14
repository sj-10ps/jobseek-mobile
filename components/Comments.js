import React, { useEffect, useState } from 'react';
import { StyleSheet, View, TextInput, Text, FlatList, Image, Button } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchcomment, uploadcomment } from '../redux/Commentslice';
import { IP } from '../Ip';

const Comments = ({postid,onback}) => {
  const [comment, setComment] = useState('');
  const {logid}=useSelector(state=>state.logid)
  const {uploadsuccess}=useSelector(state=>state.comment)
  const [refresh,setrefresh]=useState(false)

  const dispatch=useDispatch()
  const {commentloading,commentdata}=useSelector(state=>state.comment)

  useEffect(()=>{
    dispatch(fetchcomment(postid))
  },[postid,refresh])
 
  const handleupload=()=>{
     dispatch(uploadcomment({logid,comment,postid}))
     setrefresh((prev)=>!prev)
  }
  

  const renderItem = ({ item }) => (
    <View style={styles.commentCard}>
      <Image source={{ uri:`${IP}/media/profile/${item.authorImage}` }} style={styles.avatar} />
      <View style={styles.commentContent}>
        <Text style={styles.name}>{item.authorName}</Text>
        <Text style={styles.comment}>{item.comment}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
     
      {/* Search Bar */}
      <View style={styles.goBack}>
      <Text onPress={onback} >⬅️Go Back</Text>
      </View>
      <TextInput
        placeholder="Upload comments..."
        value={comment}
        onChangeText={setComment}
        style={styles.searchInput}
      />
   
      <Button title='Upload Comment' onPress={handleupload}></Button>
      
      {commentloading&&<Text>comments loading....</Text>}

      {/* Comments List */}
      <FlatList
        data={commentdata?commentdata:[]}
        keyExtractor={item => item._id}
        renderItem={renderItem}
         contentContainerStyle={{paddingBottom:20}}
        ListEmptyComponent={<Text style={styles.noComments}>No comments found 💬</Text>
        
      }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height:500,
    padding: 10,
   
  },
  searchInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
    
  
  },
  goBack:{
 backgroundColor:'#ccc',

 marginBottom:2,
 borderRadius:8,
 padding:10
  },

  commentCard: {
    flexDirection: 'row',
    backgroundColor: '#f7f7f7',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    alignItems: 'center',
  },
  avatar: {
    height: 40,
    width: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  commentContent: {
    flex: 1,
  },
  name: {
    fontWeight: 'bold',
  },
  comment: {
    color: '#555',
  },
  noComments: {
    textAlign: 'center',
    marginTop: 20,
    color: '#888',
  },
});

export default Comments;
