import React, { useEffect } from 'react';
import { StyleSheet, View,Text } from 'react-native';
import Template1 from '../assets/templates/Template';

import { useDispatch, useSelector } from 'react-redux';
import  {fetchuserdetails}  from '../redux/userdetailsslice';


const Resumepreview = ({route}) => {
    const {templateid}=route.params
    const {userid}=useSelector(state=>state.logid)
    const {loading,success,profiledata,certificatedata,educationdata,experiencedata,skillsdata}=useSelector(state=>state.userdetails)
    const dispatch=useDispatch()
    useEffect(()=>{
        dispatch(fetchuserdetails(userid))
    },[userid])
   
    if(loading){
        return(
            <View>
                <Text>Loading Details</Text>
            </View>
        )
    }
    
    return (
        <View>
             <Template1 profiledata={profiledata} skillsdata={skillsdata} certificatedata={certificatedata} educationdata={educationdata} experiencedata={experiencedata}  templateid={templateid}/>
             
           
        </View>
    );
}

const styles = StyleSheet.create({})

export default Resumepreview;
