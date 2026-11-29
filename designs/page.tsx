import { Column, Page, Row } from "@hyper-elements/react";
import { match } from "../src/match";
import { Footer, Hero, NextUp, PlayerOfTheMatch, Scoreline, Stats } from "../src/MatchNight";
import { matchNight } from "../src/theme";

// The public match page: full-width art, then a wide column for the numbers and a
// narrower one for the people. Stacks into one column on phones.
export default function MatchNightPage() {
  return (
    <Page
      theme={matchNight}
      lang="en"
      width={1040}
      title={`${match.headline} · ${match.home.name} vs ${match.away.name}`}
      description={match.summary}
      style={{ gap: 16 }}
    >
      <Hero m={match} image={match.heroWeb} showScore />
      <Row style={{ gap: 16, alignItems: "start" }}>
        <Column style={{ flex: 3, gap: 16 }}>
          <Scoreline m={match} showTotal={false} />
          <Stats m={match} />
        </Column>
        <Column style={{ flex: 2, gap: 16 }}>
          <PlayerOfTheMatch m={match} stacked />
          <NextUp m={match} />
        </Column>
      </Row>
      <Footer m={match} />
    </Page>
  );
}
