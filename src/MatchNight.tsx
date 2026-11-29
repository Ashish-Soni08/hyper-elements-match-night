import {
  Column,
  Divider,
  Heading,
  Image,
  Link,
  Row,
  Section,
  Span,
  Table,
  TableCell,
  TableRow,
  Text,
  token,
} from "@hyper-elements/react";
import { type Match, winner } from "./match";

export const setsWon = (m: Match, side: 0 | 1) => m.sets.filter((s) => s[side] > s[1 - side]).length;
export const setLine = (m: Match) => m.sets.map((s) => s.join("–")).join(", ");

/** A small "WON" label beside the winning team: clearer than bold alone, and in every font. */
export function WonTag() {
  return (
    <Span style={{ backgroundColor: token("colors.ball"), color: token("colors.ink"), fontSize: 11, fontWeight: 800, letterSpacing: 1 }}>
      {" WON "}
    </Span>
  );
}

type HeroProps = {
  m: Match;
  /** The art: the full 16:9 court, or the shorter 16:7 band the email uses. */
  image?: Match["hero"];
  imageWidth?: number | "100%";
  /** The result under the headline, so it's the first thing read. */
  showScore?: boolean;
};

export function Hero({ m, image = m.hero, imageWidth = "100%", showScore = false }: HeroProps) {
  const w = winner(m);
  const loser = w === m.home ? m.away : m.home;
  return (
    <Section
      tokens={{ colors: { foreground: "#FFFFFF" } }}
      style={{ apply: ["band"], backgroundColor: token("colors.ink") }}
    >
      <Text style={{ apply: ["eyebrow"], color: token("colors.ball") }}>
        {m.league} · {m.round}
      </Text>
      <Heading level={1}>{m.headline}</Heading>
      {showScore ? (
        <Row style={{ gap: 16, alignItems: "center" }} stackOnMobile={false}>
          <Column style={{ width: 96 }}>
            <Heading level={2} style={{ fontSize: 40, lineHeight: 1, color: token("colors.ball") }}>
              {`${setsWon(m, 0)}–${setsWon(m, 1)}`}
            </Heading>
          </Column>
          <Column>
            <Text style={{ color: "#FFFFFF", fontWeight: 700 }}>
              {w.name} beat {loser.name}
            </Text>
            <Text style={{ color: "#B8C4D3" }}>{setLine(m)}</Text>
          </Column>
        </Row>
      ) : (
        <Text style={{ color: "#B8C4D3" }}>{m.summary}</Text>
      )}
      <Image src={image} alt={`Padel court in ${m.court}`} style={{ width: imageWidth, borderRadius: 12, alignSelf: "center" }} />
    </Section>
  );
}

/** `showTotal={false}` where the header already shows the 2–1, so it isn't said twice. */
export function Scoreline({ m, showTotal = true }: { m: Match; showTotal?: boolean }) {
  const w = winner(m);
  const row = (team: Match["home"], side: 0 | 1) => (
    <TableRow>
      <TableCell style={{ fontWeight: team === w ? 800 : 400, fontSize: 16 }}>
        {team.name} {team === w ? <WonTag /> : null}
      </TableCell>
      {m.sets.map((s, i) => (
        <TableCell
          key={i}
          style={{
            width: 44,
            textAlign: "center",
            fontSize: 20,
            fontWeight: s[side] > s[1 - side] ? 800 : 400,
            color: s[side] > s[1 - side] ? token("colors.foreground") : token("colors.muted"),
          }}
        >
          {String(s[side])}
        </TableCell>
      ))}
    </TableRow>
  );

  return (
    <Column style={{ apply: ["card"] }}>
      <Row style={{ alignItems: "end" }} stackOnMobile={false}>
        <Column>
          <Text style={{ apply: ["eyebrow"], color: token("colors.muted") }}>Final score</Text>
        </Column>
        {showTotal ? (
          <Column style={{ width: 120 }}>
            <Heading level={2} style={{ textAlign: "right", fontSize: 28 }}>
              {`${setsWon(m, 0)}–${setsWon(m, 1)}`}
            </Heading>
          </Column>
        ) : null}
      </Row>
      <Table style={{ cellPadding: [12, 0], rowBorder: { width: 1, style: "solid", color: token("colors.border") } }}>
        <TableRow header>
          <TableCell style={{ fontSize: 12, color: token("colors.muted") }}>Team</TableCell>
          {m.sets.map((_, i) => (
            <TableCell key={i} style={{ width: 44, textAlign: "center", fontSize: 12, color: token("colors.muted") }}>
              {`S${i + 1}`}
            </TableCell>
          ))}
        </TableRow>
        {row(m.home, 0)}
        {row(m.away, 1)}
      </Table>
    </Column>
  );
}

