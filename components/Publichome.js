import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import LoginForm from './Loginform';

const Publichome = () => {
    return (
         <View style={styles.container}>
          
            <View style={styles.form}>
                <LoginForm/>

            </View>
                  
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
      
        flexDirection:'column',
        justifyContent:'center',
        alignItems:'center',
        flex:1
    },
    heading:{
        fontWeight:'bold',
        fontSize:20
    },
    form:{
      
        backgroundColor:'white',
        borderRadius:8,
        width:'80%',
        elevation:5,
        shadowColor:'blue'

    }
})

export default Publichome;
