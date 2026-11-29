# Match Night

**One padel match, four outputs.** A match recap template built with [Hyper Elements](https://github.com/hyper-elements/hyper-elements): one data file and one set of components render as

| Output | Root | For |
|---|---|---|
| Email | `<Email>` | The result, sent to all four players the morning after |
| Web page | `<Page>` | A public match page to drop in the club group chat |
| PDF scorecard | `<Document>` | One A4 page for the club noticeboard |
| Share card | `<Canvas>` | A 1080×1080 image for Instagram and WhatsApp |

| Email | Web page |
|---|---|
| ![Email](docs/email.png) | ![Web page](docs/page.jpg) |

| Share card | PDF scorecard |
|---|---|
| ![Share card](docs/card.png) | ![PDF scorecard](docs/scorecard.png) |

The art comes from [OFF THE GLASS](https://github.com/Ashish-Soni08/off-the-glass), my concept art for an arcade padel game starring my real padel crew, made with Hy-Image-3.5.

## Run it

```bash
npm install
npm run check     # validate every design, with email client checks
npm run render    # writes out/designs/: email.html + email.txt, page.html, scorecard.pdf, card.png
npm run dev       # live preview of every design on 127.0.0.1
```

## How it's built

```
src/match.ts           the match: teams, sets, stats, player of the match (edit this)
src/theme.ts           the night-court theme: navy glass, court blue, ball yellow
src/MatchNight.tsx     the sections: hero, scoreline, stats, player of the match, next up, next fixture, footer
assets/                web copies of the court art (the email's 16:7 band, a 1600px copy for the page) and
                       Katharina's player-of-the-match portrait (full size for the PDF, 800px for the web)
scripts/hy-image.mjs   makes new art with Hy-Image-3.5-preview on GMI Cloud (key in .env, which git ignores)
prompts/               the prompt behind each generated image
designs/email.tsx      <Email>: the score in the header, then the detail
designs/page.tsx       <Page>: full-width art, then a wide column (score, stats) and a narrow one (player, next up)
designs/scorecard.tsx  <Document>: white A4, scoreline and stats side by side, player of the match, next fixture
designs/card.tsx       <Canvas>: headline, court art and the set scores
designs/fonts/         Inter (SIL OFL) for the PDF and the image, which draw only the fonts they're given
```

Every output is built from the same sections and the same theme. Change a score in `src/match.ts`, run `npm run render`, and every output updates, including the WON label and the bold winning sets, which are worked out from the scores.

## How Hyper Elements is used

- **One component tree, four roots.** The sections in `src/MatchNight.tsx` are plain Hyper Elements components (`Section`, `Row`, `Column`, `Heading`, `Text`, `Table`, `Image`). Each file in `designs/` wraps them in `<Email>`, `<Page>`, `<Document>` or `<Canvas>` and picks the sections and layout for that output.
- **One theme.** `defineTheme` in `src/theme.ts` holds the palette as tokens, a heading scale, named styles (`band`, `card`, `eyebrow`) applied with `style={{ apply: [...] }}`, and a `formats.email` override that gives the email solid divider lines, because classic Outlook ignores transparency.
- **A layout per output.** The page puts score and stats in a wide column beside a narrow one that stacks on phones. The A4 scorecard sets score and stats side by side and adds a `PageFooter` with `PageNumber`. The share card is a fixed 1080×1080 `Canvas`.
- **PDF and PNG.** The CLI draws the `Document` with `@hyper-elements/react/pdf` and the `Canvas` with `@hyper-elements/react/image`, using the Inter WOFF files in `designs/fonts/`.
- **Checks.** `npm run check` runs Hyper Elements' validation, lint and email-client checks: 0 errors, 0 warnings. Along the way they caught a blue label failing contrast on grey and a letter-spacing value the renderers don't accept.

## Template challenge

Built for the Hyper Elements Template Challenge (November 2026).

## License

MIT for the code. The OFF THE GLASS artwork belongs to its author; see that repository.
