import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useLoadAction, useMutateAction } from '@uibakery/data';
import loadNamesAction from '@/actions/loadNames';
import createNameAction from '@/actions/createName';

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
  const [names, loading, error, refresh] = useLoadAction(loadNamesAction, []);
  const [createName, isSubmitting] = useMutateAction(createNameAction);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await createName({ name: values.name });
      form.reset();
      refresh();
    } catch (err) {
      console.error('Erro ao cadastrar nome:', err);
    }
  }

  const namesList: Name[] = names;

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

          {loading && <p className="mt-4 text-center text-muted-foreground">Carregando nomes...</p>}
          
          {error && <p className="mt-4 text-center text-red-500">Erro ao carregar nomes</p>}

          {namesList.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-3 font-semibold">Nomes Cadastrados:</h3>
              <ul className="space-y-2">
                {namesList.map((nameItem) => (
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

