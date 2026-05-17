import React from 'react';
import { View, ViewProps, Platform } from 'react-native';

let LinearGradient: React.FC<any>;

try {
  // Try to use the real expo-linear-gradient
  const ExpoLinearGradient = require('expo-linear-gradient').LinearGradient;
  LinearGradient = ExpoLinearGradient;
} catch (e) {
  // Fallback for builders that struggle with expo-linear-gradient's internal JSX
  LinearGradient = ({ colors, style, children, ...props }: any) => (
    <View style={[{ backgroundColor: colors?.[0] || 'transparent' }, style]} {...props}>
      {children}
    </View>
  );
}

export { LinearGradient };
