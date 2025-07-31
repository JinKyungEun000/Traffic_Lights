import React, { useState } from 'react';
import { Power, PowerOff } from 'lucide-react';

interface TrafficLightState {
  red: boolean;
  yellow: boolean;
  green: boolean;
}

const TrafficLight: React.FC = () => {
  const [lightState, setLightState] = useState<TrafficLightState>({
    red: false,
    yellow: false,
    green: false,
  });

  // Python 백엔드와 통신하는 함수들
  const sendToBackend = async (color: string, state: boolean) => {
    try {
      // 실제 Python 서버와 통신할 때 사용할 URL
      const response = await fetch('/api/traffic-light', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          color,
          state,
          timestamp: new Date().toISOString(),
        }),
      });
      
      if (!response.ok) {
        console.warn('Backend communication failed, operating in demo mode');
      }
    } catch (error) {
      console.warn('Backend not available, operating in demo mode');
    }
  };

  const toggleLight = (color: keyof TrafficLightState) => {
    const newState = !lightState[color];
    setLightState(prev => ({
      ...prev,
      [color]: newState,
    }));
    
    // Python 백엔드에 상태 전송
    sendToBackend(color, newState);
  };

  const turnOffAll = () => {
    setLightState({
      red: false,
      yellow: false,
      green: false,
    });
    
    // 모든 신호등 끄기 신호 전송
    sendToBackend('all', false);
  };

  const getLightClass = (color: keyof TrafficLightState, baseColor: string) => {
    const isOn = lightState[color];
    const baseClass = `w-24 h-24 rounded-full border-4 transition-all duration-300 cursor-pointer`;
    
    if (isOn) {
      return `${baseClass} ${baseColor} shadow-lg`;
    } else {
      return `${baseClass} bg-gray-600 border-gray-500 opacity-50`;
    }
  };

  const getGlowEffect = (color: keyof TrafficLightState, glowColor: string) => {
    return lightState[color] ? `shadow-2xl ${glowColor}` : '';
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-8">

      {/* 신호등 본체 */}
      <div className="bg-gray-800 p-8 rounded-3xl shadow-2xl mb-8 border-4 border-gray-700">
        <div className="flex flex-col space-y-6">
          {/* 빨간불 */}
          <div className="flex items-center justify-center">
            <div
              className={`${getLightClass('red', 'bg-red-500 border-red-400')} ${getGlowEffect('red', 'shadow-red-500/50')}`}
              onClick={() => toggleLight('red')}
              style={{
                boxShadow: lightState.red ? '0 0 30px rgba(239, 68, 68, 0.8)' : undefined,
              }}
            />
          </div>

          {/* 노란불 */}
          <div className="flex items-center justify-center">
            <div
              className={`${getLightClass('yellow', 'bg-yellow-500 border-yellow-400')} ${getGlowEffect('yellow', 'shadow-yellow-500/50')}`}
              onClick={() => toggleLight('yellow')}
              style={{
                boxShadow: lightState.yellow ? '0 0 30px rgba(234, 179, 8, 0.8)' : undefined,
              }}
            />
          </div>

          {/* 초록불 */}
          <div className="flex items-center justify-center">
            <div
              className={`${getLightClass('green', 'bg-green-500 border-green-400')} ${getGlowEffect('green', 'shadow-green-500/50')}`}
              onClick={() => toggleLight('green')}
              style={{
                boxShadow: lightState.green ? '0 0 30px rgba(34, 197, 94, 0.8)' : undefined,
              }}
            />
          </div>
        </div>
      </div>

      {/* 제어 패널 */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-xl border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-4 text-center">controller</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button
            onClick={() => toggleLight('red')}
            className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              lightState.red
                ? 'bg-red-600 text-white shadow-lg shadow-red-500/25'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {lightState.red ? <Power size={18} /> : <PowerOff size={18} />}
            <span>RED</span>
          </button>

          <button
            onClick={() => toggleLight('yellow')}
            className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              lightState.yellow
                ? 'bg-yellow-600 text-white shadow-lg shadow-yellow-500/25'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {lightState.yellow ? <Power size={18} /> : <PowerOff size={18} />}
            <span>YELLOW</span>
          </button>

          <button
            onClick={() => toggleLight('green')}
            className={`px-4 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center space-x-2 ${
              lightState.green
                ? 'bg-green-600 text-white shadow-lg shadow-green-500/25'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            {lightState.green ? <Power size={18} /> : <PowerOff size={18} />}
            <span>GREEN</span>
          </button>

          <button
            onClick={turnOffAll}
            className="px-4 py-3 rounded-lg font-medium bg-gray-600 text-white hover:bg-gray-500 transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <PowerOff size={18} />
            <span>Turnoff</span>
          </button>
        </div>

        {/* 상태 표시 */}
        <div className="mt-6 p-4 bg-gray-700 rounded-lg">
          <h3 className="text-sm font-medium text-gray-300 mb-2">State</h3>
          <div className="flex space-x-4 text-sm">
            <span className={`${lightState.red ? 'text-red-400' : 'text-gray-500'}`}>
              RED: {lightState.red ? 'ON' : 'OFF'}
            </span>
            <span className={`${lightState.yellow ? 'text-yellow-400' : 'text-gray-500'}`}>
              YELLOW: {lightState.yellow ? 'ON' : 'OFF'}
            </span>
            <span className={`${lightState.green ? 'text-green-400' : 'text-gray-500'}`}>
              GREEN: {lightState.green ? 'ON' : 'OFF'}
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TrafficLight;