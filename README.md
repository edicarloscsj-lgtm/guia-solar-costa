# ☀️ Guia Solar da Costa

Catálogo de serviços e fornecedores do Condomínio Solar da Costa e da região.
O vizinho busca (pizza, gás, encanador…), filtra por categoria e chama direto
no WhatsApp do fornecedor — sem ficar perguntando no grupo.

- **Cadastro grátis** para qualquer negócio da região.
- **Plano Destaque: R$ 5/mês** via Pix manual — card dourado no topo da lista.
- Site 100% estático (um `index.html`), pensado para celular.
- Banco de dados gratuito no **Supabase**; sem ele, funciona em modo teste
  com `localStorage` (cadastros ficam só no aparelho de quem cadastrou).

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | O site inteiro (visual + lógica). Edite a seção `CONFIG` no topo do `<script>`. |
| `supabase.sql` | Cria a tabela `fornecedores` com segurança (RLS). Rodar uma vez. |
| `netlify.toml` | Configuração de publicação no Netlify. |
| `README.md` | Este guia. |

---

## Passo 1 — Banco gratuito no Supabase (10 min)

1. Crie a conta em <https://supabase.com> (pode entrar com o GitHub) e clique
   em **New project**. Nome: `guia-solar-costa`. Guarde a senha do banco.
   Plano **Free** é suficiente (500 MB — milhares de anúncios).
2. No menu lateral, abra **SQL Editor → New query**, cole todo o conteúdo de
   `supabase.sql` e clique em **Run**.
3. Vá em **Project Settings → API** e copie:
   - **Project URL** (ex.: `https://abcdefgh.supabase.co`)
   - **anon public** key (a chave pública — pode ficar no site, o RLS protege)
4. Abra o `index.html`, ache a seção `CONFIG` e preencha:

   ```js
   const CONFIG = {
     SUPABASE_URL: "https://abcdefgh.supabase.co",
     SUPABASE_ANON_KEY: "eyJhbGciOi...",
     PIX_KEY: "sua-chave-pix-aqui",        // ← sua chave Pix real
     PIX_NOME: "Guia Solar da Costa",
     ADMIN_WHATSAPP: "71992756180",        // ← seu WhatsApp com DDD
     DESTAQUE_PRECO: 5
   };
   ```

   ⚠️ **Nunca** coloque a chave `service_role` no site — ela ignora a segurança.
   Só a `anon public`.

### Como você aprova e ativa destaques

No Supabase: **Table Editor → fornecedores**.

- Cadastro novo chega com `aprovado = false` (não aparece no guia).
  Confira nome/WhatsApp e mude para `true` → aparece na hora.
- Pagou o Pix de R$ 5? Mude `destaque = true` e `destaque_ate` para
  hoje + 30 dias. Venceu e não renovou? Volte `destaque = false`
  (o anúncio continua no guia, só perde o topo).
- Spam ou anúncio errado: apague a linha.

> Dica: ative a notificação de cadastro novo criando um alerta simples —
> ou só confira a tabela 1x por dia no começo. Com poucos anúncios, basta.

## Passo 2 — GitHub (guardar o código)

Se o projeto ainda não está no GitHub:

1. Em <https://github.com/new>, crie o repositório `guia-solar-costa`
   (público ou privado — o Netlify lê os dois).
2. Na pasta do projeto:

   ```bash
   git init
   git add .
   git commit -m "Guia Solar da Costa v3"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/guia-solar-costa.git
   git push -u origin main
   ```

   Sem terminal? Use **Add file → Upload files** na página do repositório
   e arraste `index.html`, `supabase.sql`, `netlify.toml` e `README.md`.

## Passo 3 — Netlify (publicar, grátis)

**Opção A — ligado ao GitHub (recomendado):** cada `git push` republica sozinho.

1. Em <https://app.netlify.com>: **Add new site → Import an existing project → GitHub**.
2. Escolha o repositório `guia-solar-costa`.
3. Build command: **(vazio)**. Publish directory: **`.`** (o `netlify.toml` já diz isso).
4. **Deploy**. Em ~1 minuto o site está no ar num endereço tipo
   `guia-solar-costa.netlify.app` (dá pra renomear em **Site configuration →
   Change site name**).

**Opção B — arrastar e soltar:** em **Add new site → Deploy manually**,
arraste a pasta do projeto. Funciona, mas cada atualização é manual.

Domínio próprio (ex.: `guiasolarcosta.com.br`, ~R$ 40/ano no Registro.br) é
opcional: **Domain management → Add custom domain** no Netlify.

## Passo 4 — Cobrar o destaque (Pix manual, R$ 5/mês)