export function Stats({ m }: { m: Match }) {
  return (
    <Column style={{ apply: ["card"], gap: 0 }}>
      <Text style={{ apply: ["eyebrow"], color: token("colors.muted"), padding: [0, 0, 8, 0] }}>Match stats</Text>
      {m.stats.map((s, i) => (
        <Row
          key={s.label}
          stackOnMobile={false}
          style={{
            padding: [12, 0],
            border: i < m.stats.length - 1 ? { bottom: { width: 1, style: "solid", color: token("colors.border") } } : undefined,
          }}
        >
          <Column>
            <Text style={{ color: token("colors.muted") }}>{s.label}</Text>
          </Column>
          <Column>
            <Text style={{ fontWeight: 700, textAlign: "right" }}>{s.value}</Text>
          </Column>
        </Row>
      ))}
    </Column>
  );
}

/** `stacked` puts the art above the words, for a narrow column; `image` picks the web or print copy. */
export function PlayerOfTheMatch({
  m,
  stacked = false,
  image = m.mvp.image,
}: {
  m: Match;
  stacked?: boolean;
  image?: Match["mvp"]["image"];
}) {
  const art = (
    <Image src={image} alt={m.mvp.alt} style={{ width: "100%", borderRadius: 10 }} />
  );
  const words = (
    <Column style={{ gap: 8 }}>
      <Heading level={2}>{m.mvp.name}</Heading>
      <Text style={{ color: token("colors.muted") }}>
        Signature shot: <Span style={{ fontWeight: 700, color: token("colors.foreground") }}>{m.mvp.shot}</Span>
      </Text>
      <Text style={{ fontStyle: "italic" }}>“{m.mvp.quote}”</Text>
    </Column>
  );
  return (
    <Column style={{ apply: ["card"] }}>
      <Text style={{ apply: ["eyebrow"], color: token("colors.primary") }}>Player of the match</Text>
      {stacked ? (
        <Column style={{ gap: 16 }}>
          {art}
          {words}
        </Column>
      ) : (
        <Row style={{ gap: 24, alignItems: "center" }}>
          <Column style={{ width: 220 }}>{art}</Column>
          {words}
        </Row>
      )}
    </Column>
  );
}

export function NextUp({ m }: { m: Match }) {
  return (
    <Column style={{ apply: ["card"], alignItems: "center", textAlign: "center" }}>
      <Heading level={2}>{m.next.label}</Heading>
      <Text style={{ color: token("colors.muted") }}>
        {m.next.date} · {m.court}
      </Text>
    </Column>
  );
}

/** The printed version of NextUp: what a noticeboard reader asks next, with no button. */
export function NextFixture({ m }: { m: Match }) {
  return (
    <Row style={{ backgroundColor: token("colors.background"), padding: [24, 40], gap: 24, alignItems: "center" }}>
      <Column style={{ width: 150 }}>
        <Text style={{ apply: ["eyebrow"], color: token("colors.primaryStrong") }}>Next fixture</Text>
      </Column>
      <Column style={{ gap: 2 }}>
        <Text style={{ fontWeight: 800, fontSize: 17 }}>{m.next.label}</Text>
        <Text style={{ color: token("colors.muted") }}>
          {m.next.date} · {m.court}
        </Text>
      </Column>
    </Row>
  );
}

export function Footer({ m }: { m: Match }) {
  return (
    <Column style={{ padding: [8, 40, 32, 40], gap: 8, alignItems: "center" }}>
      <Divider style={{ borderTop: `3px solid #D7F23A`, width: 48 }} />
      <Text style={{ fontSize: 12, color: token("colors.muted"), textAlign: "center" }}>
        {m.league} · {m.court} · {m.date}
      </Text>
      <Text style={{ fontSize: 12, color: token("colors.muted"), textAlign: "center" }}>
        Art from OFF THE GLASS, made with Hy-Image-3.5. Built with Hyper Elements.
      </Text>
      <Text style={{ fontSize: 13, textAlign: "center" }}>
        <Link href={m.artLink.href} style={{ color: token("colors.primaryStrong") }}>
          {m.artLink.text}
        </Link>
      </Text>
    </Column>
  );
}
