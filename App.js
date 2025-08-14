import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Publichome from './components/Publichome';
import Userhome from './components/Userhome';
import Userprofile from './components/Userprofile';
import Customresume from './components/Customresume';
import Resumepreview from './components/Resumepreview';
import FindUsers from './components/FindUsers';
import Viewuser from './components/Viewuser';
import Viewcompany from './components/Viewcompany';
import Friends from './components/Friends';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Alljobs from './components/Alljobs';
import Preferredjobs from './components/Preferredjobs';
import Appliedjobs from './components/Appliedjobs';
import { Ionicons } from '@expo/vector-icons';
import Messaging from './components/Messaging';
import Messagingarea from './components/Messagingarea';

import Foryou from './components/Foryou';
import Allposts from './components/Allposts';
import Registeruser from './components/Registeruser';



const Stack=createNativeStackNavigator()
const Drawer=createDrawerNavigator()
const Tab=createBottomTabNavigator()

export default function App() {
  const [initialState,setinitialstate]=useState(undefined)
  const [loading,setloading]=useState(true)


useEffect(()=>{
  const fetchinitialstate=async()=>{
     const initial=await AsyncStorage.getItem("navigation_component")
     if(initial){
      setinitialstate(JSON.parse(initial))
     }
     setloading(false)
  }
  fetchinitialstate()
},[])

if(loading){
   return (
      <View>
        <ActivityIndicator size="large" />
      </View>
    );
}

//  initialState={initialState ?? undefined}
//   onStateChange={(state) =>
//     AsyncStorage.setItem("navigation_component", JSON.stringify(state))
//   }


  return (
     <NavigationContainer
 
>

      <Stacknavigationcomponent/>
     </NavigationContainer>
  );
}


const Stacknavigationcomponent=()=>{
  return(
      <Stack.Navigator>
        <Stack.Screen name='publichome' component={Publichome} options={{title:'Jobseek'}}/>
        <Stack.Screen name='userdrawer' component={Drawernavigationcomponent} options={{headerShown:false}}/>
        <Stack.Screen name='resumepreview' component={Resumepreview} />
         <Stack.Screen name='viewuser' component={Viewuser} />
           <Stack.Screen name='viewcompany' component={Viewcompany} />
            <Stack.Screen name='friends' component={Friends} />
             <Stack.Screen name='messagingarea' component={Messagingarea} />
              <Stack.Screen name='register' component={Registeruser} />

      </Stack.Navigator>
  )
}

const Drawernavigationcomponent=()=>{
  return(
   <Drawer.Navigator>
    <Drawer.Screen name='home' component={Userhome}/>
    <Drawer.Screen name='profile' component={Userprofile}/>
    <Drawer.Screen name='Generate Custom Resume' component={Customresume}/>
     <Drawer.Screen name='View Users' component={FindUsers}/>
     <Drawer.Screen name='view jobs' component={Jobnavigationcomponent}/>
      <Drawer.Screen name='messaging' component={Messaging}/>
        <Drawer.Screen name='community' component={Communitytabcomponent}/>
     

   </Drawer.Navigator>
   )
}

const Jobnavigationcomponent=()=>{
 return(
  <Tab.Navigator screenOptions={({route})=>({
    tabBarIcon:({color,size})=>{
      let iconname;
      if(route.name=="Alljobs"){
        iconname='briefcase-outline'
      }else if(route.name==="Preferredjobs"){
        iconname='star-outline'
      }else{
        iconname='document-text-outline'
      }
      return <Ionicons name={iconname} color={color} size={size}></Ionicons>
    },
    tabBarActiveTintColor:'tomato',
    tabBarInactiveTintColor:'gray',
    headerShown:false,
    tabBarStyle:{
      marginBottom:2,
      
    }
  })}>
    <Tab.Screen name='Alljobs' component={Alljobs}></Tab.Screen>
    <Tab.Screen name='Preferredjobs' component={Preferredjobs}></Tab.Screen>
    <Tab.Screen name='Appliedjobs' component={Appliedjobs}></Tab.Screen>
  </Tab.Navigator>
 )
}


const Communitytabcomponent=()=>{
  return(
   <Tab.Navigator screenOptions={
    ({ route })=>({
        tabBarIcon:({color,size})=>{
          let iconname
           if(route.name==="For You"){
            iconname="sparkles"
           }else{
            iconname="home-outline"
           }
           return <Ionicons size={size} color={color} name={iconname}></Ionicons>
        },
        tabBarActiveTintColor:'tomato',
        tabBarInactiveTintColor:'gray',
        animation:'fade',
        headerShown:false
      }
    )
   }>
    <Tab.Screen name='For You' component={Foryou}></Tab.Screen>
    <Tab.Screen name='All Posts' component={Allposts}></Tab.Screen>

   </Tab.Navigator>
   )
}


