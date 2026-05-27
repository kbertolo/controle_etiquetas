# Sistema de Controle de Etiquetas

Sistema web moderno e responsivo para controle interno de pedidos de etiquetas.

## 🚀 Tecnologias

- **Next.js 15** - Framework React
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização
- **Shadcn/UI** - Componentes UI
- **Supabase** - Backend e banco de dados
- **PostgreSQL** - Banco de dados
- **@hello-pangea/dnd** - Drag and drop para Kanban

## 📋 Funcionalidades

### ✅ Dashboard
- Visão geral com estatísticas
- Total de pedidos, pendentes, em produção, finalizados
- Pedidos atrasados
- Receita total
- Lista de pedidos recentes

### ✅ Cadastro de Produtos
- Criar, editar e excluir produtos
- Campos: nome, categoria, tamanho, material, valor, observações
- Busca e filtros
- Cards modernos e responsivos

### ✅ Cadastro de Pedidos
- Criar, editar e excluir pedidos
- Múltiplos produtos por pedido
- Cálculo automático de valores
- Status personalizados
- Duplicar pedidos
- Busca e filtros por status

### ✅ Painel Kanban
- Drag-and-drop entre colunas
- 5 status: Pendente, Produção, Impresso, Finalizado, Entregue
- Atualização automática no banco
- Visual moderno e intuitivo

### ✅ Design
- Interface moderna e feminina
- Cores suaves e profissionais
- Totalmente responsivo (mobile, tablet, desktop)
- Animações suaves
- Cards com sombras
- Gradientes modernos

## 🛠️ Configuração

### 1. Instalar dependências

```bash
npm install
```

### 2. Configurar Supabase

1. Crie uma conta em [supabase.com](https://supabase.com)
2. Crie um novo projeto
3. Vá em **SQL Editor** e execute o script `supabase/schema.sql`
4. Copie as credenciais do projeto

### 3. Configurar variáveis de ambiente

Edite o arquivo `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima
```

### 4. Executar o projeto

```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
etiquetas/
├── app/
│   ├── page.tsx              # Dashboard
│   ├── produtos/
│   │   └── page.tsx          # Cadastro de Produtos
│   ├── pedidos/
│   │   └── page.tsx          # Cadastro de Pedidos
│   ├── kanban/
│   │   └── page.tsx          # Painel Kanban
│   ├── layout.tsx            # Layout principal
│   └── globals.css           # Estilos globais
├── components/
│   ├── layout/
│   │   ├── sidebar.tsx       # Menu lateral
│   │   └── header.tsx        # Cabeçalho
│   └── ui/                   # Componentes Shadcn/UI
├── lib/
│   ├── supabase.ts           # Cliente Supabase
│   ├── types.ts              # Tipos TypeScript
│   └── utils.ts              # Utilitários
├── supabase/
│   └── schema.sql            # Schema do banco de dados
└── public/                   # Arquivos estáticos
```

## 🗄️ Banco de Dados

### Tabelas

- **products** - Produtos/etiquetas
- **orders** - Pedidos
- **order_items** - Itens dos pedidos (relação N:N)
- **order_files** - Arquivos anexados aos pedidos

### Status dos Pedidos

- `pending` - Pendente
- `production` - Em Produção
- `printed` - Impresso
- `finished` - Finalizado
- `delivered` - Entregue

## 🎨 Paleta de Cores

- **Primary**: Purple (#9333EA) / Pink (#EC4899)
- **Secondary**: Slate
- **Success**: Green
- **Warning**: Yellow
- **Danger**: Red

## 📱 Responsividade

O sistema é totalmente responsivo e funciona perfeitamente em:

- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🔒 Segurança

- Row Level Security (RLS) habilitado no Supabase
- Políticas de acesso configuradas
- Validação de dados no frontend e backend

## 🚀 Deploy

### Vercel (Recomendado)

1. Faça push do código para o GitHub
2. Conecte o repositório na Vercel
3. Configure as variáveis de ambiente
4. Deploy automático!

### Outras plataformas

O projeto pode ser deployado em qualquer plataforma que suporte Next.js:
- Netlify
- Railway
- Render
- AWS Amplify

## 📝 Próximas Funcionalidades

- [ ] Geração de PDF dos pedidos
- [ ] Upload de imagens/arquivos
- [ ] Notificações de prazos
- [ ] Relatórios e gráficos avançados
- [ ] Histórico de alterações
- [ ] Backup automático

## 🤝 Suporte

Para dúvidas ou problemas, entre em contato.

## 📄 Licença

Este projeto é de uso interno.

---

Desenvolvido com ❤️ usando Next.js e Supabase
