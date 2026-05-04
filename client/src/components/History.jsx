import { useState, useEffect } from 'react';
import axios from 'axios';

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    axios.get('/api/history').then(({ data }) => setHistory(data));
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`/api/history/${id}`);
    setHistory((prev) => prev.filter((h) => h._id !== id));
  };

  if (!history.length) return <p className="no-history">No conversion history yet.</p>;

  return (
    <div className="history">
      <h2>Conversion History</h2>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>From</th>
            <th>To</th>
            <th>Value</th>
            <th>Result</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {history.map((h) => (
            <tr key={h._id}>
              <td>{h.category}</td>
              <td>{h.fromUnit}</td>
              <td>{h.toUnit}</td>
              <td>{h.value}</td>
              <td>{h.result}</td>
              <td>{new Date(h.createdAt).toLocaleString()}</td>
              <td><button onClick={() => handleDelete(h._id)}>✕</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
