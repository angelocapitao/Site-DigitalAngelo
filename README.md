# DigitalAngelo

Website estático em HTML5, CSS3 e JavaScript. Sem dependências externas nem passo de compilação.

## Pré-visualização
Abre `index.html` ou serve a pasta com `python3 -m http.server 8000`.

## Contactos
No `index.html`, troca os quatro marcadores pelos contactos reais (rodapé e JSON-LD onde aplicável):
- `[WHATSAPP_COM_INDICATIVO]`: número internacional incluindo indicativo, sem espaços ou sinal +.
- `[EMAIL]`
- `[LINKEDIN]`
- `[INSTAGRAM]`

Enquanto não houver um número válido, a ação de envio copia a mensagem, em vez de abrir uma ligação inválida. A página não recolhe dados.

## Recursos
Os PNG originais encontram-se em `assets/Logotipo.png` e `assets/Certificado Anthropic.png`. DM Sans está alojada localmente, com licença OFL incluída.

## Vercel
Importa este repositório, seleciona o preset Other, mantém a raiz do projeto e não defines comando de build. A pasta de saída é a raiz. O ramo de produção é main. Atualiza os contactos antes de divulgar a página.

## Alterações futuras
O repositório é a fonte de verdade. Trabalha a partir dos seus ficheiros atuais e envia cada alteração por commit; com a integração Vercel ativa, os commits no ramo de produção desencadeiam nova publicação.
