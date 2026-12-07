# PF2E Guide — projeto final mobile

[![CI](https://github.com/LucasTerrau/pf2e-guide/actions/workflows/ci.yml/badge.svg)](https://github.com/LucasTerrau/pf2e-guide/actions/workflows/ci.yml)

Aplicativo mobile de onboarding de Pathfinder 2e desenvolvido em React Native com Expo Router. A versão acadêmica combina uma trilha introdutória, consulta de regras, perfis de Jogador/Game Master, autenticação e CRUD de anotações.

## Requisitos demonstrados

- Navegação: Stack, Drawer, Tabs e Slot.
- Banco: Cloud Firestore para CRUD de anotações; fallback local para demonstração sem credenciais.
- Pesquisa: o campo da aba Buscar e o campo da Biblioteca pesquisam as anotações armazenadas no banco.
- Componentes: Button, Modal, Dropdown, Checkbox, RadioGroup e Toggle.
- Gesture: duplo toque em cards para favoritar.
- Animated.View: login, favorito, toggle e barra de progresso.
- Páginas obrigatórias: login, inicial, sobre e not found; o projeto possui páginas adicionais.
- Opcionais: tecnologia assistiva, autenticação com e-mail/senha e perfis com funções diferentes.

## Configurar o Firebase

1. Crie um projeto no Firebase Console.
2. Adicione um aplicativo Web ao projeto e copie a configuração.
3. Ative **Authentication > Sign-in method > Email/Password**.
4. Crie o **Cloud Firestore** em modo de produção.
5. Copie `.env.example` para `.env` e preencha as variáveis `EXPO_PUBLIC_FIREBASE_*`.
6. Publique as regras de `firestore.rules` no console do Firestore.

Sem `.env`, o app inicia em modo de demonstração local. Para testar o perfil de mestre nesse modo, entre com um e-mail iniciado por `gm`, por exemplo `gm@teste.com`.

## Instalação

```bash
npm install
npx expo start
```

Verificações:

```bash
npm run typecheck
npm run doctor
```

## Gerar APK

Instale e autentique o EAS CLI, depois execute:

```bash
npx eas-cli login
npm run build:apk
```

O perfil `preview` do `eas.json` gera um APK instalável.


## Integração contínua

O GitHub Actions roda o [`.github/workflows/ci.yml`](.github/workflows/ci.yml) a cada push na `Main` e em cada pull request:

1. instala as dependências com `pnpm install --frozen-lockfile`, que falha se o `pnpm-lock.yaml` estiver desatualizado;
2. confere os tipos com o TypeScript (`pnpm run typecheck`);
3. roda o `expo-doctor` (`pnpm run doctor`), que confere se as versões das dependências batem com o SDK do Expo;
4. monta o bundle JavaScript do Android com `expo export --platform android`, que falha se algum import ou arquivo estiver quebrado.

## Roteiro curto de apresentação

1. Mostrar cadastro e validação de e-mail.
2. Entrar como Jogador e apresentar Home, Tabs e Drawer.
3. Concluir uma lição e mostrar XP/Animated.View.
4. Criar, pesquisar, editar e excluir uma anotação do Firestore.
5. Favoritar um card com duplo toque.
6. Mostrar Dropdown, Modal, Checkbox, RadioGroup e Toggle.
7. Entrar como GM e mostrar o Painel do Mestre exclusivo.
8. Abrir Sobre, acessibilidade e página não encontrada.
