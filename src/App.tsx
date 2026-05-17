import React, { useState, useEffect, useCallback, useRef } from 'react';
import { SafeAreaProvider } from './components/SafeAreaFallback';
import { UserRole, HealthData, ThingSpeakConfig } from './types';
import { AuthOverlay } from './components/AuthOverlay';
import { Dashboard } from './components/Dashboard';
import { fetchThingSpeakData, generateMockData } from './services/thingSpeakService';

export default function App() {
  const [role, setRole] = useState<UserRole | null>(null);
  const channelIdEnv = process.env.EXPO_PUBLIC_THINGSPEAK_CHANNEL_ID || '';
  const apiKeyEnv = process.env.EXPO_PUBLIC_THINGSPEAK_API_KEY || '';

  const [config, setConfig] = useState<ThingSpeakConfig>({
    channelId: channelIdEnv, 
    apiKey: apiKeyEnv,
    isOnline: !!(channelIdEnv && apiKeyEnv),
  });

  const [currentData, setCurrentData] = useState<HealthData>(generateMockData());
  const [history, setHistory] = useState<HealthData[]>([]);
  const fetchInterval = useRef<NodeJS.Timeout | null>(null);

  const updateData = useCallback(async () => {
    let newData: HealthData;

    if (config.isOnline && config.channelId && config.apiKey) {
      const fetched = await fetchThingSpeakData(config.channelId, config.apiKey);
      newData = fetched || generateMockData();
    } else {
      newData = generateMockData();
    }

    setCurrentData(newData);
    setHistory(prev => {
      const updated = [...prev, newData];
      return updated.slice(-20);
    });
  }, [config]);

  useEffect(() => {
    updateData();
    fetchInterval.current = setInterval(updateData, config.isOnline ? 15000 : 3000);

    return () => {
      if (fetchInterval.current) clearInterval(fetchInterval.current);
    };
  }, [updateData, config.isOnline]);

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
  };

  const handleLogout = () => {
    setRole(null);
  };

  const handleUpdateConfig = (newConfig: Partial<ThingSpeakConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  };

  return (
    <SafeAreaProvider>
      {!role ? (
        <AuthOverlay onLogin={handleLogin} />
      ) : (
        <Dashboard 
          role={role}
          data={currentData}
          history={history}
          config={config}
          onUpdateConfig={handleUpdateConfig}
          onLogout={handleLogout}
        />
      )}
    </SafeAreaProvider>
  );
}
