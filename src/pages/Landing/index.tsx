import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const VISITED_KEY = 'has_visited_before';

export default function Landing() {
  const navigate = useNavigate();

  useEffect(() => {
    const hasVisited = localStorage.getItem(VISITED_KEY);
    if (hasVisited) {
      navigate('/tools/qr-code', { replace: true });
    } else {
      navigate('/welcome', { replace: true });
    }
  }, [navigate]);

  return null;
}
