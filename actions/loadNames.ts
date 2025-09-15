import { action } from '@uibakery/data';

function loadNames() {
  return action('loadNames', 'SQL', {
    databaseName: 'Teste de copia_IcLOZSVwhi',
    query: `
      SELECT * FROM names
      ORDER BY created_at DESC;
    `,
  });
}

export default loadNames;
