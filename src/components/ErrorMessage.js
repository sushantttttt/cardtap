import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { globalStyles } from '../styles/globalStyles';
import { COLORS } from '../utils/constants';
import Icon from './icons/IconManager';
import { iconTypes } from './icons/IconManager';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <View style={globalStyles.errorContainer}>
      <Icon 
        type={iconTypes.error.type} 
        name={iconTypes.error.name} 
        size={50} 
        color={COLORS.error}
      />
      <Text style={globalStyles.errorText}>{message}</Text>
      {onRetry && (
        <TouchableOpacity
          style={{
            marginTop: 20,
            backgroundColor: COLORS.primary,
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 5,
            flexDirection: 'row',
            alignItems: 'center',
          }}
          onPress={onRetry}
        >
          <Icon 
            type={iconTypes.refresh.type} 
            name={iconTypes.refresh.name} 
            size={20} 
            color={COLORS.onPrimary}
            style={{ marginRight: 8 }}
          />
          <Text style={{ color: COLORS.onPrimary, fontWeight: 'bold' }}>Retry</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default ErrorMessage;