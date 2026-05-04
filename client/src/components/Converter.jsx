import { useState, useEffect } from 'react';
import axios from 'axios';

const UNITS = {
  Length: ['mm', 'cm', 'm', 'km', 'inch', 'foot', 'yard', 'mile'],
  Weight: ['mg', 'g', 'kg', 'lb', 'oz', 'ton'],
  Temperature: ['Celsius', 'Fahrenheit', 'Kelvin'],
  Volume: ['ml', 'l', 'cup', 'pint', 'quart', 'gallon'],
  Speed: ['m/s', 'km/h', 'mph', 'knot'],
};

export default function Converter({ onConvert }) {
  const [category, setCategory] = useState('Length');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('km');
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const units = UNITS[category];
    setFromUnit(units[0]);
    setToUnit(units[1]);
    setResult(null);
    setError('');
  }, [category]);

  useEffect(() => {
    if (!value) return setResult(null);
    const timer = setTimeout(async () => {
      try {
        const { data } = await axios.post('/api/convert', { category, fromUnit, toUnit, value: parseFloat(value) });
        setResult(data.result);
        setError('');
        onConvert();
      } catch (err) {
        setError(err.response?.data?.error || 'Conversion failed');
        setResult(null);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [value, category, fromUnit, toUnit]);

  return (
    <div className="converter">
      <div className="row">
        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {Object.keys(UNITS).map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="row">
        <input
          type="number"
          placeholder="Enter value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <select value={fromUnit} onChange={(e) => setFromUnit(e.target.value)}>
          {UNITS[category].map((u) => <option key={u}>{u}</option>)}
        </select>
        <span>→</span>
        <select value={toUnit} onChange={(e) => setToUnit(e.target.value)}>
          {UNITS[category].map((u) => <option key={u}>{u}</option>)}
        </select>
      </div>
      {result !== null && <p className="result">{value} {fromUnit} = <strong>{result} {toUnit}</strong></p>}
      {error && <p className="error">{error}</p>}
    </div>
  );
}
