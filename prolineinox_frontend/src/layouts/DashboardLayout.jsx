import { Outlet } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useSettings } from '../contexts/SettingsContext';
import PageTools from '../components/common/PageTools';
import Sidebar from './Sidebar';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const { language, setLanguage, dir, t } = useSettings();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-100" dir={dir}>
      <Sidebar />

      <div className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
        <header className="sticky top-0 z-10 shrink-0 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-500">ERP InoxProline</p>
              <h1 className="text-xl font-semibold text-slate-900">{t.dashboard}</h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <span>{t.language}</span>
                <select
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                  className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm text-slate-800"
                >
                  <option value="fr">Francais</option>
                  <option value="ar">Arabe</option>
                  <option value="en">English</option>
                </select>
              </label>

              <div className="text-right">
                <p className="text-sm font-semibold text-slate-800">{user?.name || t.user}</p>
                <p className="text-xs text-slate-500">{user?.email || t.activeSession}</p>
              </div>
              <button
                type="button"
                onClick={logout}
                className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                {t.logout}
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-100 p-6">
          <PageTools>
            <Outlet />
          </PageTools>
        </main>
      </div>
    </div>
  );
}
