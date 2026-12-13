import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

export default function NotFound() {
  const { t } = useSettings();
  return (
    <div className="container page">
      <div className="empty">
        <div className="empty__icon">🗺️</div>
        <h1>{t('nf.title')}</h1>
        <p className="muted">{t('nf.text')}</p>
        <Link to="/" className="btn btn--primary">{t('nf.home')}</Link>
      </div>
    </div>
  );
}
