import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Userminiprofile from './Userminiprofile';
import Uploadpost from './Uploadpost';
import Myposts from './Myposts';

const Userhome = () => {
    return (
        <View style={styles.container}>
           <View style={styles.profileupload}>
            <Userminiprofile/>
            <Uploadpost/>
          
           </View>
           <View style={{flex:1}}>
            <Myposts/>
           </View>
             
           <View>

           </View>
        </View>
    );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    flexDirection:'column',
    gap:5,
    padding:10
  },
  profileupload:{
    flexDirection:'row',
    margin:2,
    justifyContent:'space-between'
  }
})

export default Userhome;
