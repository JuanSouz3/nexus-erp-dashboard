Nexus ERP Dashboard

Dashboard de gestão empresarial desenvolvido como projeto pessoal de estudo e portfólio, com foco na criação de uma interface para controle financeiro e administrativo de empresas.

O Nexus ERP Dashboard busca reunir, em uma única aplicação, páginas para visualização de indicadores, clientes, vendas e relatórios, seguindo a proposta de um sistema ERP (Enterprise Resource Planning).

«Status do projeto: Front-end em desenvolvimento. O back-end será desenvolvido em uma etapa futura.»

📌 Sobre o projeto

O Nexus ERP Dashboard está sendo desenvolvido gradualmente, começando pela construção e pelo aperfeiçoamento da interface visual, da navegação e da organização dos arquivos.

Atualmente, o projeto utiliza HTML, CSS e JavaScript. A próxima etapa será desenvolver o back-end para possibilitar o processamento e a persistência de dados, além de implementar funcionalidades completas de gestão empresarial.

🚀 Páginas e recursos

- Dashboard: painel principal com indicadores e informações gerais.
- Clientes: interface destinada à organização de informações de clientes.
- Vendas: página dedicada ao acompanhamento de vendas.
- Relatórios: área destinada à apresentação de informações e indicadores.
- Login: estrutura inicial da tela de autenticação.
- Menu lateral (Sidebar): componente de navegação entre as páginas.

Nesta versão, os recursos estão limitados ao que foi implementado no front-end. Os indicadores e dados apresentados podem ser demonstrativos, sem integração com banco de dados ou processamento por um servidor.

🛠️ Tecnologias utilizadas

- HTML5 — estrutura das páginas.
- CSS3 — estilização e organização visual.
- JavaScript — interações e comportamentos da interface.

📂 Estrutura de pastas

A organização dos arquivos deve ser mantida para que os caminhos relativos utilizados no código funcionem corretamente.

nexus-erp-dashboard/
│
├── assents/
│   ├── script.js
│   └── styles.css
│
├── componentes/
│   └── sidebar.html
│
├── login/
│   ├── login.css
│   ├── login.html
│   └── login.js
│
├── Pages/
│   ├── index.html
│   ├── clientes.html
│   ├── vendas.html
│   └── relatorios.html
│
└── README.md

📁 Descrição dos diretórios

"assents/"

Armazena os arquivos de estilos e scripts utilizados na interface principal.

- "styles.css": define os estilos visuais do dashboard.
- "script.js": contém as interações e os comportamentos implementados em JavaScript.

"componentes/"

Armazena componentes HTML reutilizáveis.

- "sidebar.html": contém a estrutura do menu lateral de navegação.

"login/"

Reúne os arquivos relacionados à tela de login.

- "login.html": estrutura da página.
- "login.css": estilos da tela de login.
- "login.js": comportamentos e interações da página.

"Pages/"

Contém as páginas principais do dashboard.

- "index.html": página inicial do painel.
- "clientes.html": interface de clientes.
- "vendas.html": interface de vendas.
- "relatorios.html": interface de relatórios.

Importante: os nomes das pastas devem ser mantidos exatamente como apresentados, incluindo a grafia "assents", o nome "componentes" e o "P" maiúsculo de "Pages", pois os caminhos podem diferenciar maiúsculas e minúsculas dependendo do ambiente.

💻 Como baixar e executar o projeto

1. Baixar o repositório

É possível clonar o projeto utilizando Git:

git clone https://github.com/JuanSouz3/nexus-erp-dashboard.git

Outra opção é acessar o repositório no GitHub, clicar em Code → Download ZIP e extrair o arquivo baixado.

2. Abrir o projeto

Abra a pasta raiz "nexus-erp-dashboard/" em um editor de código, como o Visual Studio Code.

Mantenha a estrutura de diretórios apresentada neste documento. Caso os arquivos sejam movidos ou renomeados, os caminhos correspondentes no código também precisarão ser atualizados.

3. Executar no navegador

Recomenda-se utilizar a extensão Live Server no Visual Studio Code:

1. Abra a pasta raiz do projeto.
2. Instale a extensão Live Server, caso ainda não esteja instalada.
3. Abra o arquivo "Pages/index.html".
4. Clique com o botão direito e selecione Open with Live Server.

O servidor local permite executar a interface por meio de HTTP e facilita o carregamento de componentes HTML externos, caso sejam utilizados recursos como "fetch()".

4. Verificar os caminhos dos arquivos

Os caminhos relativos são calculados a partir da localização do arquivo que faz a referência.

Por exemplo, considerando a estrutura apresentada:

- Uma página dentro de "Pages/" precisa acessar os arquivos da pasta "assents/" por meio do caminho relativo apropriado.
- A sidebar deve ser referenciada a partir de sua localização em "componentes/sidebar.html".
- Os arquivos da tela de login estão dentro de "login/", portanto seus caminhos são diferentes dos caminhos das páginas do dashboard.

Se algum estilo, script ou componente não for carregado, verifique os caminhos no HTML e eventuais erros no console do navegador.

⚙️ Estado atual e limitações

O Nexus ERP Dashboard encontra-se na etapa de desenvolvimento do front-end.

Atualmente:

- A interface visual está sendo construída e aperfeiçoada.
- As páginas estão organizadas em arquivos separados.
- O menu lateral está estruturado como componente reutilizável.
- As interações dependem do que já foi implementado no JavaScript.
- Não há, nesta etapa, um back-end integrado responsável por processar e persistir os dados.
- Os indicadores não devem ser considerados dados financeiros reais.
- A tela de login ainda não representa um sistema de autenticação seguro para produção.

Portanto, esta versão tem finalidade demonstrativa e educacional, não devendo ser utilizada para administrar informações financeiras reais.

🗺️ Próximas etapas

O desenvolvimento está planejado para evoluir em etapas:

Etapa 1 — Aperfeiçoamento do front-end

- [ ] Refinar o layout e a responsividade.
- [ ] Melhorar a navegação entre as páginas.
- [ ] Padronizar os componentes e os estilos.
- [ ] Revisar os caminhos e a organização dos arquivos.

Etapa 2 — Desenvolvimento do back-end

- [ ] Definir a arquitetura do servidor e da API.
- [ ] Integrar um banco de dados.
- [ ] Implementar cadastro e gerenciamento de clientes.
- [ ] Implementar registro e acompanhamento de vendas.
- [ ] Desenvolver o processamento dos indicadores financeiros.
- [ ] Implementar autenticação e controle de acesso seguros.

Etapa 3 — Integração e testes

- [ ] Integrar o front-end à API.
- [ ] Validar os dados recebidos e enviados.
- [ ] Testar os fluxos principais da aplicação.
- [ ] Revisar a segurança e corrigir vulnerabilidades.

🎯 Objetivo educacional

Este projeto faz parte do meu processo de aprendizagem em desenvolvimento web e da construção do meu portfólio profissional na área de tecnologia.

O objetivo é aplicar conhecimentos de HTML, CSS e JavaScript e, futuramente, aprofundar os estudos em desenvolvimento back-end, bancos de dados, integração de sistemas e segurança de aplicações.

👨‍💻 Autor

Juan Souza

- GitHub: "@JuanSouz3" (https://github.com/JuanSouz3)
- Repositório: "Nexus ERP Dashboard" (https://github.com/JuanSouz3/nexus-erp-dashboard)

---

Projeto pessoal em desenvolvimento contínuo.
