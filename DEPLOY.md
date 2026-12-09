# Deploy em arthurgranito.com

**Recomendação:** hospedar na **Vercel** (grátis, feita pelos criadores do Next.js) e só apontar o DNS do domínio na Hostinger pra lá. Você **não precisa** de plano de hospedagem da Hostinger nem usar a VPS pra isso.

Por que não a VPS? Funciona, mas aí você cuida de Node, nginx, SSL, atualizações e uptime. Na Vercel cada `git push` publica sozinho, com HTTPS, CDN global e preview de cada branch. A VPS fica livre pros seus backends (Spring, Django etc.).

---

## 1. Subir o projeto na Vercel (uns 3 min)

1. Entre em https://vercel.com e faça login **com o GitHub**.
2. **Add New → Project** e importe o repositório `arthurgranito/portfolio`.
3. A Vercel detecta Next.js sozinha. Não mude nada e clique em **Deploy**.
4. Em ~1 min o site estará no ar em algo como `portfolio-xxxx.vercel.app`.

> Se o código novo ainda estiver numa branch (ex.: `claude/...`), faça o merge na `main` antes, ou em **Settings → Git → Production Branch** escolha a branch certa.

## 2. Adicionar o domínio na Vercel

1. No projeto: **Settings → Domains**.
2. Adicione `arthurgranito.com`. Quando ela perguntar, aceite também adicionar `www.arthurgranito.com` redirecionando pro domínio principal.
3. A Vercel vai mostrar os registros DNS que você precisa criar. **Use exatamente os valores que ela mostrar.** Normalmente são:

| Tipo  | Nome  | Valor                                            |
|-------|-------|--------------------------------------------------|
| A     | `@`   | `216.198.79.1` (ou `76.76.21.21`, o que a Vercel indicar) |
| CNAME | `www` | `cname.vercel-dns.com` (ou o CNAME específico que ela mostrar) |

## 3. Configurar o DNS na Hostinger

1. hPanel → **Domínios** → `arthurgranito.com` → **DNS / Nameservers** (zona DNS).
2. Confirme que os nameservers são os da Hostinger (`ns1.dns-parking.com` / `ns2.dns-parking.com`). Se estiverem, você edita a zona ali mesmo.
3. **Apague** os registros que conflitam:
   - Qualquer registro **A** com nome `@` (geralmente aponta pro "parking" da Hostinger).
   - Qualquer registro **AAAA** com nome `@`, se existir.
   - O **CNAME** `www` antigo, se existir.
4. **Crie** os dois registros da tabela acima (A `@` e CNAME `www`). TTL pode ficar o padrão.
5. Não mexa em registros **MX/TXT** se você usa e-mail no domínio.

## 4. Esperar e verificar

- Propagação costuma levar de **5 min a 1 h** (às vezes até 24 h).
- Na tela de Domains da Vercel, os dois domínios vão ficar com ✅ **Valid Configuration**. O certificado HTTPS é emitido automaticamente.
- Pra checar de fora: https://dnschecker.org/#A/arthurgranito.com

Pronto. A partir daí, todo `git push` na branch de produção publica o site sozinho.

---

## Depois do deploy (vale muito pra recrutador)

- **LinkedIn:** coloque `arthurgranito.com` em *Informações de contato → Site* e no topo do "Sobre".
- **GitHub:** no perfil, campo *Website*.
- **Currículo:** troque links soltos por `arthurgranito.com`.
- **Google:** cadastre o domínio no [Google Search Console](https://search.google.com/search-console) e envie `https://arthurgranito.com/sitemap.xml` (o sitemap já é gerado pelo site).
- **Preview de link:** o site já gera uma imagem Open Graph. Teste colando o link no LinkedIn Post Inspector: https://www.linkedin.com/post-inspector/

---

## Alternativa: rodar na sua VPS da Hostinger

Só se você quiser mesmo. Resumo:

```bash
# na VPS (Ubuntu), com Node 20+ instalado
git clone https://github.com/arthurgranito/portfolio.git && cd portfolio
npm ci && npm run build
npx pm2 start "npm start -- -p 3000" --name portfolio
```

Depois: nginx como proxy reverso de `arthurgranito.com` → `127.0.0.1:3000`, SSL com `certbot --nginx`, e no DNS da Hostinger um registro **A `@`** e **A `www`** apontando pro IP da VPS. A cada atualização: `git pull && npm ci && npm run build && pm2 restart portfolio`.
