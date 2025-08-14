import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, FlatList, Image, ActivityIndicator, Button } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchapplied, fetchjobs } from "../redux/fetchjobs";
import { IP } from "../Ip";
import { applyjob } from "../redux/Applyjob";
import { TextInput } from "react-native-gesture-handler";

const Alljobs = () => {
    const {alljobloading,alljobsuccess,alljobdata,appliedjobsdata,appliedloading,appliedsuccess}=useSelector(state=>state.fetchjobs)
    const {userid}=useSelector(state=>state.logid)
    const [appliedids,setappliedids]=useState([])
    const dispatch=useDispatch()
    const [refresh,setrefresh]=useState(false)
    const [search,setsearch]=useState()
  
    const [filteredjobs,setfilteredjobs]=useState([])
   
  useEffect(() => {
      dispatch(fetchjobs())
  }, [dispatch]);

  useEffect(()=>{
      if(alljobdata){
       
          setfilteredjobs(alljobdata)
      }
          
  },[alljobdata])

  useEffect(()=>{
    dispatch(fetchapplied(userid))
  },[dispatch,userid,refresh])

  

useEffect(() => {
  if (appliedsuccess) {
    const jobids = appliedjobsdata.map(data => data.job._id);
    setappliedids(jobids);
   
  }
}, [appliedsuccess, appliedjobsdata]);


const handleapply=async(type,jobid)=>{
  await dispatch(applyjob({userid,type,jobid}))
  setrefresh(prev=>!prev)
}

const handlesearch=(text)=>{
   setsearch(text)
   const searcheddata=alljobdata.filter(job=>job.title.startsWith(text))
   setfilteredjobs(searcheddata)
}


  const renderJob = ({ item }) => (

    <View style={styles.card}>
      <View style={styles.header}>
        <Image
          source={{ uri: `${IP}/media/profile/${item.company.logo}` || "" }}
          style={styles.logo}
        />
   
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.companyName}>{item.company?.name}</Text>
          <Text style={styles.email}>{item.company?.email}</Text>
       
             {appliedids.includes(item._id)?<Button title="already applied" disabled></Button>:(<View style={{flexDirection:'column',gap:5}}><Button title="apply With Default resume" onPress={()=>handleapply("default",item._id)}></Button><Button title="apply with generated resume" onPress={()=>handleapply("custom",item._id)}></Button></View>)}
        </View>
      </View>

      <View style={styles.row}>
        <Ionicons name="briefcase-outline" size={16} color="gray" />
        <Text style={styles.detail}>{item.jobtype}</Text>
      </View>

      <View style={styles.row}>
        <Ionicons name="cash-outline" size={16} color="gray" />
        <Text style={styles.detail}>{item.salaryrange}</Text>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {item.description}
      </Text>
    </View>
  );

  if (alljobloading||appliedloading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="tomato" />
      </View>
    );
  }

  return (
    <View>
        <View style={{flexDirection:'row',alignItems:2,backgroundColor:'white',margin:10,padding:5,borderRadius:8,gap:5}}>
         <Ionicons name="search" size={20} color="gray" style={{ marginRight: 8 ,marginTop:10}} />
      <TextInput
        placeholder="Search jobs..."
        placeholderTextColor="#999"
        style={styles.input}
        value={search}
        onChangeText={handlesearch}
      />
      </View>
    <FlatList
      data={filteredjobs}
      keyExtractor={(item) => item._id}
      renderItem={renderJob}
      contentContainerStyle={{ padding: 10 }}
    />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    marginBottom: 8,
  },
  logo: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  companyName: {
    fontSize: 14,
    color: "gray",
  },
  email: {
    fontSize: 12,
    color: "gray",
    marginBottom:2
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  detail: {
    marginLeft: 5,
    fontSize: 14,
    color: "#555",
  },
  description: {
    fontSize: 14,
    marginTop: 8,
    color: "#333",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    width:"100%",
    fontSize: 16,
  },
});

export default Alljobs;
