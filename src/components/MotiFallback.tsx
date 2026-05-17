import React from 'react';
import { View } from 'react-native';

export const MotiView = ({ children, from, animate, transition, style, ...props }: any) => {
  return (
    <View style={style} {...props}>
      {children}
    </View>
  );
};

export const AnimatePresence = ({ children }: any) => <>{children}</>;
