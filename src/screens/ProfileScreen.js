import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StatusBar,
  ScrollView,
} from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import Icon from '../components/icons/IconManager';
import { iconTypes } from '../components/icons/IconManager';

const ProfileScreen = ({ route }) => {
  const { post } = route.params;

  return (
    <SafeAreaView style={globalStyles.profileContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />
      <ScrollView contentContainerStyle={globalStyles.profileContent}>
        <View style={globalStyles.card}>
          <Text style={[globalStyles.title, { marginBottom: 16 }]}>
            {post.title}
          </Text>
          
          <View style={globalStyles.detailRow}>
            <Icon 
              type={iconTypes.user.type} 
              name={iconTypes.user.name} 
              size={20} 
              color="#6200ee"
              style={{ marginRight: 8 }}
            />
            <Text style={globalStyles.detailLabel}>User ID:</Text>
            <Text style={globalStyles.detailValue}>{post.userId}</Text>
          </View>

          <View style={globalStyles.detailRow}>
            <Icon 
              type={iconTypes.info.type} 
              name={iconTypes.info.name} 
              size={20} 
              color="#6200ee"
              style={{ marginRight: 8 }}
            />
            <Text style={globalStyles.detailLabel}>Post ID:</Text>
            <Text style={globalStyles.detailValue}>{post.id}</Text>
          </View>

          <View style={{ marginTop: 24 }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              color: '#333',
              marginBottom: 12,
            }}>
              Content:
            </Text>
            <Text style={globalStyles.body}>
              {post.body}
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;