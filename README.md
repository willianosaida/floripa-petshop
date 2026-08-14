# Floripa PetShop — Landing Page

## 1. Identificação do projeto

- **Projeto:** Landing page comercial para o pet shop fictício "Floripa PetShop"
- **Autor:** Willian Osaida
- **Curso:** Introdução à Programação Front-End e Back-End (IP 20h A)
- **Atividade:** Desafio Extra — Ciclo 2 da Carreira Tech (SCTEC / SENAI-SC)
- **Data de entrega:** Agosto de 2026

## 2. Sobre o projeto

O Floripa PetShop é um pet shop fictício localizado em Florianópolis (SC). O objetivo
deste projeto foi desenvolver, do zero, uma landing page funcional e responsiva que
funcione como um "cartão de visitas digital" da marca, apresentando os serviços
oferecidos, a identidade visual do negócio e um canal de contato para novos clientes.

A identidade visual foi construída em tons de **verde**, **branco** e **preto**,
transmitindo a ideia de natureza, confiança e cuidado, valores associados ao
atendimento de animais de estimação. As fontes utilizadas foram **Fredoka**
(títulos, com visual arredondado e amigável) e **Nunito** (textos), ambas importadas
do Google Fonts.

## 3. Descrição das etapas de desenvolvimento

O desenvolvimento foi dividido nas seguintes etapas:

1. **Planejamento:** leitura do documento de requisitos do desafio e definição do
   nome, identidade visual e estrutura de seções da página (destaque, sobre,
   serviços e contato).
2. **Estruturação em HTML:** criação da marcação semântica da página, com as tags
   `header`, `nav`, `main`, `section`, `article` e `footer`, organizando o conteúdo
   em blocos lógicos e acessíveis.
3. **Estilização em CSS:**
   - Definição de variáveis de cor e tipografia (`:root`) para manter consistência
     visual em todo o projeto;
   - Construção da seção de destaque (hero) utilizando `position: relative` no
     contêiner da imagem e `position: absolute` para sobrepor a ilustração do pet
     e o selo de "10 anos de experiência";
   - Uso de **Flexbox** na seção "Sobre" para organizar o texto e os indicadores
     (pets atendidos, anos de experiência, clientes satisfeitos) lado a lado;
   - Uso de **CSS Grid** (`grid-template-columns: repeat(auto-fit, minmax(...))`)
     na seção de serviços para exibir os cards de forma responsiva;
   - Aplicação de `aspect-ratio: 1/1` nos ícones dos cards de serviço para manter
     proporções consistentes independentemente do tamanho da tela;
   - Criação de media queries para adaptar o layout a celulares e tablets.
4. **Interatividade em JavaScript:**
   - Menu responsivo (abrir/fechar) para dispositivos móveis;
   - Botão flutuante de "voltar ao topo" que aparece durante a rolagem da página;
   - Atualização automática do ano no rodapé;
   - Validação básica do formulário de contato, verificando campos obrigatórios
     (nome e mensagem) e o formato do e-mail digitado, exibindo mensagens de erro
     ou de sucesso ao usuário sem a necessidade de um servidor back-end.
5. **Testes e ajustes finais:** verificação da responsividade em diferentes
   tamanhos de tela e revisão geral do código antes da entrega.

## 4. Estrutura de arquivos

```
floripa-petshop/
├── index.html          → estrutura principal da página
├── css/
│   └── style.css       → estilização (cores, layout, responsividade)
├── js/
│   └── script.js       → interatividade e validação do formulário
├── images/
│   ├── paw.svg          → ícone da logo (pata)
│   └── hero-pet.svg      → ilustração da seção de destaque
└── documentacao.md      → este arquivo
```

## 5. Guia rápido de como executar o projeto localmente

Não é necessário instalar nenhum programa ou dependência, pois o projeto foi feito
apenas com HTML, CSS e JavaScript puros (sem frameworks ou back-end).

Para visualização rápida no navegador: [Acesse o Floripa PetShop](https://willianosaida.github.io/floripa-petshop/) 

1. Extraia o arquivo `.zip` recebido em uma pasta no seu computador.
2. Entre na pasta `floripa-petshop`.
3. Dê um duplo clique no arquivo **`index.html`** — ele abrirá automaticamente no
   seu navegador padrão (Google Chrome, Firefox, Edge, etc.).
4. Pronto! A página estará funcionando localmente, incluindo o menu responsivo e a
   validação do formulário de contato.

> Dica: também é possível abrir o projeto com a extensão "Live Server" do Visual
> Studio Code, clicando com o botão direito sobre o `index.html` e selecionando
> "Open with Live Server".

## 6. Considerações finais

Este projeto foi desenvolvido como parte de um desafio extra do curso de
Introdução à Programação Front-End e Back-End, com o objetivo de praticar e
consolidar os conhecimentos adquiridos em HTML, CSS, JavaScript e lógica básica
de programação, aplicando-os em um contexto próximo à realidade do mercado de
tecnologia.
