import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, Linking, Image ,Button} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetchcompany } from '../redux/fetchcompany';
import { IP } from '../Ip';
import { checkfollow } from '../redux/checkfollowstatus';
import { followunfollow } from '../redux/Followunfollow';

const Viewcompany = ({ route }) => {
  const { comlogid,comid } = route.params;
  const dispatch = useDispatch();
  const {logid}=useSelector(state=>state.logid)

  const { companyloading, companysuccess, companydata } = useSelector(state => state.fetchcompany);
   const {followloading,followdata}=useSelector(state=>state.checkfollow)
        const {changeloading}=useSelector(state=>state.followunfollow)

  useEffect(() => {
    dispatch(fetchcompany(comid));
  }, [comid, dispatch]);

    useEffect(()=>{
          dispatch(checkfollow({followingid:comlogid,followerid:logid}))
      },[dispatch,comlogid])

  if (companyloading) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Loading profile...</Text>
      </View>
    );
  }

  if (!companysuccess || !companydata) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Failed to load company data.</Text>
      </View>
    );
  }

  const {
    name,
    email,
    phone,
    district,
    state,
    location,
    industry,
    website,
    logo,
    linkedin,
    registeredat,
    approvedat,
    updatedat,
    status,
    description,
  } = companydata;

  const openLink = (url) => {
    if (url) Linking.openURL(url);
  };

  const handlefollow=async()=>{
      await dispatch(followunfollow({followingid:comlogid,followerid:logid}));
      dispatch(checkfollow({followingid:comlogid,followerid:logid}))
  
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20 }}>
      {logo ? (
        <Image source={{ uri: `${IP}/media/profile/${logo}` }} style={styles.logo} resizeMode="cover" />
      ) : null}

      <Text style={styles.title}>{name}</Text>
       {followdata!==null?<Button title='unfollow' onPress={handlefollow} disabled={followloading||changeloading} ></Button>:<Button title='follow' onPress={handlefollow}  disabled={followloading||changeloading}></Button>}
    

      {/* Contact Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Contact Info</Text>
        <Text>Email: <Text style={styles.link} onPress={() => openLink(`mailto:${email}`)}>{email || '-'}</Text></Text>
        <Text>Phone: <Text style={styles.link} onPress={() => openLink(`tel:${phone}`)}>{phone || '-'}</Text></Text>
      </View>

      {/* Location Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Location</Text>
        <Text>District: {district || '-'}</Text>
        <Text>State: {state || '-'}</Text>
        <Text>Location: {location || '-'}</Text>
      </View>

      {/* Industry & Description Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Industry & Description</Text>
        <Text>Industry: {industry || '-'}</Text>
        <Text style={{ marginTop: 6 }}>{description || 'No description provided.'}</Text>
      </View>

      {/* Links Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Links</Text>
        {website ? (
          <Text style={styles.link} onPress={() => openLink(website)}>🌐 Website</Text>
        ) : (
          <Text style={styles.muted}>No Website Provided</Text>
        )}
        {linkedin ? (
          <Text style={styles.link} onPress={() => openLink(linkedin)}>🔗 LinkedIn</Text>
        ) : (
          <Text style={styles.muted}>No LinkedIn Profile</Text>
        )}
      </View>

      {/* Dates Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Important Dates</Text>
        <Text>Registered At: {registeredat ? new Date(registeredat).toLocaleDateString() : '-'}</Text>
        <Text>Approved At: {approvedat ? new Date(approvedat).toLocaleDateString() : 'Not approved yet'}</Text>
        <Text>Last Updated: {updatedat ? new Date(updatedat).toLocaleDateString() : '-'}</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f8fa',
  },
  center: {
    flex:1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    fontSize: 16,
    color: '#777',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
    color: '#222',
  },
  status: {
    textAlign: 'center',
    fontWeight: '700',
    marginBottom: 20,
    letterSpacing: 1,
  },
  approved: {
    color: '#4caf50',
  },
  pending: {
    color: '#f57c00',
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    marginBottom: 10,
    fontWeight: '600',
    color: '#333',
  },
  link: {
    color: '#1e88e5',
    textDecorationLine: 'underline',
    marginTop: 4,
  },
  muted: {
    color: '#999',
    fontStyle: 'italic',
    marginTop: 4,
  },
});

export default Viewcompany;
