import { Canvas, Column, Heading, Image, Row, Text, token } from "@hyper-elements/react";
import { match, setsWon, sideWon, winner } from "../src/match";
import { matchNight } from "../src/theme";
import { interFonts } from "./fonts";

// A square share card for Instagram and WhatsApp.
export default function MatchNightCard() {
  const w = winner(match);
  const line = (team: typeof match.home, side: 0 | 1) => (
    <Row style={{ alignItems: "center" }} stackOnMobile={false}>
      <Row style={{ gap: 16, alignItems: "center" }} stackOnMobile={false}>
        <Text style={{ fontSize: 34, fontWeight: team === w ? 800 : 400, color: team === w ? token("colors.primaryForeground") : token("colors.onInkDim") }}>
          {team.name}
        </Text>
        {team === w ? (
          <Text
            style={{ fontSize: 18, fontWeight: 800, letterSpacing: 2, color: token("colors.ink"), backgroundColor: token("colors.ball"), padding: [4, 0], borderRadius: 6, width: 78, textAlign: "center", flex: "none" }}
          >
            WON
          </Text>
        ) : null}
      </Row>
      {match.sets.map((s, i) => (
        <Column key={i} style={{ width: 64 }}>
          <Text
            style={{
              fontSize: 40,
              textAlign: "center",
              fontWeight: sideWon(s, side) ? 800 : 400,
              color: sideWon(s, side) ? token("colors.ball") : token("colors.onInkDim"),
            }}
          >
            {String(s[side])}
          </Text>
        </Column>
      ))}
    </Row>
  );

  return (
    <Canvas
      theme={matchNight}
      fonts={interFonts}
      width={1080}
      height={1080}
      lang="en"
      title={`${match.headline}: ${match.home.name} vs ${match.away.name}`}
      style={{ backgroundColor: token("colors.ink"), color: token("colors.primaryForeground"), fontFamily: "Inter", padding: 64, gap: 28, justifyContent: "space-between" }}
    >
      <Column style={{ gap: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: token("colors.ball") }}>
          {match.league} · {match.round}
        </Text>
        <Heading level={1} style={{ fontSize: 76, lineHeight: 1.05, color: token("colors.primaryForeground") }}>
          {match.headline}
        </Heading>
      </Column>
      <Image src={match.hero} alt={`Padel court in ${match.court}`} style={{ width: 952, borderRadius: 18 }} />
      <Column style={{ gap: 6 }}>
        {line(match.home, 0)}
        {line(match.away, 1)}
        <Text style={{ fontSize: 22, color: token("colors.onInkDim"), padding: [10, 0, 0, 0] }}>
          {`${setsWon(match, 0)}–${setsWon(match, 1)} in sets · ${match.court} · ${match.date}`}
        </Text>
      </Column>
    </Canvas>
  );
}
