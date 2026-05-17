import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  Dimensions, 
  TextInput,
  Platform
} from 'react-native';
import { MotiView, AnimatePresence } from 'moti';
import { 
  Heart, 
  Droplets, 
  Thermometer, 
  Zap, 
  Move, 
  AlertTriangle, 
  Navigation,

  Wifi,
  WifiOff,
  User as UserIcon,
  LogOut,
  ChevronDown,
  ChevronUp,
  Activity
} from 'lucide-react-native';
import { HealthData, UserRole, ThingSpeakConfig } from '../types';
import { format } from 'date-fns';
import { LineChart } from './ChartFallback';
import { LinearGradient } from './LinearGradientFallback';
import { useSafeAreaInsets } from './SafeAreaFallback';

const { width } = Dimensions.get('window');

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: React.ReactNode;
  color: string;
  description?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, unit, icon, color, description }) => (
  <TouchableOpacity activeOpacity={0.9} style={styles.statCard}>
    <View style={styles.statHeader}>
      <View style={[styles.statIconContainer, { backgroundColor: color + '1A' }]}>
        {React.cloneElement(icon as React.ReactElement<any>, { color, size: 20 })}
      </View>
      <Text style={styles.statTitle}>{title}</Text>
    </View>
    <View style={styles.statValueRow}>
      <Text style={styles.statValue}>{value}</Text>
      {unit && <Text style={styles.statUnit}>{unit}</Text>}
    </View>
    {description && <Text style={styles.statDesc}>{description}</Text>}
  </TouchableOpacity>
);

