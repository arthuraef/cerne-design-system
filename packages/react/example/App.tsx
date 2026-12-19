import { useState } from 'react';
import { CerneDialog, CerneMenu } from '../src/index.js';

/** Exemplo mínimo: os dois contratos do spike em uso. */
export function App() {
  const [idioma, setIdioma] = useState('pt-BR');
  const [excluido, setExcluido] = useState(false);
  return (
    <main data-brand="cerne">
      <CerneMenu
        label="Idioma"
        selectedId={idioma}
        onSelectionChange={setIdioma}
        items={[
          { id: 'pt-BR', label: 'Português', description: 'PT' },
          { id: 'en', label: 'English', description: 'EN' },
        ]}
      />
      <CerneDialog
        triggerLabel="Excluir projeto"
        triggerVariant="danger"
        title="Excluir este projeto?"
        text="Os arquivos e o histórico serão removidos. Esta ação não pode ser desfeita."
        cancelLabel="Manter projeto"
        confirmLabel="Excluir"
        danger
        onConfirm={() => setExcluido(true)}
      />
      {excluido ? <p>Projeto excluído.</p> : null}
    </main>
  );
}
