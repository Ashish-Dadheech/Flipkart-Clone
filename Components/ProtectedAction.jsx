import { useSelector } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';

export default function ProtectedAction({ children, action }) {
  const token = useSelector((s) => s.auth.token);
  const navigate = useNavigate();
  const location = useLocation();

  const onClick = () => {
    if (!token) {
      navigate(`/login?next=${encodeURIComponent(location.pathname + location.search)}`);
      return;
    }
    action();
  };

  return <span style={{ cursor: 'pointer' }} onClick={onClick}>{children}</span>;
}
