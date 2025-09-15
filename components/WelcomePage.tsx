import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface WelcomePageProps {
  onNavigate: () => void;
}

export function WelcomePage({ onNavigate }: WelcomePageProps) {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Bem-vindo!</CardTitle>
        </CardHeader>
        <CardContent className="p-6 text-center">
          <p className="mb-6 text-muted-foreground">
            Clique no botão abaixo para acessar o cadastro de nomes.
          </p>
          <Button onClick={onNavigate} className="w-full">
            Acesse Aqui
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
