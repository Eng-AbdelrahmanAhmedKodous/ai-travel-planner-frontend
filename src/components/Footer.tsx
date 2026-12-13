import { useSettings } from '../context/SettingsContext';

export default function Footer() {
  const { t } = useSettings();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>{t('footer.project')}</p>
        <p className="muted">© {new Date().getFullYear()} {t('footer.team')}</p>
      </div>
    </footer>
  );
}
