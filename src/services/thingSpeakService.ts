import { HealthData } from './types';

export const fetchThingSpeakData = async (channelId: string, apiKey: string): Promise<HealthData | null> => {
  try {
    const url = `https://api.thingspeak.com/channels/${channelId}/feeds.json?api_key=${apiKey}&results=1`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch from ThingSpeak');
    
    const data = await response.json();
    if (!data.feeds || data.feeds.length === 0) return null;
    
    const feed = data.feeds[0];
    
    return {
      heartRate: parseFloat(feed.field1) || 0,
      spo2: parseFloat(feed.field2) || 0,
      temperature: parseFloat(feed.field3) || 0,
      gsr: parseFloat(feed.field4) || 0,
      motionMagnitude: parseFloat(feed.field5) || 0,
      latitude: parseFloat(feed.field6) || 0,
      longitude: parseFloat(feed.field7) || 0,
      riskScore: parseFloat(feed.field8) || 0,
      timestamp: feed.created_at,
    };
  } catch (error) {
    console.error('ThingSpeak Fetch Error:', error);
    return null;
  }
};

export const generateMockData = (): HealthData => {
  const baseHeartRate = 70 + Math.random() * 15;
  const baseSpo2 = 96 + Math.random() * 3;
  const baseTemp = 36.5 + Math.random() * 1;
  const baseRisk = Math.random() * 20;
  
  return {
    heartRate: Math.round(baseHeartRate),
    spo2: Math.round(Math.min(100, baseSpo2)),
    temperature: parseFloat(baseTemp.toFixed(1)),
    gsr: Math.round(200 + Math.random() * 100),
    motionMagnitude: parseFloat((Math.random() * 2).toFixed(2)),
    latitude: 37.422, // Default to a demo location
    longitude: -122.084,
    riskScore: Math.round(baseRisk),
    timestamp: new Date().toISOString(),
  };
};
