import { Document, PageFooter, PageNumber, Row, Text, token } from "@hyper-elements/react";
import { match } from "../src/match";
import { Hero, NextFixture, PlayerOfTheMatch, Scoreline, Stats } from "../src/MatchNight";
import { matchNight } from "../src/theme";
import { interFonts } from "./fonts";

// The printed scorecard for the club noticeboard: one A4 page on white paper,
// with the dark band only at the top, and the next fixture where the eye lands last.
export default function MatchNightScorecard() {
  return (
    <Document
      theme={matchNight}
      fonts={interFonts}
      size="A4"
      margin={0}
      lang="en"
      title={`Scorecard: ${match.home.name} vs ${match.away.name}`}
      style={{ gap: 4, backgroundColor: token("colors.card") }}
    >
      <Hero m={match} imageWidth={460} />
      <Row style={{ gap: 4 }}>
        <Scoreline m={match} />
        <Stats m={match} />
      </Row>
      <PlayerOfTheMatch m={match} image={match.mvp.imagePrint} />
      <NextFixture m={match} />
      <PageFooter style={{ padding: [10, 40] }}>
        <Text style={{ fontSize: 10, color: token("colors.muted"), textAlign: "center" }}>
          {match.league} · {match.court} · {match.date} · Page <PageNumber /> of <PageNumber total />
        </Text>
      </PageFooter>
    </Document>
  );
}
