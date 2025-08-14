import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, FlatList, Image, ActivityIndicator, Button } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchapplied, fetchjobs } from "../redux/fetchjobs";
import { IP } from "../Ip";
import { applyjob } from "../redux/Applyjob";

const Appliedjobs = () => {
    const {appliedjobsdata,appliedloading,appliedsuccess}=useSelector(state=>state.fetchjobs)
    const {userid}=useSelector(state=>state.logid)
  
    const dispatch=useDispatch()


  useEffect(()=>{
    dispatch(fetchapplied(userid))
  },[dispatch,userid])



  const renderJob = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image
          source={{ uri: `${IP}/media/profile/${item.job.company.logo}` || "" }}
          style={styles.logo}
        />
   
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{item.job.title}</Text>
          <Text style={styles.companyName}>{item.job.company?.name}</Text>
          <Text style={styles.email}>{item.job.company?.email}</Text>
       
            <Button title={item.status} color={'red'} ></Button>
        </View>
      </View>

      <View style={styles.row}>
        <Ionicons name="briefcase-outline" size={16} color="gray" />
        <Text style={styles.detail}>{item.job.jobtype}</Text>
      </View>

      <View style={styles.row}>
        <Ionicons name="cash-outline" size={16} color="gray" />
        <Text style={styles.detail}>{item.job.salaryrange}</Text>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {item.job.description}
      </Text>
    </View>
  );

  if (appliedloading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="tomato" />
      </View>
    );
  }

  return (
    <FlatList
      data={appliedjobsdata}
      keyExtractor={(item) => item._id}
      renderItem={renderJob}
      contentContainerStyle={{ paddingBottom: 10 }}
    />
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
});

export default Appliedjobs;
