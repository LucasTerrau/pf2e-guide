# Mudanças implementadas — PF2E Guide 2.0

## Núcleo do produto

- Trilha de aprendizado com três protocolos iniciais.
- Pré-requisitos, XP, nível, progresso e desbloqueio sequencial.
- Avaliações com RadioGroup, feedback em Modal e conclusão persistida.
- Home reformulada para priorizar onboarding em vez de catálogo.

## Firebase

- Dependência `firebase` instalada.
- Firebase Authentication com e-mail e senha.
- Cadastro com nome e perfil Jogador/Game Master.
- Verificação de formato de e-mail, envio de verificação e recuperação de senha.
- Perfil salvo em `users/{uid}` no Firestore.
- CRUD de anotações em `users/{uid}/notes/{noteId}`.
- Pesquisa textual sobre as anotações carregadas do banco.
- Regras de segurança incluídas em `firestore.rules`.
- Modo local de demonstração quando o `.env` não estiver configurado.

## Requisitos acadêmicos

- Stack, Drawer, Tabs e Slot preservados.
- Mais de seis páginas.
- Button, Modal, Dropdown, Checkbox, RadioGroup e Toggle como componentes.
- Duplo toque para favoritar.
- Animated.View no login, favoritos, toggle e progresso.
- Página exclusiva para Game Master.
- Alto contraste e redução de movimento.
- Página de login, inicial, sobre e not found.
- `eas.json` preparado para gerar APK no perfil preview.

## Correções

- Favoritos agora usam chave composta por tipo e ID.
- JSON local possui tratamento de erro.
- Removidas funções simuladas de “lembrar acesso”.
- Corrigidas descrições de Golpe Reativo e das versões de Curar.
- Corrigidos textos editoriais em dicas.
- Dependências alinhadas ao Expo SDK 52.
- TypeScript estrito e verificação de símbolos não utilizados passam sem erros.
- Export Android realizado com sucesso.
