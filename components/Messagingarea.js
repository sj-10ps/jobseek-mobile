import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View ,ScrollView,TextInput,TouchableOpacity,KeyboardAvoidingView,Platform,Keyboard} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchmessages, uploadmessages } from '../redux/messages';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import socket from './Socket';


const Messagingarea = ({route}) => {
    const {name,receiverId}=route.params
      const [messages, setMessages] = useState([]);
      const[message,setMessage]=useState('')
      const {logid}=useSelector(state=>state.logid)
      const {fetchloading,fetchsuccess,messagedata}=useSelector(state=>state.messages)
      const dispatch=useDispatch()
      const scrollViewref=useRef(null)
      useEffect(()=>{
        if(scrollViewref.current){
            scrollViewref.current.scrollToEnd({animated:true})
        }
      },[messages])

      useEffect(()=>{
        
       dispatch(fetchmessages({senderId:logid,receiverId:receiverId}))
       
      },[logid,receiverId,name])

      useEffect(()=>{
       setMessages(messagedata)
      
      },[fetchsuccess,messagedata])

      useEffect(()=>{
         if(logid){
            socket.emit("register",logid)
         }
         socket.on("receive_message",(data)=>{
            if(data.receiverId===logid){
                setMessages((prev)=>[...prev,data])
            }
         })

         return ()=>{
            socket.off("receive_message")
         }
      },[logid,receiverId])

      const handlemessageupload=async()=>{
        if(message.trim()==="") return;
        
         const messageData={
            senderId:logid,
            receiverId:receiverId,
            text:message
         }
         
         socket.emit("send_message",messageData)
         await dispatch(uploadmessages(messageData))
         setMessages((prev=>[...prev,messageData]))
         setMessage('')
      }


      if(fetchloading){
        return(
              <Text style={styles.nameText}>Loading messages....</Text>
        )
      }

     return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS==="ios"?"padding":'height'} keyboardVerticalOffset={Platform.OS==="ios"?"90":"70"} >

      <View style={styles.nameBar}>
        <Text style={styles.nameText}>{name}</Text>
      </View>

      <KeyboardAwareScrollView style={styles.chatArea} keyboardShouldPersistTaps="handled" ref={scrollViewref}>
        {messages.map((msg) => 
        
        msg.senderId===logid?
        (
          <Text key={msg._id} style={styles.messageText1} >
            {msg.text}
          </Text>
        ):
         (
          <Text key={msg._id} style={styles.messageText2}>
            {msg.text}
          </Text>
        )
        
        
        )}
      </KeyboardAwareScrollView>

      <View style={styles.inputContainer} >
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={message}
          onChangeText={setMessage}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handlemessageupload} >
          <Text style={styles.sendText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  nameBar: {
    height: 50,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  nameText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  chatArea: {
    flex: 1,
    padding: 10,
  },
  messageText1: {
    fontSize: 16,
    marginBottom: 8,
    alignSelf:'flex-end',
    backgroundColor:'lightblue',
    padding:5,
    borderRadius:8,
    maxWidth: '70%', 
  },
  messageText2: {
    fontSize: 16,
    marginBottom: 8,
    alignSelf:'flex-start',
    backgroundColor:'lightblue',
    padding:5,
    borderRadius:8
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 8,
    borderTopWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f9f9f9',
  },
  input: {
    flex: 1,
    height: 40,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 12,
  },
  sendButton: {
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginLeft: 8,
    borderRadius: 20,
  },
  sendText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default Messagingarea;
