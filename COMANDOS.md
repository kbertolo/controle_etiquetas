# 📝 Comandos Úteis

Lista de comandos úteis para trabalhar com o projeto.

## 🚀 Desenvolvimento

### Instalar dependências
```bash
npm install
```

### Rodar em modo desenvolvimento
```bash
npm run dev
```
Acesse: http://localhost:3000

### Build para produção
```bash
npm run build
```

### Rodar versão de produção localmente
```bash
npm run start
```

### Verificar erros de TypeScript
```bash
npm run type-check
# ou
npx tsc --noEmit
```

### Verificar erros de lint
```bash
npm run lint
```

## 🎨 Shadcn/UI

### Adicionar novos componentes
```bash
npx shadcn@latest add [component-name]
```

Exemplos:
```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
npx shadcn@latest add select
npx shadcn@latest add table
```

### Ver componentes disponíveis
```bash
npx shadcn@latest add
```

## 🗄️ Supabase

### Executar schema do banco
No SQL Editor do Supabase, execute:
```sql
-- Cole o conteúdo de supabase/schema.sql
```

### Adicionar dados de exemplo
No SQL Editor do Supabase, execute:
```sql
-- Cole o conteúdo de supabase/seed.sql
```

### Resetar banco de dados
⚠️ **CUIDADO**: Isso apaga todos os dados!
```sql
-- Deletar todas as tabelas
DROP TABLE IF EXISTS order_files CASCADE;
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;

-- Depois execute novamente o schema.sql
```

## 📦 Dependências

### Adicionar nova dependência
```bash
npm install [package-name]
```

### Adicionar dependência de desenvolvimento
```bash
npm install -D [package-name]
```

### Atualizar dependências
```bash
npm update
```

### Ver dependências desatualizadas
```bash
npm outdated
```

## 🧹 Limpeza

### Limpar cache do Next.js
```bash
rm -rf .next
```

### Limpar node_modules e reinstalar
```bash
rm -rf node_modules package-lock.json
npm install
```

### Limpar tudo e começar do zero
```bash
rm -rf node_modules .next package-lock.json
npm install
npm run dev
```

## 🔍 Debug

### Ver logs do Next.js
```bash
npm run dev -- --debug
```

### Ver informações de build
```bash
npm run build -- --debug
```

### Analisar bundle size
```bash
npm install -D @next/bundle-analyzer
```

Adicione no `next.config.ts`:
```typescript
const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
})

module.exports = withBundleAnalyzer({
  // ... suas configs
})
```

Execute:
```bash
ANALYZE=true npm run build
```

## 🚢 Deploy

### Deploy na Vercel
```bash
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy para produção
vercel --prod
```

### Variáveis de ambiente no deploy
No dashboard da Vercel:
1. Settings → Environment Variables
2. Adicione:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## 📊 Monitoramento

### Ver uso de memória
```bash
node --max-old-space-size=4096 node_modules/.bin/next dev
```

### Ver performance
No navegador:
1. Abra DevTools (F12)
2. Aba "Performance"
3. Grave uma sessão
4. Analise os resultados

## 🔧 Troubleshooting

### Erro: "Module not found"
```bash
rm -rf node_modules .next
npm install
```

### Erro: "Port 3000 already in use"
```bash
# Encontrar processo usando a porta
lsof -ti:3000

# Matar o processo
kill -9 $(lsof -ti:3000)

# Ou usar outra porta
npm run dev -- -p 3001
```

### Erro: TypeScript
```bash
# Deletar cache do TypeScript
rm -rf .next
rm tsconfig.tsbuildinfo

# Verificar erros
npx tsc --noEmit
```

### Erro: Supabase connection
1. Verifique o `.env.local`
2. Verifique se as credenciais estão corretas
3. Teste a conexão no navegador:
```javascript
console.log(process.env.NEXT_PUBLIC_SUPABASE_URL)
```

## 📱 Testar Responsividade

### Chrome DevTools
1. F12 → Toggle device toolbar (Ctrl+Shift+M)
2. Escolha dispositivo ou dimensões customizadas

### Testar em dispositivo real
```bash
# Descobrir seu IP local
ipconfig getifaddr en0  # Mac
ip addr show           # Linux
ipconfig              # Windows

# Acesse no celular
http://SEU_IP:3000
```

## 🎯 Atalhos Úteis

### VS Code
- `Ctrl/Cmd + P` - Buscar arquivo
- `Ctrl/Cmd + Shift + P` - Command palette
- `Ctrl/Cmd + B` - Toggle sidebar
- `Ctrl/Cmd + J` - Toggle terminal
- `Ctrl/Cmd + Shift + F` - Buscar em todos os arquivos

### Next.js
- `Ctrl + C` - Parar servidor
- `R` - Recarregar página (no terminal)

## 📚 Recursos

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Shadcn/UI Docs](https://ui.shadcn.com)
- [Supabase Docs](https://supabase.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)

---

💡 **Dica**: Adicione este arquivo aos favoritos para acesso rápido!