Sem gateway, sem taxa: o fluxo já está no site.

1. Fornecedor escolhe **⭐ Destaque** no cadastro → o site mostra sua chave
   Pix e o botão “Enviar comprovante no WhatsApp”.
2. Você confere o Pix de **R$ 5,00** na sua conta e o comprovante no WhatsApp.
3. No Supabase, marque `aprovado = true`, `destaque = true`,
   `destaque_ate = hoje + 30 dias`.
4. Perto do vencimento, mande um WhatsApp lembrando da renovação
   (“seu destaque vence dia X, renova por R$ 5?”). Quem não renovar
   volta a ser anúncio grátis — ninguém sai do guia.

A conta que interessa: 20 destaques = **R$ 100/mês** recorrentes de um
catálogo que se mantém sozinho. Depois, se crescer, dá pra automatizar a
cobrança (Mercado Pago/Asaas) — mas com R$ 5, o manual ganha de qualquer taxa.

## Divulgação na região

- Cole o link no grupo de WhatsApp do condomínio com uma frase só:
  “Vizinhos, montei o Guia Solar da Costa ☀️ serviços da região num lugar só.
  Quem vende/presta serviço pode cadastrar grátis: [link]”.
- QR code do link no quadro de avisos / elevador / portaria (gere grátis
  em qualquer gerador de QR e imprima).
- Cadastre você mesmo os 10 primeiros negócios conhecidos (com autorização
  deles) — catálogo vazio não atrai ninguém; catálogo com 10 atrai o 11º.
- Peça pra cada fornecedor compartilhar o link no status do WhatsApp.

## Manutenção

- **Trocar preço do destaque:** `DESTAQUE_PRECO` no `CONFIG` (e os textos
  “R$ 5” da página, se mudar o valor).
- **Nova categoria:** adicione em `CATEGORIES` no `index.html` **e** na
  lista do `check` em `supabase.sql` (rode o `alter table` correspondente).
- **Anúncio inicial:** o card “Edicarlos — Sites e Sistemas” está na
  constante `SEED` do `index.html`; edite ou apague quando o banco tiver
  anúncios reais.
- **Backup:** Supabase → Database → Backups (plano free guarda 7 dias),
  ou exporte a tabela em CSV pelo Table Editor de vez em quando.

---

## Atualização 23/12/2026 — lançamento, visitas e AdSense

### 🎉 Lançamento: 1º mês de Destaque grátis
- Banner de lançamento no topo + textos dos planos atualizados.
- Quem escolhe Destaque **não paga Pix no cadastro**: ao aprovar, marque no Supabase
  `destaque = true` e `destaque_ate = hoje + 30 dias`. Perto do vencimento, lembre
  no WhatsApp da renovação de R$ 5/mês; quem não renovar volta ao anúncio grátis.
- Pra encerrar a promoção: mude `LANCAMENTO_DESTAQUE_GRATIS` para `false` no
  `CONFIG` do `index.html` (volta a pedir Pix já no cadastro) e ajuste os textos.

### 👀 Contador de visitas
- Aparece no hero ("visitas ao guia") e no rodapé.
- Conta **1 visita por aparelho/dia** (refresh não infla).
- Com Supabase conectado: grava na tabela `visitas` (rode o `supabase.sql`
  atualizado) e lê o total real de todos os visitantes. Sem banco: fallback
  `localStorage` (só neste aparelho).
- Relatório por dia: consulta comentada no fim do `supabase.sql`.

### 💰 Pronto para AdSense (requisitos)
- Páginas institucionais criadas e linkadas no rodapé: `sobre.html`,
  `privacidade.html` (com cláusula de cookies/AdSense e LGPD), `contato.html`
  (WhatsApp + e-mail) e `termos.html`.
- `ads.txt` placeholder na raiz — após a aprovação, descomente e troque
  `pub-XXXXXXXXXXXXXXXX` pelo seu ID real de publisher.
- SEO: meta description, canonical, Open Graph, Twitter card, `robots.txt`,
  `sitemap.xml` e schema.org `WebSite` com `SearchAction` no `index.html`.
- Comentário no `<head>` de todas as páginas indicando onde colar o script
  do AdSense (`ca-pub-XXXX`) após a aprovação — **não invente o ID**.
- ⚠️ AdSense exige **domínio próprio** (netlify.app não aprova) e conteúdo
  com valor: catálogo com anúncios reais + páginas institucionais ajuda,
  mas considere registrar um domínio (ex.: guiasolarcosta.com.br) e
  atualizar canonical/sitemap/robots para ele antes de submeter.
