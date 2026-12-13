import { useSettings } from '../context/SettingsContext';

export default function Loader({ text }: { text?: string }) {
  const { t } = useSettings();
  return (
    <div className="loader">
      <div className="spinner" />
      <p>{text ?? t('common.loading')}</p>
    </div>
  );
}
