# Tempestar

<p align="center">**Collaborative Ideation Platform**</p>

<p align="center">Transformando ideias individuais em decisões coletivas.</p>

<p align="center">Projeto pessoal · Desenvolvimento individual · Full-stack</p>

---

## Sobre o projeto

O **Tempestar** é um projeto pessoal de desenvolvimento de uma plataforma de ideação colaborativa, criado com o objetivo de ajudar equipes a transformar problemas em soluções por meio de processos estruturados de criatividade, colaboração e tomada de decisão.

O projeto está sendo idealizado e desenvolvido integralmente por mim, desde a concepção da proposta e definição dos requisitos até o design das interfaces, criação da identidade visual e implementação da aplicação mobile e do backend.

A proposta surgiu da necessidade de tornar os processos de ideação mais organizados, inclusivos e eficientes, evitando que boas ideias sejam perdidas ou que decisões dependam exclusivamente das opiniões dominantes de uma equipe.

A plataforma reúne diferentes técnicas de ideação em um único ambiente digital, conduzindo os participantes desde a geração inicial de ideias até a seleção de uma solução baseada em critérios.

## Desenvolvimento individual

O Tempestar é desenvolvido individualmente, sem uma equipe de desenvolvimento. Sou responsável por todas as etapas de construção do produto, assumindo diferentes funções ao longo do projeto.

Minha atuação abrange:

- **Concepção do produto:** identificação do problema, definição da proposta de valor e planejamento das funcionalidades.
- **UI/UX Design:** planejamento da experiência do usuário, estruturação dos fluxos de navegação e organização das interfaces.
- **Prototipação:** criação dos protótipos das telas e interações do aplicativo utilizando Figma.
- **Identidade visual:** criação e desenvolvimento da identidade visual do Tempestar.
- **Design gráfico:** elaboração de todos os desenhos, ilustrações e elementos gráficos utilizados no projeto.
- **Desenvolvimento mobile:** construção da aplicação utilizando React Native e TypeScript.
- **Desenvolvimento backend:** estruturação da API e implementação das regras de negócio com Java e Spring Boot.
- **Arquitetura de software:** planejamento da organização modular, modelagem de dados e comunicação entre os componentes do sistema.

A proposta é desenvolver um produto completo, acompanhando individualmente todo o ciclo de desenvolvimento, desde a ideia inicial até sua implementação e evolução.

## Design, UI/UX e Identidade Visual

Toda a concepção visual do Tempestar foi desenvolvida por mim, incluindo a identidade visual, os desenhos, as ilustrações e a prototipação das interfaces.

O processo de design contempla:

- Prototipação das telas no Figma.
- Planejamento dos fluxos de navegação e interação.
- Estruturação visual das funcionalidades.
- Criação de desenhos e elementos gráficos próprios.
- Desenvolvimento da identidade visual do aplicativo.
- Definição de cores, tipografia e composição dos elementos da interface.
- Busca por consistência visual e facilidade de utilização.

## Problema que busco resolver

- **Participação desigual:** algumas pessoas dominam as discussões, enquanto outras têm dificuldade para contribuir.
- **Perda de ideias:** contribuições importantes acabam esquecidas ou dispersas em diferentes ferramentas.
- **Falta de estrutura:** técnicas de ideação são aplicadas sem uma sequência ou orientação adequada.
- **Decisões subjetivas:** ideias são escolhidas pela preferência do grupo, sem critérios consistentes de avaliação.

## Principais funcionalidades

O desenvolvimento está organizado em releases, com foco inicial em um MVP (Minimum Viable Product).

### MVP — Release 1

- Autenticação e gerenciamento de usuários.
- Criação de equipes e gerenciamento de participantes.
- Organização de projetos e desafios.
- Sessões colaborativas em tempo real.
- Trilhas personalizáveis de técnicas de ideação.
- Brainstorming, Brainwriting e Crazy 8s.
- Agrupamento e organização de ideias.
- Votação por pontos com resultados ocultos até a revelação.
- Avaliação de ideias por matriz de critérios ponderados.
- Registro de decisões e relatórios das sessões.

### Evoluções planejadas

**Release 2**

- Brainwriting 6-3-5.
- SCAMPER e Seis Chapéus do Pensamento.
- C-Box e SWOT.
- Ficha estruturada da ideia vencedora.
- Geração de backlog inicial.
- Assistente de IA para apoiar a facilitação.

**Release 3**

- Expansão da biblioteca de técnicas.
- Novas ferramentas de associação e criatividade.
- Funcionalidades adicionais de validação de ideias.

## Diferenciais do projeto

