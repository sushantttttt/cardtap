import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import Icon from './icons/IconManager';
import { iconTypes } from './icons/IconManager';

const PostCard = React.memo(({ post, onPress }) => {
  return (
    <TouchableOpacity
      style={globalStyles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
        <Icon 
          type={iconTypes.card.type} 
          name={iconTypes.card.name} 
          size={20} 
          color="#6200ee"
          style={{ marginRight: 8 }}
        />
        <Text style={[globalStyles.title, { flex: 1 }]} numberOfLines={2}>
          {post.title}
        </Text>
      </View>
      <Text style={globalStyles.body} numberOfLines={3}>
        {post.body}
      </Text>
      <View style={{ flexDirection: 'row', marginTop: 12, alignItems: 'center' }}>
        <Icon 
          type={iconTypes.user.type} 
          name={iconTypes.user.name} 
          size={16} 
          color="#666"
          style={{ marginRight: 4 }}
        />
        <Text style={{ fontSize: 12, color: '#666' }}>
          User ID: {post.userId} • Post ID: {post.id}
        </Text>
      </View>
    </TouchableOpacity>
  );
});

export default PostCard;