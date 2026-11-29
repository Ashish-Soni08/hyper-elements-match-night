import { Canvas, Column, Heading, Image, Row, Text, token } from "@hyper-elements/react";
import { match, winner } from "../src/match";
import { setsWon } from "../src/MatchNight";
import { matchNight } from "../src/theme";
import { interFonts } from "./fonts";

// A square share card for Instagram and WhatsApp.
export default function MatchNightCard() {
  const w = winner(match);
  const line = (team: typeof match.home, side: 0 | 1) => (
    <Row style={{ alignItems: "center" }} stackOnMobile={false}>
      <Row style={{ gap: 16, alignItems: "center" }} stackOnMobile={false}>
        <Text style={{ fontSize: 34, fontWeight: team === w ? 800 : 400, color: team === w ? "#FFFFFF" : "#8A9AB0" }}>
          {team.name}
        </Text>
        {team === w ? (
          <Text
            style={{ fontSize: 18, fontWeight: 800, letterSpacing: 2, color: "#0E1B2C", backgroundColor: "#D7F23A", padding: [4, 0], borderRadius: 6, width: 78, textAlign: "center", flex: "none" }}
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
              fontWeight: s[side] > s[1 - side] ? 800 : 400,
              color: s[side] > s[1 - side] ? "#D7F23A" : "#8A9AB0",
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
      style={{ backgroundColor: token("colors.ink"), color: "#FFFFFF", fontFamily: "Inter", padding: 64, gap: 28, justifyContent: "space-between" }}
    >
      <Column style={{ gap: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", color: token("colors.ball") }}>
          {match.league} · {match.round}
        </Text>
        <Heading level={1} style={{ fontSize: 76, lineHeight: 1.05, color: "#FFFFFF" }}>
          {match.headline}
        </Heading>
      </Column>
      <Image src={match.hero} alt={`Padel court in ${match.court}`} style={{ width: 952, borderRadius: 18 }} />
      <Column style={{ gap: 6 }}>
        {line(match.home, 0)}
        {line(match.away, 1)}
        <Text style={{ fontSize: 22, color: "#8A9AB0", padding: [10, 0, 0, 0] }}>
          {`${setsWon(match, 0)}–${setsWon(match, 1)} in sets · ${match.court} · ${match.date}`}
        </Text>
      </Column>
    </Canvas>
  );
}
