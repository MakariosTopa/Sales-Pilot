import { Routes, Route, Outlet } from 'react-router-dom';
import { AppProviders } from './contexts/AppProviders';
import { ProtectedRoute } from './components/shared/ProtectedRoute';
import { AppLayout } from './components/shared/AppLayout';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import HomePage from './pages/HomePage';
import ClientsPage from './pages/ClientsPage';
import NewClientPage from './pages/NewClientPage';
import EditClientPage from './pages/EditClientPage';
import ClientDetailPage from './pages/ClientDetailPage';

// A component to apply the layout to all its children routes
const Layouts = () => {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
};

function App() {
  return (
    <AppProviders>
      <Routes>
        {/* Public routes */}
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />

        {/* Protected routes with layout */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layouts />}>
            <Route path="/dashboard" element={<HomePage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/clients/new" element={<NewClientPage />} />
            <Route path="/clients/:id" element={<ClientDetailPage />} />
            <Route path="/clients/:id/edit" element={<EditClientPage />} />
            <Route path="/" element={<HomePage />} /> {/* Default to dashboard */}
          </Route>
        </Route>
      </Routes>
    </AppProviders>
  );
}

export default App;
