# SEO del template

I metadati sono centralizzati in `src/layouts/Layout.astro` tramite
`astro-seo`; le pagine impostano le proprietà SEO sul componente `Layout`.
Il dominio canonico proviene da `site` in `astro.config.mjs`. Il valore
iniziale è `https://www.example.com`: sostituiscilo con il dominio del sito
derivato prima della pubblicazione. La configurazione mostra un avviso se il
dominio è ancora un placeholder.

L'italiano è la lingua predefinita e l'inglese usa il prefisso `/en/`, secondo
`src/i18n/config.ts`. Le traduzioni del titolo e della descrizione del sito
sono in `src/i18n/locales/it.json` e `src/i18n/locales/en.json`.

## Proprietà SEO

Imposta le proprietà sul componente `Layout` della pagina. Le proprietà sono
facoltative a livello TypeScript, ma il layout interrompe la build delle
pagine pubbliche se mancano titolo specifico (per le pagine diverse dalla
home), descrizione o anteprima social valida.

| Proprietà                        | Tipo                                          | Comportamento                                                              |
| -------------------------------- | --------------------------------------------- | -------------------------------------------------------------------------- |
| `title`                          | `string`                                      | Titolo della pagina; la home usa il nome del sito come valore predefinito. |
| `titleTemplate`                  | `string`                                      | Modello del titolo; default `%s — {site.title}`.                           |
| `titleDefault`                   | `string`                                      | Titolo di fallback; default `site.title` nella lingua corrente.            |
| `description`                    | `string`                                      | Descrizione della pagina; obbligatoria per le pagine pubbliche.            |
| `path`                           | `string`                                      | Percorso della pagina; usa una stringa vuota per la home.                  |
| `canonical`                      | `string`, `URL` oppure `null`                 | Sostituisce il canonical generato; `null` lo omette.                       |
| `noindex`                        | `boolean`                                     | Esclude la pagina dall'indicizzazione.                                     |
| `nofollow`                       | `boolean`                                     | Impedisce ai crawler di seguire i link.                                    |
| `noarchive` / `nocache`          | `boolean`                                     | Aggiunge la direttiva robots corrispondente.                               |
| `robotsExtras`                   | `string`                                      | Direttive robots aggiuntive; default `max-image-preview:large`.            |
| `languageAlternates`             | `{ href: string \| URL; hrefLang: string }[]` | URL delle sole versioni linguistiche pubblicate.                           |
| `ogImage`                        | `string` oppure `ImageMetadata`               | Immagine social; URL HTTPS, risorsa in `public/` o immagine importata.     |
| `ogImageAlt`                     | `string`                                      | Testo alternativo dell'immagine social.                                    |
| `ogImageWidth` / `ogImageHeight` | `number`                                      | Dimensioni effettive per immagini passate come stringa.                    |
| `ogImageType`                    | `string`                                      | MIME type per immagini passate come stringa.                               |
| `ogTitle` / `ogDescription`      | `string`                                      | Testi social specifici; altrimenti derivati dai metadati della pagina.     |
| `ogType`                         | `website`, `article`, `book`, `profile`       | Tipo Open Graph; default `website`.                                        |
| `twitterCard`                    | `summary` oppure `summary_large_image`        | Formato della card X.                                                      |
| `openGraph` / `twitter`          | Oggetti definiti in `src/utils/seo.ts`        | Configurazione diretta dei metadati social.                                |
| `extend`                         | Oggetto `astro-seo`                           | Permette di aggiungere elementi `link` e `meta`.                           |

`astro-seo` supporta anche proprietà aggiuntive, inoltrate dal layout. Per i
tipi e le opzioni complete consulta [la documentazione di astro-seo](https://github.com/jonasmerlin/astro-seo)
e `src/utils/seo.ts`.

Open Graph e Twitter Card vengono generati quando si passa `ogImage` oppure si
configura `openGraph` direttamente. L'immagine deve essere raggiungibile via
HTTPS e avere un testo alternativo: usa `ogImageAlt` con la scorciatoia oppure
`openGraph.image.alt` con la configurazione diretta. Non vengono inventati
account social. Le immagini importate da `src/assets/` forniscono dimensioni e
formato tramite i metadati Astro; per file in `public/`, specifica i dati
effettivi quando disponibili.

La home usa l'icona Astro importata da
`src/assets/astro-icon-light-gradient.png` per l'anteprima social. Sostituisci
l'immagine nelle pagine iniziali quando il sito derivato dispone di un asset
proprio. Il template non genera automaticamente dati strutturati JSON-LD:
aggiungili solo se i contenuti del sito derivato li giustificano.

## Lingue, URL e indicizzazione

- `html lang`, canonical e `og:locale` seguono la lingua della pagina.
- La home genera automaticamente `hreflang` per italiano, inglese e
  `x-default`; per le pagine interne, specifica `languageAlternates` solo
  quando le route tradotte sono effettivamente pubblicate.
- `getPagePath()` normalizza slash, query string e frammenti. Il canonical usa
  il percorso della pagina e `Astro.site`, a meno che non venga fornito un
  valore esplicito.
- La route 404 è esclusa dall'indice e dalla sitemap. In sviluppo tutte le
  pagine ricevono `noindex`; una build di produzione applica le direttive
  previste per le pagine pubbliche.
- La sitemap è generata da `@astrojs/sitemap` e filtra i percorsi tramite
  `src/utils/seo-paths.ts`. `src/pages/robots.txt.ts` pubblica il riferimento
  alla sitemap.

Per escludere una pagina stabilmente, aggiorna `excludedSeoPaths` in
`src/utils/seo-paths.ts`: la sola proprietà `noindex` non viene letta dal
filtro della sitemap. Non bloccare in `robots.txt` una pagina che deve
comunicare `noindex`; i crawler devono poter leggere la direttiva.

## Verifica

`pnpm run build` genera il sito statico e avvia il test
`tests/build/validate-build.test.mjs`,
che verifica l'HTML pubblicato, i metadati richiesti, i canonical, gli ID e le
destinazioni dei collegamenti locali. Per una verifica manuale:

1. Controlla che il dominio `site` sia quello del sito derivato.
2. Esamina titolo, descrizione, canonical, direttive robots e immagine social
   nelle pagine generate in `dist/`.
3. Dopo la pubblicazione, verifica URL e header effettivi sul provider scelto
   e invia la sitemap agli strumenti per webmaster usati dal progetto.
4. Se aggiungi JSON-LD, valida la struttura e assicurati che descriva contenuti
   realmente visibili e aggiornati.

`public/_headers` è un esempio per provider che supportano il formato
`_headers`; un file statico non imposta autonomamente gli header HTTP. Verifica
le regole sul provider di hosting effettivo. Per l'esempio Cloudflare Pages
consulta [Setup](SETUP.md#cloudflare-pages).

## Fonti

- [Astro: configurazione `site` e `trailingSlash`](https://docs.astro.build/en/reference/configuration-reference/)
- [Astro: integrazione sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- [Google: canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google: noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Google: criteri per i dati strutturati](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [Cloudflare Pages: configurazione degli header](https://developers.cloudflare.com/pages/configuration/headers/)
