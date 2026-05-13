import { useState } from 'react';
import { StyledServerTest } from './styles';

type HealthResponse = {
  status: string;
  service: string;
  version: string;
};

export default function ServerTest() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<HealthResponse | null>(null);
  const [error, setError] = useState('');

  const handleTestApi = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/health');

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : '接口请求失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledServerTest>
      <main className="panel">
        <p className="eyebrow">Rust API Test</p>
        <h1>后端接口测试</h1>
        <p className="desc">
          点击按钮请求 Rust 后端的 <code>/api/health</code>，用来验证前端、反向代理和后端服务是否连通。
        </p>

        <button type="button" onClick={handleTestApi} disabled={loading}>
          {loading ? '请求中...' : '调用后端接口'}
        </button>

        {result && (
          <pre className="result">{JSON.stringify(result, null, 2)}</pre>
        )}

        {error && <p className="error">请求失败：{error}</p>}
      </main>
    </StyledServerTest>
  );
}
