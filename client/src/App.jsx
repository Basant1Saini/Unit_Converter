import { useState } from 'react';
import Converter from './components/Converter.jsx';
import History from './components/History.jsx';

export default function App() {
  const [refresh, setRefresh] = useState(0);

  return (
    <div className="app">
      <h1>Unit Converter</h1>
      <Converter onConvert={() => setRefresh((r) => r + 1)} />
      <History key={refresh} />
    </div>
  );
}
