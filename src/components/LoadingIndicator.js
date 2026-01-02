import React from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { COLORS } from '../utils/constants';
import Icon from './icons/IconManager';
import { iconTypes } from './icons/IconManager';

const LoadingIndicator = ({ size = 'large', color = COLORS.primary, message = 'Loading...' }) => {
  return (
    <View style={globalStyles.loadingContainer}>
      <ActivityIndicator size={size} color={color} />
      <Icon 
        type={iconTypes.loading.type} 
        name={iconTypes.loading.name} 
        size={40} 
        color={color}
        style={{ marginTop: 10 }}
      />
      <Text style={{ marginTop: 10, color: COLORS.textLight }}>{message}</Text>
    </View>
  );
};

export default LoadingIndicator;