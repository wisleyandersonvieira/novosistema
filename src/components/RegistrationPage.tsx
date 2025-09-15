import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';

const formSchema = z.object({
  name: z.string().min(1, {
    message: 'Nome é obrigatório.',
  }),
});

interface RegistrationPageProps {
  onNavigateBack: () => void;
}

type Name = {
  id: number;
  name: string;
  created_at: string;
};

export function RegistrationPage({ onNavigateBack }: RegistrationPageProps) {
  const [names, setNames] = useState<Name[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
    },
  });

  // Load names from localStorage
  useEffect(() => {
    const savedNames = localStorage.getItem('names');
    if (savedNames) {
      setNames(JSON.parse(savedNames));
    }
  }, []);

  // Save names to localStorage
  const saveNames = (namesList: Name[]) => {
    localStorage.setItem('names', JSON.stringify(namesList));
    setNames(namesList);
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    
    try {
      const newName: Name = {
        id: Date.now(),
        name: values.name,
        created_at: new Date().toISOString(),
      };
      
      const updatedNames = [newName, ...names];
      saveNames(updatedNames);
      form.reset();
    } catch (err) {
      console.error('Erro ao cadastrar nome:', err);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Cadastro de Nomes</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome</FormLabel>
                    <FormControl>
                      <Input placeholder="Digite seu nome" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex gap-2">
                <Button type="submit" disabled={isSubmitting} className="flex-1">
                  {isSubmitting ? 'Cadastrando...' : 'Cadastrar'}
                </Button>
                <Button type="button" variant="outline" onClick={onNavigateBack}>
                  Voltar
                </Button>
              </div>
            </form>
          </Form>

          {names.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-3 font-semibold">Nomes Cadastrados:</h3>
              <ul className="space-y-2">
                {names.map((nameItem) => (
                  <li key={nameItem.id} className="p-2 bg-gray-50 rounded">
                    {nameItem.name}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
