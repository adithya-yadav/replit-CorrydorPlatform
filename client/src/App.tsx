import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Switch, Route } from 'wouter';
import { useAuth } from './hooks/useAuth';
import { Toaster } from './components/ui/toaster';

// Pages
import Landing from './pages/Landing';
import Home from './pages/Home';
import Communities from './pages/Communities';
import Messages from './pages/Messages';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';

// Components
import MobileNav from './components/MobileNav';
import Header from './components/Header';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="mobile-container min-h-screen bg-background">
      {isAuthenticated ? (
        <>
          <Header />
          <main className="pb-16 px-4">
            <Switch>
              <Route path="/" component={Home} />
              <Route path="/communities" component={Communities} />
              <Route path="/messages" component={Messages} />
              <Route path="/profile" component={Profile} />
              <Route path="/admin" component={Admin} />
              <Route component={NotFound} />
            </Switch>
          </main>
          <MobileNav />
        </>
      ) : (
        <Switch>
          <Route path="/" component={Landing} />
          <Route component={Landing} />
        </Switch>
      )}
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
    </QueryClientProvider>
  );
}

export default App;