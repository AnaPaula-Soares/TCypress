# 🧪 Automação de Testes E2E com Cypress - Projeto TCypress

## 🎯 Visão Geral do Projeto

Este projeto é um portfólio de automação de testes End-to-End (E2E) desenvolvido com **Cypress**, focado em demonstrar a aplicação de boas práticas de desenvolvimento de testes, como o padrão **Page Object Model (POM)** e a utilização de dados dinâmicos com o **Faker.js**. O objetivo principal é garantir a qualidade e a funcionalidade de um fluxo de cadastro e de limpeza de formulário em uma aplicação web.

O projeto foi estruturado para ser um *showcase* de habilidades em automação, cobrindo desde a configuração do ambiente até a execução e manutenção dos testes.

## 🛠️ Tecnologias e Ferramentas Utilizadas

| Tecnologia/Ferramenta | Versão | Descrição |
| :--- | :--- | :--- |
| **Cypress** | `^14.0.1` | Framework de testes E2E moderno e rápido. |
| **@faker-js/faker** | `^10.1.0` | Biblioteca para geração de dados de teste dinâmicos e realistas. |
| **JavaScript** | ES6+ | Linguagem de programação principal para escrita dos testes. |
| **Node.js** | - | Ambiente de execução para o Cypress e gerenciamento de pacotes. |
| **Page Object Model (POM)** | - | Padrão de design para organização e manutenção do código de teste. |

## ⚙️ Estrutura do Projeto

A organização do projeto segue a convenção do Cypress, com a adição de uma camada de abstração para o Page Object Model e a separação clara dos cenários de teste:

```
tcypress-project/
├── cypress/
│   ├── e2e/             # Arquivos de especificação dos testes (Test Specs)
│   │   ├── cadastroform.cy.js     # Teste de fluxo de Cadastro com sucesso
│   │   └── cadastroformlimpar.cy.js # Teste de funcionalidade de Limpar Formulário
│   ├── fixtures/        # Dados estáticos externos (ex: massas de teste)
│   │   └── example.json
│   ├── pages/           # Implementação do Page Object Model (POM)
│   │   ├── cadastroform.js      # Page Object para a tela de Cadastro
│   │   └── cadastroformlimpar.js # Page Object para a funcionalidade de Limpar
│   └── support/         # Comandos customizados e configurações globais
│       ├── commands.js
│       └── e2e.js
├── node_modules/        # Dependências do projeto
├── package.json         # Metadados e scripts do projeto
└── README_PORTFOLIO.md  # Este arquivo
```

## 💡 Destaques da Automação

### 1. Page Object Model (POM)

O projeto adota o **Page Object Model (POM)** para:

*   **Reutilização de Código:** Centralizar os seletores e métodos de interação com a página em classes dedicadas.
*   **Manutenção Simplificada:** Alterações na interface do usuário (UI) exigem modificações apenas nos arquivos de Page Object, sem impactar a lógica dos testes.
*   **Legibilidade:** Os testes se tornam mais limpos e focados na lógica de negócio, utilizando métodos de alto nível (ex: `cadastroPage.preencherFormulario()`).

### 2. Geração de Dados Dinâmicos com Faker.js

A utilização do `@faker-js/faker` demonstra a capacidade de criar dados de teste **dinâmicos e únicos** a cada execução. Isso é crucial para evitar colisões de dados em ambientes de teste e simular cenários mais próximos da realidade, como:

*   Geração de nomes, e-mails e outros campos de formulário válidos.
*   Aumento da robustez dos testes ao não depender de dados estáticos.

## 🚀 Como Executar o Projeto

Siga os passos abaixo para configurar e executar os testes em sua máquina local.

### Pré-requisitos

Certifique-se de ter o **Node.js** instalado em sua máquina.

### Instalação

1.  Clone o repositório:
    ```bash
    git clone https://github.com/AnaPaula-Soares/TCypress.git
    cd TCypress
    ```

2.  Instale as dependências do projeto:
    ```bash
    npm install
    ```

### Execução dos Testes

O projeto já possui scripts definidos no `package.json` para facilitar a execução.

#### 1. Execução via Test Runner (Interface Gráfica)

Este método é ideal para desenvolvimento e *debugging*.

```bash
npm run cypress:open
```

Ao executar o comando, o Test Runner do Cypress será aberto. Selecione os arquivos `cadastroform.cy.js` ou `cadastroformlimpar.cy.js` para iniciar a execução interativa.

#### 2. Execução via Linha de Comando (Headless)

Este método é recomendado para integração contínua (CI) e execução rápida.

```bash
npm run cypress:run
```

## 📈 Resultados e Artefatos

Após a execução dos testes, o Cypress gera artefatos importantes para análise:

*   **Screenshots:** Capturas de tela são salvas automaticamente em `cypress/screenshots/` em caso de falha no teste.
*   **Vídeos:** Um vídeo da execução de cada especificação de teste é gravado por padrão e salvo em `cypress/videos/`.

Estes artefatos são cruciais para a análise de falhas e para a comprovação da execução dos testes.

## ✍️ Contribuição

Sinta-se à vontade para fazer *fork* deste projeto, sugerir melhorias ou adicionar novos cenários de teste.

1.  Faça o *fork* do projeto.
2.  Crie uma *branch* para sua funcionalidade (`git checkout -b feature/nova-funcionalidade`).
3.  Faça o *commit* de suas alterações (`git commit -m 'feat: Adiciona nova funcionalidade'`).
4.  Faça o *push* para a *branch* (`git push origin feature/nova-funcionalidade`).
5.  Abra um *Pull Request*.

## 🧑‍💻 Autor

**Ana Paula Soares**

*   [Link para o seu GitHub](https://github.com/AnaPaula-Soares)
*   [Link para o seu LinkedIn (Sugestão: Adicionar link do LinkedIn aqui)]

---
*Este README foi gerado para fins de portfólio, destacando as melhores práticas de automação de testes.*


ao vivo
