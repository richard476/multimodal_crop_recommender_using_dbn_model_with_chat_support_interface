import { useEffect } from 'react';
import { Layout } from './Layout';
import { useStore } from './store/AgriStore';
import { useDeepLinking } from './hooks/useDeepLinking';
import { InputView } from './views/InputView';
import { ResultsView } from './views/ResultsView';
import { WeatherWidget } from './views/WeatherWidget';
import { ChatInterface } from './views/ChatInterface';
import { LiveAssistant } from './views/LiveAssistant';
import { MarketHub } from './views/MarketHub';
import { GrowthSimulator } from './views/GrowthSimulator';
import { PestHeatmap } from './views/PestHeatmap';
import { SatelliteView } from './views/SatelliteView';

function App() {
  const activeView = useStore((state) => state.activeView);
  const isDarkTheme = useStore((state) => state.isDarkTheme);
  useDeepLinking(); // Initialize deep link listener

  useEffect(() => {
    // Apply initial theme
    if (isDarkTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkTheme]);

  const renderView = () => {
    switch (activeView) {
      case 'Input': return <InputView />;
      case 'Results': return <ResultsView />;
      case 'Chat': return <ChatInterface />;
      case 'Weather': return <WeatherWidget />;
      case 'LiveAssistant': return <LiveAssistant />;
      case 'Market': return <MarketHub />;
      case 'GrowthSimulator': return <GrowthSimulator />;
      case 'PestHeatmap': return <PestHeatmap />;
      case 'Satellite': return <SatelliteView />;
      default: return <InputView />;
    }
  };

  return (
    <Layout>
      {renderView()}
    </Layout>
  );
}

export default App;
