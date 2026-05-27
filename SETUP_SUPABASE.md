# 🚀 Guia de Configuração do Supabase

Este guia irá te ajudar a configurar o Supabase para o sistema de etiquetas.

## 1️⃣ Criar Conta no Supabase

1. Acesse [supabase.com](https://supabase.com)
2. Clique em "Start your project"
3. Faça login com GitHub, Google ou email

## 2️⃣ Criar Novo Projeto

1. No dashboard, clique em "New Project"
2. Preencha os dados:
   - **Name**: etiquetas (ou nome de sua preferência)
   - **Database Password**: Crie uma senha forte (guarde-a!)
   - **Region**: Escolha a região mais próxima (ex: South America - São Paulo)
   - **Pricing Plan**: Free (suficiente para uso interno)
3. Clique em "Create new project"
4. Aguarde alguns minutos enquanto o projeto é criado

## 3️⃣ Executar o Schema SQL

1. No menu lateral, clique em **SQL Editor**
2. Clique em "New query"
3. Copie todo o conteúdo do arquivo `supabase/schema.sql`
4. Cole no editor SQL
5. Clique em "Run" (ou pressione Ctrl/Cmd + Enter)
6. Aguarde a confirmação "Success. No rows returned"

### ✅ Verificar se as tabelas foram criadas

1. No menu lateral, clique em **Table Editor**
2. Você deve ver 4 tabelas:
   - `products`
   - `orders`
   - `order_items`
   - `order_files`

## 4️⃣ Obter as Credenciais

1. No menu lateral, clique em **Project Settings** (ícone de engrenagem)
2. Clique em **API**
3. Você verá duas informações importantes:

### Project URL
```
https://seu-projeto.supabase.co
```

### API Keys
- **anon/public**: Esta é a chave que você vai usar
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 5️⃣ Configurar o Projeto

1. Abra o arquivo `.env.local` na raiz do projeto
2. Substitua os valores:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

3. Salve o arquivo

## 6️⃣ Testar a Conexão

1. Execute o projeto:
```bash
npm run dev
```

2. Acesse [http://localhost:3000](http://localhost:3000)

3. Tente cadastrar um produto:
   - Vá em "Produtos"
   - Clique em "Novo Produto"
   - Preencha os dados
   - Clique em "Cadastrar"

4. Se aparecer na lista, está funcionando! 🎉

## 7️⃣ Configurações Opcionais

### Habilitar Storage (para upload de imagens)

1. No menu lateral, clique em **Storage**
2. Clique em "Create a new bucket"
3. Nome: `order-files`
4. Public bucket: ✅ (marque)
5. Clique em "Create bucket"

### Configurar Políticas de Storage

Execute no SQL Editor:

```sql
-- Permitir upload de arquivos
CREATE POLICY "Allow public uploads"
ON storage.objects FOR INSERT
TO public
WITH CHECK (bucket_id = 'order-files');

-- Permitir leitura de arquivos
CREATE POLICY "Allow public downloads"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'order-files');

-- Permitir deletar arquivos
CREATE POLICY "Allow public deletes"
ON storage.objects FOR DELETE
TO public
USING (bucket_id = 'order-files');
```

## 8️⃣ Backup e Segurança

### Fazer Backup do Banco

1. No menu lateral, clique em **Database**
2. Clique em **Backups**
3. Os backups automáticos são feitos diariamente (plano Free)
4. Você pode fazer backup manual clicando em "Create backup"

### Segurança

⚠️ **IMPORTANTE**: Como este é um sistema de uso interno:

1. **Nunca compartilhe** suas credenciais do Supabase
2. **Não commite** o arquivo `.env.local` no Git (já está no .gitignore)
3. Para produção, considere adicionar autenticação

## 9️⃣ Monitoramento

### Ver Logs

1. No menu lateral, clique em **Logs**
2. Escolha o tipo de log:
   - **API**: Requisições à API
   - **Database**: Queries SQL
   - **Auth**: Autenticação (se configurada)

### Ver Uso

1. No menu lateral, clique em **Reports**
2. Veja estatísticas de:
   - Requisições à API
   - Uso do banco de dados
   - Uso de storage

## 🆘 Problemas Comuns

### Erro: "Invalid API key"
- Verifique se copiou a chave correta (anon/public)
- Verifique se não há espaços extras no `.env.local`

### Erro: "relation does not exist"
- Execute novamente o schema SQL
- Verifique se todas as tabelas foram criadas

### Erro: "Failed to fetch"
- Verifique sua conexão com a internet
- Verifique se a URL do projeto está correta

### Dados não aparecem
- Abra o DevTools (F12)
- Vá na aba Console
- Veja se há erros
- Verifique se as políticas RLS estão corretas

## 📚 Recursos Úteis

- [Documentação do Supabase](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [SQL Tutorial](https://supabase.com/docs/guides/database/overview)

## ✅ Checklist Final

- [ ] Projeto criado no Supabase
- [ ] Schema SQL executado
- [ ] Tabelas criadas (products, orders, order_items, order_files)
- [ ] Credenciais copiadas
- [ ] Arquivo .env.local configurado
- [ ] Projeto rodando localmente
- [ ] Teste de cadastro funcionando

---

Se tudo estiver ✅, você está pronto para usar o sistema! 🎉