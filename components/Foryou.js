import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Animated
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { fetcheveryposts, fetchfollowedposts } from '../redux/Community';
import { updatelike } from '../redux/Updatelikeslice';
import { IP } from '../Ip';
import Comments from './Comments';
import { Ionicons } from '@expo/vector-icons';

const Foryou = () => {
  const { followedpostsloading, followedpostssuccess, followedposts } = useSelector(state => state.community);
  const { logid } = useSelector(state => state.logid);

  const [commentview, setCommentview] = useState(false);
  const [COMpostid, setCOMpostid] = useState(null);

  const [likecount, setcount] = useState({});
  const [likestatus, setstatus] = useState({});
  
  

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchfollowedposts(logid));
  }, [dispatch, logid]);

  useEffect(() => {
    const initiallikes = {};
    const initialstatus = {};
    if (followedpostssuccess) {
      followedposts.forEach((item) => {
        initiallikes[item._id] = item.likes || 0;
        initialstatus[item._id] = item.likedby.includes(logid);
      });
      setcount(initiallikes);
      setstatus(initialstatus);

      
    }
  }, [logid, followedpostssuccess]);

  const togglelike = (postid) => {
    const likedstatus = likestatus[postid];
    setstatus((prev) => ({ ...prev, [postid]: !likedstatus }));
    setcount((prev) => ({
      ...prev,
      [postid]: likedstatus ? prev[postid] - 1 : prev[postid] + 1
    }));
    dispatch(updatelike({ postid, logid, isliked: !likedstatus }));
  };

  const renderItem = ({ item }) => {
    const isUser = item.logindetails.usertype === 'user';

    return (
      <View style={styles.card}>
        {/* Header */}
        <View style={styles.header}>
          {isUser ? (
            <Image
              // source={{ uri: `${IP}/media/profile/${item.userdetails.image}` }}
               source={{ uri: `${item.userdetails.image}` }}
              style={styles.avatar}
            />
          ) : (
            <Image
              source={{ uri: `${item.companydetails.logo}` }}
              style={styles.avatar}
            />
          )}
          <Text style={styles.username}>
            {isUser
              ? `${item.userdetails.firstname} ${item.userdetails.lastname || ''}`
              : item.companydetails.name || 'Unknown Company'}
          </Text>
        </View>

        {/* Media */}
        {item.media ? (
          <Image source={{ uri: `${item.media}` }} style={styles.image} />
        ) : (
          <View style={[styles.image, styles.placeholder]}>
            <Text style={{ color: '#999' }}>No Image</Text>
          </View>
        )}

        {/* Description */}
        <Text style={styles.description} numberOfLines={2}>
          {item.description || 'No description'}
        </Text>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity onPress={() => togglelike(item._id)} style={styles.actionButton}>
            <Ionicons
              name={likestatus[item._id] ? 'heart' : 'heart-outline'}
              size={20}
              color={likestatus[item._id] ? 'red' : 'gray'}
            />
            <Text style={styles.actionText}>{likecount[item._id] || 0}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setCommentview(true);
              setCOMpostid(item._id);
            }}
            style={styles.actionButton}
          >
            <Ionicons name="chatbubble-outline" size={20} color="gray" />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {followedpostsloading && (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 20 }} />
      )}
      {commentview ? (
        <Comments postid={COMpostid} onback={() => setCommentview(false)} />
      ) : (
        <FlatList
          data={followedposts}
          renderItem={renderItem}
          keyExtractor={(item) => item._id}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    flexDirection: 'column',
    flex: 1,
    backgroundColor: '#f8f9fa'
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
    elevation: 3
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 8
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: 'cover'
  },
  placeholder: {
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center'
  },
  description: {
    fontSize: 16,
    color: '#333',
    marginBottom: 6
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 15
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  actionText: {
    marginLeft: 4,
    fontSize: 14,
    color: '#888'
  }
});

export default Foryou;
