# ULTRON Mobile

Protótipo PWA instalável, com interface vermelha/metálica, chat, entrada de voz pelo navegador e leitura das respostas em voz alta.

## O que já funciona
- Interface responsiva para celular.
- Chat conectado ao endpoint `/api/chat`.
- Entrada de voz pelo reconhecimento do navegador (quando suportado).
- Resposta falada usando a síntese de voz do Android/navegador.
- Manifest e service worker para instalação como PWA.

## O que é necessário para ter respostas reais
O projeto precisa de um servidor Node.js e uma chave da API OpenAI. A chave fica somente no servidor, nunca no HTML/app.

1. Instale Node.js 18 ou superior.
2. Na pasta do projeto, execute `npm install`.
3. Defina a variável `OPENAI_API_KEY` no ambiente do servidor. Opcionalmente, defina `OPENAI_MODEL`.
4. Execute `npm start`.
5. Abra o endereço HTTPS do servidor no Chrome do Android.
6. No Chrome, menu ⋮ > Adicionar à tela inicial / Instalar app.

Exemplo local:
- Windows PowerShell: `$env:OPENAI_API_KEY="sua-chave"; npm start`
- Linux/macOS: `OPENAI_API_KEY="sua-chave" npm start`

## Importante
- Este ZIP contém o código-fonte, não um APK compilado.
- Para instalar como PWA, hospede o projeto em um servidor HTTPS. A API de voz pode variar conforme navegador.
- Chamadas à API podem gerar custos na conta OpenAI. Defina limites de uso e nunca compartilhe sua chave.
- O protótipo não tem acesso irrestrito ao Android. Abrir apps, alterar configurações e executar ações do sistema exigem integração Android nativa, permissões e confirmação do usuário.
- Não publique o servidor sem autenticação, limites de requisição e proteção contra abuso.
