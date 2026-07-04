# Silvandira 360º

Centro Inteligente de Gestão Escolar para acompanhamento de estudantes, aprendizagem, frequência, comunicação e indicadores educacionais.

## Tecnologias

- Next.js 15
- TypeScript
- Tailwind CSS
- Componentes no estilo Shadcn UI
- Supabase
- PostgreSQL
- Recharts
- Autenticação por perfil

## Como executar

```bash
npm install
npm run dev
```

Se preferir usar pnpm:

```bash
pnpm install
pnpm dev
```

Depois, acesse `http://localhost:3000`.

## Variáveis de ambiente

Crie um arquivo `.env.local` a partir de `.env.example`.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Sem essas chaves, o login funciona em modo demonstração para navegar pelos perfis. Com as chaves configuradas, a aplicação usa `signInWithPassword` do Supabase.

## Perfis

- Administrador
- Direção
- Coordenação
- Professor
- Secretaria
- Responsável
- Estudante

## Módulos ativos

- Dashboard Executivo
- Perfil 360º do Estudante
- Aprendizagem 360º
- Observatório da Aprendizagem, com ENEM, SAEB, Aprova Brasil e simulados internos
- AEE e Educação Inclusiva
- Radar Escolar
- Busca Ativa
- Central de Contatos
- Painel da Diretora
- Calendário Inteligente
- Assistente Silva IA
- Portal da Família
- Portal do Professor
- Gestão de Servidores
- Central de Ocorrências
- Mural de Destaques
- Memória Silvandira
- Central de Documentos
- Estúdio de Comunicação
- Estúdio de Relatórios
- Central de Infraestrutura
- Central de Intervenção Pedagógica
- Central de Metas
- TV Digital Silvandira
- Aplicativo Mobile PWA
- BI Educacional
- Configurações

## Módulos removidos desta versão

A pedido da gestão, esta versão não exibe nem mantém páginas para: Sala de Situação, Formação Continuada, Central de Reuniões, Rede de Proteção, Pesquisa de Satisfação, Gestão de Projetos Escolares, Ofícios e Memorandos, Painel Financeiro da Associação, Central de Certificados, Portal de Transparência, Mapa 360º da Escola e Centro de Inteligência Educacional.

O antigo Painel ENEM e SAEB deixou de ser uma página separada e foi incorporado ao Observatório da Aprendizagem.

## Destaques por módulo

### Dashboard Executivo

Inclui cards de alunos presentes, alunos faltosos, frequência geral, servidores ausentes, avaliações programadas, eventos da semana, comunicados pendentes e alunos em risco. Também possui filtros por ano letivo, série, turma e turno, além de gráficos em Recharts para frequência, aprendizagem e ocorrências.

### Perfil 360º do Estudante

Página individual com foto, nome, matrícula, turma, série, turno, endereço, telefones, responsáveis, frequência, notas, simulados, recuperação, ocorrências, AEE, busca ativa, atendimentos e linha do tempo cronológica.

### Aprendizagem 360º

Módulo pedagógico com média geral, média por turma, média por série, média por área do conhecimento, mapa de aprendizagem, mapa de calor, ranking de evolução, alunos em atenção, plano de intervenção e relatórios automáticos.

### Observatório da Aprendizagem

Monitora evolução por bimestre, turma, área, estudante e comparativo entre anos. Também concentra ENEM, SAEB, Aprova Brasil e simulados internos com participação, desempenho, evolução, metas e gráfico de tendência.

### BI Educacional

Dashboards estratégicos para aprovação, reprovação, evasão, frequência, aprendizagem, busca ativa, AEE, simulados, ENEM e recuperação, com filtros por ano letivo, série, turma, turno e área do conhecimento.

### Portais e Gestão

O Portal da Família permite consultar frequência, notas, ocorrências, calendário, comunicados, justificativas, documentos e atendimentos. O Portal do Professor concentra turmas, frequência, notas, planejamento, avaliações, ocorrências, intervenções e relatórios. O Painel da Diretora reúne indicadores críticos, alunos em risco, turmas críticas, metas e alertas.

## Estrutura

```text
src/
  app/
    login/
    (app)/
      dashboard/
      perfil-360/
      aprendizagem-360/
      observatorio-aprendizagem/
      aee-educacao-inclusiva/
      radar-escolar/
      busca-ativa/
      central-contatos/
      painel-diretora/
      calendario-inteligente/
      assistente-silva-ia/
      portal-familia/
      portal-professor/
      gestao-servidores/
      central-ocorrencias/
      mural-destaques/
      memoria-silvandira/
      central-documentos/
      estudio-comunicacao/
      estudio-relatorios/
      central-infraestrutura/
      central-intervencao-pedagogica/
      central-metas/
      tv-digital-silvandira/
      aplicativo-mobile-pwa/
      bi-educacional/
      configuracoes/
  components/
    active-search/
    ai/
    auth/
    bi/
    charts/
    dashboard/
    digital-tv/
    director/
    documents/
    family/
    goals/
    highlights/
    inclusive-education/
    infrastructure/
    layout/
    learning/
    learning-observatory/
    memory/
    modules/
    occurrences/
    pedagogical-intervention/
    permissions/
    providers/
    pwa/
    reports-studio/
    staff-management/
    student-profile/
    teacher/
    ui/
  config/
  data/
  lib/
    supabase/
  types/
supabase/
  schema.sql
```

## Permissões

As regras ficam em `src/config/navigation.ts`. Cada item do menu declara os perfis autorizados em `allowedRoles`.

A proteção acontece em duas camadas:

- `middleware.ts`: redireciona acessos não autorizados antes da página carregar.
- `AppShell`: filtra o menu e corrige a navegação no cliente.

## Banco de dados

O arquivo `supabase/schema.sql` cria uma base inicial com perfis, estudantes, frequência, aprendizagem, contatos, eventos e tabelas de módulos preparados para Supabase. Também inclui Row Level Security e políticas iniciais por perfil.
