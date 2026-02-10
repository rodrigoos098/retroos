# RetroOS

RetroOS é um emulador de Super Nintendo (SNES) baseado em web, desenvolvido com React e WebAssembly. O projeto visa fornecer uma interface minimalista para execução de ROMs diretamente no navegador, sem a necessidade de plugins ou instalações locais.

## Tecnologias Utilizadas

- **React 19**: Biblioteca UI para gerenciamento de estado e componentes.
- **Nostalgist**: Wrapper de emulação que facilita a integração com o Libretro.
- **Snes9x Core**: Motor de emulação compilado para WebAssembly (WASM).
- **Tailwind CSS**: Framework CSS para estilização utilitária.
- **Lucide React**: Biblioteca de ícones.

## Funcionalidades

- **Execução Local**: As ROMs são processadas inteiramente no lado do cliente. Nenhum arquivo é enviado para servidores externos.
- **Filtro CRT**: Simulação visual de scanlines para estética retro.
- **Modo Tela Cheia**: Suporte nativo à API de Fullscreen do navegador.
- **Interface Responsiva**: Design adaptável a diferentes resoluções de tela.

## Compatibilidade de Arquivos

O sistema suporta exclusivamente arquivos destinados ao console Super Nintendo Entertainment System (SNES).
- Extensões suportadas: `.sfc`, `.smc`, `.zip` (contendo uma ROM válida).

## Mapeamento de Controles (Teclado)

| Botão SNES | Tecla PC |
| :--- | :--- |
| **D-Pad** | Setas do Teclado |
| **A** | Z |
| **B** | X |
| **X** | A |
| **Y** | S |
| **L** | Q |
| **R** | W |
| **Start** | Enter |
| **Select** | Shift |

## Como rodar localmente

Como o projeto utiliza ES Modules e `importmap`, é necessário um servidor estático para evitar problemas de CORS e resolução de módulos.

1. Clone o repositório.
2. Certifique-se de que o `index.html` e os arquivos `.tsx` estão na mesma estrutura.
3. Inicie um servidor estático (ex: `npx serve .` ou `live-server`).
4. Acesse via `localhost`.

## Licença

Este projeto utiliza o core Snes9x, que possui sua própria licença de uso. O frontend é distribuído sob licença MIT.