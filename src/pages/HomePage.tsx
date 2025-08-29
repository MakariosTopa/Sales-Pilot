import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthProvider';

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/sign-in');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-3xl font-bold">Welcome to the Dashboard</h1>
      <p className="mt-2">You are logged in as {user?.email}</p>
      <Button onClick={handleSignOut} className="mt-4">
        Sign Out
      </Button>
    </div>
  );
}
