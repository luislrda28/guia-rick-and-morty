# Guia Rick and Morty

Página única (single page) que funciona como um guia de personagens do universo de Rick and Morty. A listagem principal mostra os personagens da série em fichas com imagem, nome, status (vivo, morto ou desconhecido), espécie e origem, com filtro por status. A listagem secundária reúne uma seleção de episódios favoritos, com código, nome e data de exibição. O projeto foi desenvolvido em React, TypeScript e CSS como Trabalho de Conclusão da Disciplina.

Autor: Luís Otávio Rodrigues da Silva

## Como executar

É preciso ter o [Node.js](https://nodejs.org/) instalado.

```bash
npm install
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Fonte dos dados

- **Personagens (listagem principal):** carregados da API pública [Rick and Morty API](https://rickandmortyapi.com/), pelo endereço `https://rickandmortyapi.com/api/character`, com `fetch` dentro de `useEffect`. A API devolve os 20 primeiros personagens, e os dados são convertidos para o formato do projeto (por exemplo, o status `Alive` vira `vivo`).
- **Episódios favoritos (listagem secundária):** vetor de objetos declarado no código, em `src/data/episodios.ts`.

Enquanto os personagens carregam, a página mostra cards de esqueleto animados. Se a requisição falhar, aparece uma mensagem de erro com um botão para tentar novamente.

## Tecnologias

- React
- TypeScript
- Vite
- CSS
