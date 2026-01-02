import React from 'react';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

export const Icons = {
  MaterialIcons,
  MaterialCommunityIcons,
};

export const Icon = ({ type, name, size = 24, color = '#000', style }) => {
  const IconComponent = Icons[type];
  
  if (!IconComponent) {
    console.warn(`Icon type '${type}' not supported`);
    return null;
  }
  
  return <IconComponent name={name} size={size} color={color} style={style} />;
};

// Predefined icons for common use cases
export const iconTypes = {
  user: { type: 'MaterialIcons', name: 'person' },
  back: { type: 'MaterialIcons', name: 'arrow-back' },
  refresh: { type: 'MaterialIcons', name: 'refresh' },
  error: { type: 'MaterialIcons', name: 'error' },
  info: { type: 'MaterialIcons', name: 'info' },
  home: { type: 'MaterialIcons', name: 'home' },
  list: { type: 'MaterialIcons', name: 'list' },
  card: { type: 'MaterialCommunityIcons', name: 'card-text' },
  loading: { type: 'MaterialIcons', name: 'hourglass-empty' },
};

export default Icon;