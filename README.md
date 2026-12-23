# DigitalAngelo

Site estático em HTML5, CSS3 e JavaScript. Sem dependências externas nem passo de compilação.

## Pré-visualização
Abre `index.html` ou serve a pasta com `python3 -m http.server 8000`.

## Contactos
O site permite preparar e copiar a mensagem sem associar um número pessoal. Quando quiseres ativar o WhatsApp, insere o número profissional dentro do elemento `#contact-phone` em `index.html`, com indicativo e apenas algarismos. O número ficará acessível no código público. O visitante confirma o envio no WhatsApp.

## Recursos
Os PNG originais encontram-se em `assets/Logotipo.png` e `assets/Certificado Anthropic.png`. DM Sans está alojada localmente, com licença OFL incluída.

## Vercel
Importa este repositório, seleciona o preset Other, mantém a raiz do projeto e não defines comando de build. A pasta de saída é a raiz. O ramo de produção é main.

## Alterações futuras
O repositório é a fonte de verdade. Trabalha a partir dos seus ficheiros atuais e envia cada alteração por commit; com a integração Vercel ativa, os commits no ramo de produção desencadeiam nova publicação.
