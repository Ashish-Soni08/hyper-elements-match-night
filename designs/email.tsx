import { Email } from "@hyper-elements/react";
import { match } from "../src/match";
import { Footer, Hero, NextUp, PlayerOfTheMatch, Scoreline, setLine, Stats } from "../src/MatchNight";
import { matchNight } from "../src/theme";

// The morning-after email: the result first, then the detail.
export default function MatchNightEmail() {
  return (
    <Email
      theme={matchNight}
      lang="en"
      width={600}
      title={`${match.home.name} vs ${match.away.name}`}
      previewText={`${match.headline}: ${match.home.name} vs ${match.away.name}, ${setLine(match)}`}
      style={{ gap: 12 }}
    >
      <Hero m={match} image={match.heroBand} showScore />
      <Scoreline m={match} showTotal={false} />
      <Stats m={match} />
      <PlayerOfTheMatch m={match} />
      <NextUp m={match} />
      <Footer m={match} />
    </Email>
  );
}
