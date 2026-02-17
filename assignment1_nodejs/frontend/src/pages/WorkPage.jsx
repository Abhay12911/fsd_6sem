import { useState } from 'react';

const API_BASE = 'http://localhost:5000/api';

export default function WorkPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async (endpoint) => {
    setLoading(true);
    setData(null);
    try {
      const response = await fetch(`${API_BASE}/${endpoint}`);
      const result = await response.json();
      setData(result);
    } catch (error) {
      setData({ error: 'Failed to fetch data. Make sure backend is running.' });
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '24px' }}>
      <h2>System Information</h2>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <button onClick={() => fetchData('total-memory')}>Total Memory</button>
        <button onClick={() => fetchData('free-memory')}>Free Memory</button>
        <button onClick={() => fetchData('user-info')}>User Info</button>
        <button onClick={() => fetchData('cpu-architecture')}>CPU Architecture</button>
      </div>

      {loading && <p>Loading...</p>}

      {data && !data.error && (
        <div style={{
          background: '#1a1a2e',
          padding: '20px',
          borderRadius: '8px',
          color: '#fff',
          maxWidth: '500px'
        }}>
          <h3 style={{ marginTop: 0 }}>{data.title}</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {Object.entries(data)
                .filter(([key]) => key !== 'title')
                .map(([key, value]) => (
                  <tr key={key} style={{ borderBottom: '1px solid #333' }}>
                    <td style={{ padding: '8px', fontWeight: 'bold', textTransform: 'capitalize' }}>
                      {key.replace(/([A-Z])/g, ' $1')}
                    </td>
                    <td style={{ padding: '8px' }}>{String(value)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {data?.error && (
        <p style={{ color: 'red' }}>{data.error}</p>
      )}
    </div>
  );
}