interface DashboardProps {
  role: UserRole;
  data: HealthData;
  history: HealthData[];
  config: ThingSpeakConfig;
  onUpdateConfig: (config: Partial<ThingSpeakConfig>) => void;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ 
  role, 
  data, 
  history, 
  config, 
  onUpdateConfig,
  onLogout 
}) => {

  const insets = useSafeAreaInsets();

  const getRiskColor = (score: number) => {
    if (score < 30) return '#14b8a6'; // teal-400
    if (score < 70) return '#fbbf24'; // amber-400
    return '#fb7185'; // rose-400
  };

  const chartData = {
    labels: history.slice(-6).map(h => format(new Date(h.timestamp), 'HH:mm')),
    datasets: [
      {
        data: history.slice(-6).map(h => h.heartRate),
        color: (opacity = 1) => `rgba(251, 113, 133, ${opacity})`, // rose-400
        strokeWidth: 2
      },
      {
        data: history.slice(-6).map(h => h.spo2),
        color: (opacity = 1) => `rgba(96, 165, 250, ${opacity})`, // blue-400
        strokeWidth: 2
      }
    ],
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <LinearGradient colors={['#1c1917', '#0c0a09']} style={StyleSheet.absoluteFill} />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerBrand}>
          <View style={styles.logoBox}>
            <Activity color="#fff" size={24} />
          </View>
          <View>
            <Text style={styles.headerTitle}>VitalSense Neo</Text>
            <View style={styles.headerSubtitleRow}>
              <Text style={styles.headerSubtitleText}>{role.toUpperCase()} PORTAL</Text>
              <View style={styles.dot} />
              <View style={styles.statusRow}>
                {config.isOnline ? (
                  <><Wifi size={10} color="#14b8a6" /><Text style={[styles.statusText, { color: '#14b8a6' }]}>LIVE</Text></>
                ) : (
                  <><WifiOff size={10} color="#78716c" /><Text style={styles.statusText}>SIMULATION</Text></>
                )}
              </View>
            </View>
          </View>
        </View>

        <View style={styles.headerActions}>

          <TouchableOpacity 
            onPress={onLogout}
            style={styles.circleAction}
          >
            <LogOut size={20} color="#fb7185" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>


        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <StatCard 
              title="Heart Rate"
              value={data.heartRate}
              unit="BPM"
              icon={<Heart />}
              color="#fb7185"
              description="Pulse measurement"
            />
            <StatCard 
              title="SpO2"
              value={data.spo2}
              unit="%"
              icon={<Droplets />}
              color="#60a5fa"
              description="Oxygen level"
            />
          </View>
          <View style={styles.statsRow}>
            <StatCard 
              title="Temp"
              value={data.temperature}
              unit="°C"
              icon={<Thermometer />}
              color="#fb923c"
              description="Body Heat"
            />
            <StatCard 
              title="Risk Index"
              value={data.riskScore}
              unit="/100"
              icon={<AlertTriangle />}
              color={getRiskColor(data.riskScore)}
              description="Health score"
            />
          </View>
        </View>

        {/* Chart Section */}
        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <View>
              <Text style={styles.chartTitle}>Telemetry History</Text>
              <Text style={styles.chartSubtitle}>Biometrics over time</Text>
            </View>
            <View style={styles.chartLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#fb7185' }]} />
                <Text style={styles.legendText}>HR</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: '#60a5fa' }]} />
                <Text style={styles.legendText}>O2</Text>
              </View>
            </View>
          </View>
          
          {history.length > 0 && (
            <LineChart
              data={chartData}
              width={width - 80}
              height={220}
              chartConfig={{
                backgroundColor: '#1c1917',
                backgroundGradientFrom: '#1c1917',
                backgroundGradientTo: '#1c1917',
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(120, 113, 108, ${opacity})`,
                style: { borderRadius: 16 },
                propsForDots: { r: "0" }
              }}
              bezier
              style={{ marginVertical: 8, borderRadius: 16 }}
            />
          )}
        </View>

        {/* Action Widgets */}
        <View style={[styles.statsRow, { marginBottom: 20 }]}>
          <View style={[styles.statCard, styles.specialCard]}>
            <View style={styles.statHeader}>
              <View style={[styles.statIconContainer, { backgroundColor: 'rgba(168, 85, 247, 0.1)' }]}>
                <Zap size={20} color="#a855f7" />
              </View>
              <Text style={styles.statTitle}>GSR INDEX</Text>
            </View>
            <Text style={styles.specialValue}>{data.gsr} <Text style={styles.specialUnit}>kΩ</Text></Text>
          </View>

          <View style={[styles.statCard, styles.specialCard]}>
            <View style={styles.statHeader}>
              <View style={[styles.statIconContainer, { backgroundColor: 'rgba(249, 115, 22, 0.1)' }]}>
                <Move size={20} color="#f97316" />
              </View>
              <Text style={styles.statTitle}>MOTION</Text>
            </View>
            <Text style={styles.specialValue}>{data.motionMagnitude.toFixed(2)} <Text style={styles.specialUnit}>G</Text></Text>
          </View>
        </View>

        {/* Location Simulation */}
        <View style={styles.locationCard}>
          <View style={styles.locationHeader}>
            <Navigation size={20} color="#60a5fa" />
            <Text style={styles.locationTitle}>Last Known Location</Text>
          </View>
          <View style={styles.mapMock}>
             <View style={styles.mapGrid} />
             <MotiView 
                from={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ loop: true, duration: 2000 }}
                style={styles.mapPointer} 
              />
              <View style={styles.mapPointerInner} />
              
              <View style={styles.coordsBox}>
                <Text style={styles.coordsLabel}>COORDINATES</Text>
                <Text style={styles.coordsText}>{data.latitude.toFixed(4)}, {data.longitude.toFixed(4)}</Text>
              </View>
          </View>
        </View>

        {/* Doctor Context */}
        {role === 'doctor' && (
          <View style={styles.doctorActions}>
             <Text style={styles.sectionLabel}>Medical Oversight</Text>
             <View style={styles.pList}>
                {[
                  { name: 'John Doe', status: 'Stable', color: '#14b8a6' },
                  { name: 'Sarah Miller', status: 'Obs.', color: '#fbbf24' }
                ].map((p, i) => (
                  <TouchableOpacity key={i} style={styles.pItem}>
                     <View style={styles.pAvatar}>
                        <Text style={styles.pAvatarText}>{p.name[0]}</Text>
                     </View>
                     <View style={styles.pInfo}>
                        <Text style={styles.pName}>{p.name}</Text>
                        <Text style={styles.pStatus}>{p.status}</Text>
                     </View>
                     <View style={[styles.pDot, { backgroundColor: p.color }]} />
                  </TouchableOpacity>
                ))}
             </View>
             <TouchableOpacity style={styles.primaryBtn}>
                <Text style={styles.primaryBtnText}>GENERATE CLINICAL REPORT</Text>
             </TouchableOpacity>
          </View>
        )}
        
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0a09',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#292524',
  },
  headerBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#14b8a6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#fff',
  },
  headerSubtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerSubtitleText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#78716c',
    letterSpacing: 1,
  },
  dot: {
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#444',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#78716c',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  circleAction: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1c1917',
    borderWidth: 1,
    borderColor: '#292524',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContent: {
    padding: 20,
  },
  settingsPanel: {
    backgroundColor: 'rgba(28, 25, 23, 0.5)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#292524',
    padding: 20,
    marginBottom: 20,
    overflow: 'hidden',
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#78716c',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 10,
    color: '#57534e',
    marginBottom: 6,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#0c0a09',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#292524',
    padding: 10,
    color: '#fff',
    fontSize: 14,
  },
  toggleBtn: {
    marginTop: 8,
    backgroundColor: '#292524',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  toggleBtnActive: {
    backgroundColor: '#14b8a6',
  },
  toggleBtnText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#a8a29e',
    letterSpacing: 1,
  },
  toggleBtnTextActive: {
    color: '#042f2e',
  },
  statsGrid: {
    gap: 10,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#1c1917',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#292524',
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#78716c',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -1,
  },
  statUnit: {
    fontSize: 12,
    color: '#78716c',
    fontWeight: '500',
  },
  statDesc: {
    fontSize: 10,
    color: '#57534e',
    marginTop: 4,
  },
  chartCard: {
    backgroundColor: '#1c1917',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#292524',
    marginBottom: 20,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#fff',
  },
  chartSubtitle: {
    fontSize: 11,
    color: '#78716c',
  },
  chartLegend: {
    flexDirection: 'row',
    gap: 8,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#292524',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  legendDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  legendText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#fff',
    textTransform: 'uppercase',
  },
  specialCard: {
    minHeight: 110,
  },
  specialValue: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -1,
  },
  specialUnit: {
    fontSize: 12,
    color: '#78716c',
  },
  locationCard: {
    backgroundColor: '#1c1917',
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: '#292524',
    marginBottom: 20,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  locationTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  mapMock: {
    aspectRatio: 1,
    backgroundColor: '#292524',
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#444',
  },
  mapGrid: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.1,
    // Note: Grid pattern would ideally be an image or repeating SVG
  },
  mapPointer: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(96, 165, 250, 0.4)',
  },
  mapPointerInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3b82f6',
    shadowColor: '#3b82f6',
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  coordsBox: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    backgroundColor: 'rgba(12, 10, 9, 0.9)',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1,
    borderColor: '#292524',
  },
  coordsLabel: {
    fontSize: 8,
    fontWeight: '800',
    color: '#78716c',
    marginBottom: 2,
  },
  coordsText: {
    fontSize: 12,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    color: '#fff',
  },
  doctorActions: {
    marginTop: 12,
  },
  pList: {
    gap: 10,
    marginBottom: 16,
  },
  pItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1917',
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: '#292524',
  },
  pAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#292524',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pAvatarText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#78716c',
  },
  pInfo: {
    flex: 1,
    marginLeft: 12,
  },
  pName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  pStatus: {
    fontSize: 10,
    color: '#57534e',
  },
  pDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  primaryBtn: {
    backgroundColor: '#14b8a6',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  primaryBtnText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#042f2e',
    letterSpacing: 1,
  },
});
