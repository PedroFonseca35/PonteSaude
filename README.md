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
11. [Proteção de dados](#11-proteção-de-dados)
12. [Equipe](#12-equipe)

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
| ESLint | Padronização e lint de código |
| Git e GitHub | Versionamento de código |
| [Trello / GitHub Projects] | Gestão de tarefas e acompanhamento |

## Equipe

* **Ponte Saúde**
* **Integrantes e Responsabilidades:**
  * **Pedro Henrique Félix da Fonseca** — Líder do Projeto, Desenvolvedor front-end em React.
  * **Julya** — Desenvolvedora e Gestora de Requisitos.
  * **Pedro Queiroz** — Modelagem do banco de dados, dados simulados e integração com o Supabase.



## Objetivo da Solução e Público Beneficiado

* **Objetivo:** Criar um web app para que os agentes registrem alertas territoriais de saúde em campo e os gestores acompanhem esses dados em um painel integrado, orientando a tomada de decisão e a distribuição de recursos entre os 8 Distritos Sanitários (DS I a DS VIII).

* **Público Beneficiado:** 
- **Agentes Comunitários de Saúde (ACS):** registram alertas da sua microárea pelo celular, com poucos toques.
- **Coordenadores das Unidades de Saúde da Família (USF):** recebem os alertas, fazem a triagem e organizam o atendimento local.
- **Gestores e supervisores dos Distritos Sanitários:** acompanham os indicadores por território e decidem onde direcionar equipes, insumos e campanhas.
- **População dos bairros atendidos**, beneficiada por respostas mais rápidas e mais bem direcionadas.

## Funcionalidades Previstas (Versão 1.0)

1. **Coleta de campo:** Formulário para o ACS registrar alertas com distrito sanitário, bairro, tipo de alerta, nível de prioridade, ponto de referência e descrição, sem dados pessoais de pacientes.
2. **Painel integrado:** Indicadores no topo (total de registros, alertas de prioridade crítica e demandas resolvidas) e filtros por distrito sanitário, tipo de alerta e prioridade.
3. **Fila de acompanhamento:** Fila de Acompanhamento em Tabela: Lista ordenada das ocorrências mais recentes para a mais antiga, com selo visual de prioridade e alteração de status na própria linha (Pendente pelo ACS, Em triagem pela USF e Resolvido pelo Distrito).
4. **Detalhes da ocorrência:** Botão que abre uma janela com informações do alerta, incluindo ponto de referência e descrição.
5. **Acesso por perfil:** Login com identificação do profissional e visualização para cada nível de atuação (ACS, coordenador de USF e gestor do distrito).

## Tecnologias previstas

- **Front-end:** React com Vite, React Router e CSS
- **Banco de dados e autenticação:** Supabase
- **Controle de versão:** Git e GitHub
- **Gestão do projeto:** TRELLO
- **Hospedagem:** a definir

