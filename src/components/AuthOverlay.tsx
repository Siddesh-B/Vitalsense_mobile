import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from 'react-native';
import { MotiView } from 'moti';
import { UserRole } from '../types';
import { User, Activity, ShieldPlus } from 'lucide-react-native';
import { LinearGradient } from './LinearGradientFallback';

const { width } = Dimensions.get('window');

interface AuthOverlayProps {
  onLogin: (role: UserRole) => void;
}

export const AuthOverlay: React.FC<AuthOverlayProps> = ({ onLogin }) => {
  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#1c1917', '#0c0a09']}
        style={StyleSheet.absoluteFill}
      />

      <MotiView
        from={{ opacity: 0, scale: 0.9, translateY: 20 }}
        animate={{ opacity: 1, scale: 1, translateY: 0 }}
        transition={{ type: 'timing', duration: 600 }}
        style={styles.card}
      >
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <ShieldPlus size={32} color="#14b8a6" />
          </View>
          <Text style={styles.title}>VitalSense Neo</Text>
          <Text style={styles.subtitle}>Real-Time Health Monitoring</Text>
        </View>

        <View style={styles.buttonStack}>
          <TouchableOpacity
            onPress={() => onLogin('patient')}
            style={styles.button}
            activeOpacity={0.7}
          >
            <View style={styles.buttonIconContainer}>
              <User size={24} color="#14b8a6" />
            </View>
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>Patient Portal</Text>
              <Text style={styles.buttonDesc}>Monitor your Vital Health Signs</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => onLogin('doctor')}
            style={[styles.button, styles.doctorButton]}
            activeOpacity={0.7}
          >
            <View style={[styles.buttonIconContainer, styles.doctorIconContainer]}>
              <Activity size={24} color="#3b82f6" />
            </View>
            <View style={styles.buttonTextContainer}>
              <Text style={styles.buttonTitle}>Doctor Dashboard</Text>
              <Text style={styles.buttonDesc}>Review patient vitals & Alertness</Text>
            </View>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>
          Simulated Authentication for Technical Preview
        </Text>
      </MotiView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0c0a09',
  },
  card: {
    width: Math.min(width * 0.9, 400),
    padding: 24,
    backgroundColor: '#1c1917',
    borderRadius: 32,
    borderWidth: 1,
    borderColor: '#292524',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: 'rgba(20, 184, 166, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#a8a29e',
    textAlign: 'center',
  },
  buttonStack: {
    gap: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'rgba(41, 37, 36, 0.5)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#292524',
  },
  doctorButton: {
    // Optional: add subtle doctor-specific highlight
  },
  buttonIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(20, 184, 166, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorIconContainer: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
  },
  buttonTextContainer: {
    marginLeft: 16,
    flex: 1,
  },
  buttonTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  buttonDesc: {
    fontSize: 12,
    color: '#78716c',
    marginTop: 2,
  },
  footer: {
    marginTop: 32,
    textAlign: 'center',
    color: '#57534e',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
