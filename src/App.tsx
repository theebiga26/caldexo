import { CaldexoProvider, useCaldexo } from './context/CaldexoContext';
import { LandingPage } from './components/landing/LandingPage';
import { ProductPage } from './components/product/ProductPage';
import { isProductPath, usePathname } from './lib/router';
import { AuthPages } from './components/auth/AuthPages';
import { DashboardShell } from './components/dashboard/DashboardShell';
import { OverviewPage } from './components/dashboard/OverviewPage';
import { SourcesPage } from './components/dashboard/SourcesPage';
import { StreamsPage } from './components/dashboard/StreamsPage';
import { EventsPage } from './components/dashboard/EventsPage';
import { AnomaliesPage } from './components/dashboard/AnomaliesPage';
import { RulesPage } from './components/dashboard/RulesPage';
import { ReportsPage } from './components/dashboard/ReportsPage';
import { UsersPage } from './components/dashboard/UsersPage';
import { ActivityLogsPage } from './components/dashboard/ActivityLogsPage';
import { SettingsPage } from './components/dashboard/SettingsPage';
import { ToastViewport } from './components/ui/SharedUI';

function CaldexoRouter() {
  const { appView, dashboardPage, toasts, dismissToast } = useCaldexo();
  const pathname = usePathname();
  const showProductPage = isProductPath(pathname);

  const renderDashboardPage = () => {
    switch (dashboardPage) {
      case 'overview':
        return <OverviewPage />;
      case 'sources':
        return <SourcesPage />;
      case 'streams':
        return <StreamsPage />;
      case 'events':
        return <EventsPage />;
      case 'anomalies':
        return <AnomaliesPage />;
      case 'rules':
        return <RulesPage />;
      case 'reports':
        return <ReportsPage />;
      case 'users':
        return <UsersPage />;
      case 'activity-logs':
        return <ActivityLogsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <OverviewPage />;
    }
  };

  if (showProductPage) {
    return (
      <>
        <ProductPage />
        <ToastViewport toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  return (
    <>
      {appView === 'landing' && <LandingPage />}
      {(appView === 'login' || appView === 'register' || appView === 'forgot-password') && (
        <AuthPages />
      )}
      {appView === 'dashboard' && <DashboardShell>{renderDashboardPage()}</DashboardShell>}
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default function App() {
  return (
    <CaldexoProvider>
      <CaldexoRouter />
    </CaldexoProvider>
  );
}
