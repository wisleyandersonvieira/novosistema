import { useState } from 'react';
import { WelcomePage } from './components/WelcomePage';
import { RegistrationPage } from './components/RegistrationPage';

type Page = 'welcome' | 'registration';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('welcome');

  if (currentPage === 'welcome') {
    return <WelcomePage onNavigate={() => setCurrentPage('registration')} />;
  }

  return <RegistrationPage onNavigateBack={() => setCurrentPage('welcome')} />;
}

export default App;
