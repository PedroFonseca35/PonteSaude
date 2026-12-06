# Ponte Saúde

# Tema: Limitação de Acesso a Dados Estratégicos do Território para Tomadores de Decisão em Saúde

## Desafio CORETO

* **Link do Coreto:** [https://coreto.app.emprel.gov.br/banco-de-bo/limitacao-de-acesso-a-dados-estrategicos-do-territorio-para-tomadores-]

## Sumário
 
1. [Descrição do projeto](#1-descrição-do-projeto)
2. [Problema](#2-problema)
3. [Objetivos](#3-objetivos)
4. [Funcionalidades implementadas](#4-funcionalidades-implementadas)
5. [Funcionalidades pendentes](#5-funcionalidades-pendentes)
6. [Tecnologias](#6-tecnologias)
7. [Arquitetura da solução](#7-arquitetura-da-solução)
8. [Pré-requisitos](#8-pré-requisitos)
9. [Instalação, configuração e execução](#9-instalação-configuração-e-execução)
10. [Variáveis de ambiente](#10-variáveis-de-ambiente)
11. [Equipe](#11-equipe)

## 1. Descrição do projeto
 
O **Ponte Saúde** é um web app com duas frentes de uso:

- **Coleta de campo:** o ACS registra pelo celular alertas da microárea (surto, falta de medicamento, falta de equipe ou risco de saneamento).
- **Painel integrado:** coordenadores de USF e gestores dos Distritos Sanitários filtram alertas por distrito, tipo e prioridade, atualizam o andamento e coordenam a resposta.

**Fluxo:** Registro em campo (ACS) → Triagem (coordenação da USF) → Conclusão (gestão do distrito), com rastreamento por status.

## 2. Problema

Gestores de saúde do Recife enfrentam dificuldades para acessar dados estratégicos do território, o que compromete o planejamento e atrasa a resposta às demandas locais. O problema atinge do gestor ao Agente Comunitário de Saúde (ACS), que identifica necessidades em campo sem um canal simples para registrar ocorrências e acompanhar resoluções. Consolidar essa visão por bairro e Distrito Sanitário visa agilizar a tomada de decisão e acelerar a distribuição de recursos e insumos.

## 3. Objetivos

### Objetivo geral
Desenvolver um web app para registro de alertas territoriais de saúde em campo e acompanhamento em painel integrado entre os 8 Distritos Sanitários (DS I a DS VIII), orientando a tomada de decisão e a distribuição equitativa de equipes, insumos e ações.

### Objetivos específicos
- **Coleta mobile:** disponibilizar ao ACS um formulário de campo para celular e tablet.
- **Registro padronizado:** capturar distrito, bairro, tipo, prioridade, ponto de referência e descrição, sem dados sensíveis de pacientes.
- **Painel analítico:** exibir indicadores e filtros por distrito, tipo de alerta e prioridade.
- **Rastreamento:** acompanhar o fluxo de cada alerta pelos status *Pendente*, *Em triagem* e *Resolvido*.
- **Controle de acesso:** restringir ações e visibilidade por perfil (ACS, Coordenador da USF e Gestor do Distrito).
- **Segurança no banco:** persistir dados com regras de segurança aplicadas diretamente no banco de dados.
- **Escalabilidade:** estruturar a base para mapa por distrito e integração com sistemas de saúde.

## 4. Funcionalidades implementadas

- **Autenticação e perfis:** login com e-mail e senha sem cadastro aberto, dividido em três perfis: ACS, Coordenador USF e Gestor do Distrito.
- **Rotas:** ACS acessa apenas a coleta de campo; coordenadores e gestores acessam também o painel.
- **Cabeçalho:** exibe o nome do profissional logado e botão de logout.
- **Coleta de campo:** formulário com distrito sanitário, bairro, tipo de alerta, prioridade, ponto de referência/microárea e descrição. Inclui validação de campos obrigatórios, alerta de privacidade (sem dados sensíveis), bloqueio de duplo envio e feedback de sucesso/erro.
- **Painel integrado:**
  - **Indicadores dinâmicos:** total de registros, alertas críticos e demandas resolvidas, atualizados conforme os filtros.
  - **Filtros:** por distrito sanitário, tipo de alerta e prioridade, com opção de limpeza.
  - **Tabela de alertas:** ordenada do mais recente ao mais antigo, com etiquetas de prioridade/status, alteração de status na linha e modal de detalhes.
- **Fluxo de status por perfil:** coordenador alterna entre *Pendente* e *Em triagem*; apenas o gestor conclui como *Resolvido* (validado na interface e no banco).
- **Banco de dados e segurança:** persistência no Supabase (PostgreSQL) com políticas de *Row Level Security* (RLS) por perfil.
- **Responsividade:** formulário adaptado para celular/tablet e painel para desktop.

## 5. Funcionalidades pendentes

- **Vínculo territorial:** associar cada perfil a um Distrito Sanitário para autopreencher o distrito do ACS e restringir a visualização do coordenador ao seu território.
- **Gestão de usuários:** tela administrativa para cadastro e desativação de profissionais sem acesso direto ao Supabase.
- **Recuperação de senha:** fluxo de redefinição de credenciais.
- **Mapa territorial:** visualização geográfica da concentração de alertas por Distrito Sanitário.
- **Suporte offline (PWA):** instalação como aplicativo e fila local para envio de alertas sob conexão instável.
- **Integração com sistemas do SUS:** conexão com bases municipais e nacionais (e-SUS APS e SINAN).
- **Exportação de relatórios:** geração de arquivos a partir dos dados filtrados no painel.
- **Histórico de auditoria:** registro cronológico das alterações de status de cada alerta.
- **Testes automatizados:** cobertura de testes para fluxos críticos e regras de acesso.
- **Deploy:** publicação do sistema em ambiente de produção.
- **Validação em campo:** testes de usabilidade e fluxo com ACS, coordenadores e gestores.

## 6. Tecnologias

| Tecnologia | Uso |
| :--- | :--- |
| React 19 | Interface baseada em componentes |
| Vite 8 | Servidor de desenvolvimento e build |
| React Router 7 | Roteamento e proteção por perfil |
| Supabase (PostgreSQL) | Banco de dados, autenticação e RLS |
| @supabase/supabase-js | Integração do front-end com o Supabase |
| CSS puro | Estilização e responsividade |
| ESLint | Padronização de código |
| Git e GitHub | Versionamento de código |

## 7. Arquitetura da solução

A aplicação é uma *Single Page Application* (SPA) em React que se comunica diretamente com o Supabase, sem necessidade de servidor *back-end* próprio. As permissões são reforçadas no banco de dados por políticas de *Row Level Security* (RLS), garantindo que as regras de acesso funcionem mesmo em requisições diretas fora da interface.

```text
Navegador (React + React Router)
        |
        |  @supabase/supabase-js (chave pública / anon key)
        v
Supabase
  ├── Auth: login por e-mail e senha
  ├── API REST sobre o PostgreSQL
  └── PostgreSQL com RLS: tabelas `perfis` e `ocorrencias`

  pontesaude/
  src/
    components/
      Layout.jsx            # Cabeçalho, navegação e rodapé
      RotaProtegida.jsx     # Bloqueio de rotas conforme o perfil
      CardKpi.jsx           # Cartão de indicador (KPI)
      ModalDetalhes.jsx     # Modal com detalhes completos do alerta
    config/
      app.js                # Nome e subtítulo da plataforma
    contexts/
      AuthContext.js        # Contexto e hook `useAuth`
      AuthProvider.jsx      # Gerenciamento de sessão, login e logout
    data/
      constantes.js         # Distritos, tipos, prioridades, status e papéis
    pages/
      LoginPage.jsx         # Tela de login
      RegistroPage.jsx      # Formulário de coleta em campo
      AdminPage.jsx         # Painel de acompanhamento e gestão
    services/
      supabase.js           # Inicialização do cliente Supabase
      ocorrencias.js        # Operações de listar, criar e atualizar alertas
    App.jsx                 # Definição de rotas
    main.jsx                # Ponto de entrada da aplicação
    index.css               # Estilos globais e responsividade
```

### Modelo de dados

**Tabela `ocorrencias`**

| Coluna | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | `bigint` / `identity` | Identificador único do alerta |
| `distrito` | `text` | Distrito Sanitário (`DS I` a `DS VIII`) |
| `bairro` | `text` | Bairro onde o alerta foi identificado |
| `tipo_alerta` | `text` | Categoria ou tipo do alerta territorial |
| `prioridade` | `text` | Nível de prioridade (`Baixa`, `Média`, `Alta` ou `Crítica`) |
| `referencia` | `text` | Ponto de referência ou microárea |
| `descricao` | `text` | Relato objetivo da situação (sem dados pessoais) |
| `status` | `text` | Estado atual (`Pendente`, `Em triagem` ou `Resolvido`) |
| `data_criacao` | `timestamptz` | Data e hora de criação geradas automaticamente |
| `criado_por` | `uuid` | Identificador do usuário autenticado que criou o registro |

**Tabela `perfis`**

| Coluna | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | `uuid` | Chave vinculada ao usuário na autenticação do Supabase (`auth.users`) |
| `nome` | `text` | Nome exibido no sistema |
| `papel` | `text` | Perfil de acesso (`ACS`, `Coordenador USF` ou `Gestor do Distrito`) |

### Perfis e permissões

| Ação | ACS | Coordenador USF | Gestor do Distrito |
| :--- | :--- | :--- | :--- |
| Registrar alerta de campo | Sim | Sim | Sim |
| Acessar o painel e a lista de alertas | Não | Sim | Sim |
| Alterar status entre *Pendente* e *Em triagem* | Não | Sim | Sim |
| Marcar alerta como *Resolvido* | Não | Não | Sim |

## 8. Pré-requisitos

- **Node.js** (versão LTS recente) e **npm**
- **Git**
- Conta no **Supabase** (`supabase.com`)
- Navegador web atualizado

## 9. Instalação, configuração e execução
 
### 9.1 Clonar e instalar
 
```bash
git clone [URL-DO-REPOSITORIO]
cd [NOME-DO-REPOSITORIO]/pontesaude
npm install
```
 
### 9.2 Criar o projeto no Supabase
 
1. Crie um projeto no Supabase.
2. Abra o **SQL Editor** e execute o script abaixo, que cria as tabelas, a função de papel e as regras de acesso:
 
```sql
create table perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null,
  papel text not null check (papel in ('ACS','Coordenador USF','Gestor do Distrito'))
);
 
alter table perfis enable row level security;
 
create policy "ver proprio perfil" on perfis
  for select to authenticated using (id = auth.uid());
 
create function public.papel_atual() returns text
language sql stable security definer set search_path = public as $$
  select papel from public.perfis where id = auth.uid()
$$;
 
create table ocorrencias (
  id bigint generated always as identity primary key,
  distrito text not null check (distrito in ('DS I','DS II','DS III','DS IV','DS V','DS VI','DS VII','DS VIII')),
  bairro text not null,
  tipo_alerta text not null,
  prioridade text not null check (prioridade in ('Baixa','Média','Alta','Crítica')),
  referencia text,
  descricao text not null,
  status text not null default 'Pendente (ACS)' check (status in ('Pendente (ACS)','Em Triagem (USF)','Resolvido (Distrito)')),
  data_criacao timestamptz not null default now(),
  criado_por uuid default auth.uid() references auth.users(id)
);
 
alter table ocorrencias enable row level security;
 
create policy "equipe cria alertas" on ocorrencias
  for insert to authenticated
  with check (papel_atual() is not null);
 
create policy "gestao le alertas" on ocorrencias
  for select to authenticated
  using (papel_atual() in ('Coordenador USF','Gestor do Distrito'));
 
create policy "gestao atualiza alertas" on ocorrencias
  for update to authenticated
  using (papel_atual() in ('Coordenador USF','Gestor do Distrito'))
  with check (
    papel_atual() = 'Gestor do Distrito'
    or (papel_atual() = 'Coordenador USF' and status in ('Pendente (ACS)','Em Triagem (USF)'))
  );
```
 
### 9.3 Criar os usuários e os perfis
 
1. No Supabase, abra **Authentication**, depois **Users**, e use **Add user** com **Create new user** para criar um usuário de cada perfil, marcando **Auto Confirm User**.
2. Desative o cadastro aberto de novos usuários nas configurações de autenticação.
3. No **SQL Editor**, vincule cada usuário ao seu perfil, trocando os e-mails pelos criados:
 
```sql
insert into perfis (id, nome, papel)
select id, 'Nome do ACS', 'ACS' from auth.users where email = 'email-do-acs';
 
insert into perfis (id, nome, papel)
select id, 'Nome do Coordenador', 'Coordenador USF' from auth.users where email = 'email-do-coordenador';
 
insert into perfis (id, nome, papel)
select id, 'Nome do Gestor', 'Gestor do Distrito' from auth.users where email = 'email-do-gestor';
```
 
### 9.4 Configurar as variáveis de ambiente
 
Veja a seção 10.
 
### 9.5 Executar
 
```bash
npm run dev
```
 
O sistema abre em `http://localhost:5173`. Se o Vite se comportar de forma estranha após instalar pacotes ou não funcionar, use `npm run dev -- --force`.

## 10. Variáveis de ambiente
 
O projeto lê o endereço e a chave pública do Supabase de variáveis de ambiente. Nenhuma credencial é gravada no código-fonte.
 
1. Na pasta `pontesaude`, crie um arquivo chamado `.env.local`, ao lado do `package.json`.
2. Preencha com os dados do seu projeto, que ficam em **Project Settings**, **API**, no Supabase:
 
```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-publishable-key
```

## 11. Equipe

* **Projeto:** Ponte Saúde

| Nome completo | Matrícula | Principais contribuições |
| :--- | :--- | :--- |
| Pedro Henrique Félix da Fonseca | 01528288 | Líder do projeto, coordenação, estrutura do repositório, desenvolvimento do front-end em React, autenticação e perfis de acesso |
| Julya Sally Marques de Souza | 01616110 | Desenvolvimento e gestão de requisitos |
| Pedro Queiroz | 01566248 | Modelagem do banco de dados, dados simulados e integração com o Supabase |
