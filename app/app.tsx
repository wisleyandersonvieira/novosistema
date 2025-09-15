import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { WelcomePage } from '@/components/WelcomePage';
import { RegistrationPage } from '@/components/RegistrationPage';

type Page = 'welcome' | 'registration';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('welcome');

  if (currentPage === 'welcome') {
    return <WelcomePage onNavigate={() => setCurrentPage('registration')} />;
  }

  return <RegistrationPage onNavigateBack={() => setCurrentPage('welcome')} />;
}

export default App;