**1. Participação equilibrada**

Brainwriting individual, anonimato e votação cega ajudam a reduzir a influência de opiniões dominantes.

**2. Ideação guiada**

Cada técnica possui etapas, instruções, regras e duração definida.

**3. Trilhas de atividades**

Diferentes técnicas podem ser combinadas em uma única sessão, permitindo que as ideias evoluam ao longo do processo.

**4. Divergência e convergência**

O sistema separa a geração livre de ideias da etapa de avaliação, evitando julgamentos prematuros.

**5. Decisões orientadas por critérios**

A seleção das ideias utiliza votação por pontos e matriz ponderada, considerando desejabilidade, viabilidade técnica e viabilidade econômica.

## Arquitetura e tecnologias

O projeto foi planejado com uma arquitetura cliente-servidor, utilizando um backend modular e uma aplicação mobile.

### Design

- Figma
- UI/UX Design
- Prototipação de interfaces
- Identidade visual
- Design gráfico

### Mobile

- React Native
- Expo
- TypeScript
- Expo Router
- TanStack Query
- Zustand
- React Hook Form
- Zod

### Backend

- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- JWT
- WebSocket com STOMP
- REST API

### Banco de dados e infraestrutura

- PostgreSQL
- Flyway
- Docker
- Docker Compose

### Qualidade e testes

- JUnit 5
- Mockito
- AssertJ
- Spring Boot Test
- Testcontainers
- Maestro
- k6
- JaCoCo
- Swagger / OpenAPI

*As tecnologias representam a stack definida para o projeto; sua implementação e integração serão documentadas conforme o desenvolvimento avançar.*

## Decisões de engenharia

| Decisão | Estratégia |
|---|---|
| Arquitetura | Monólito modular em camadas |
| Comunicação | REST + WebSocket |
| Autenticação | JWT com refresh token rotativo |
| Persistência | PostgreSQL + Flyway |
| Organização | Separação por módulos de domínio |
| Tempo real | Eventos WebSocket com STOMP |
| Segurança | Controle de acesso por papéis e equipes |

### Organização do backend

```text
backend/
├── auth/
├── user/
├── team/
├── project/
├── technique/
├── journey/
├── session/
├── idea/
├── voting/
├── evaluation/
├── report/
├── realtime/
└── shared/
```

Cada módulo possui camadas específicas para API, aplicação, domínio e infraestrutura.

### Comunicação em tempo real

- **REST:** responsável pelas operações, validações e regras de negócio.
- **WebSocket (STOMP):** responsável pela distribuição de eventos e atualização das sessões.

O servidor é a autoridade sobre o estado das sessões e o tempo de cada atividade, evitando divergências entre os dispositivos dos participantes.

## Qualidade de software

A estratégia de testes contempla:

- **Testes unitários:** regras de negócio, cálculos, votação e transições de estado.
- **Testes de integração:** endpoints, autenticação e persistência no PostgreSQL.
- **Testes de tempo real:** comunicação WebSocket e regras de visibilidade.
- **Testes E2E:** validação dos principais fluxos da aplicação mobile.
- **Testes de carga:** comportamento das sessões com múltiplos participantes.

## Roadmap

| Etapa | Objetivo |
|---|---|
| F0 | Configuração da infraestrutura e arquitetura |
| F1 | Autenticação e gerenciamento de equipes |
| F2 | Projetos, sessões e comunicação em tempo real |
| F3 | Geração e organização de ideias |
| F4 | Votação, avaliação e tomada de decisão |
| F5 | Testes, documentação e demonstração |
| F6 | Evoluções e funcionalidades da Release 2 |

## Objetivo técnico

Além de desenvolver uma solução para um problema real, o Tempestar é uma oportunidade de aprofundar conhecimentos e aplicar diferentes competências na construção de um produto digital completo:

- Concepção e planejamento de produtos.
- UI/UX Design e prototipação.
- Identidade visual e design gráfico.
- Desenvolvimento mobile.
- Desenvolvimento backend.
- Arquitetura de software.
- Modelagem de bancos de dados.
- APIs REST e comunicação em tempo real.
- Segurança e autenticação.
- Testes automatizados.
- Integração contínua e qualidade de software.

## Status do projeto

**Em desenvolvimento — planejamento e implementação do MVP.**

O Tempestar é um projeto pessoal de desenvolvimento individual. Este repositório documenta minha evolução na construção do produto, incluindo decisões de design, identidade visual, arquitetura, implementação das funcionalidades e melhorias contínuas.

---

**Idealizado e desenvolvido individualmente por Victor Hugo Cortez de Souza**
