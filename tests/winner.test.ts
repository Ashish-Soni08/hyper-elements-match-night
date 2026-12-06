import assert from "node:assert/strict";
import test from "node:test";
import { match, resultLine, winner, type Match } from "../src/match.ts";

const withSets = (...sets: Array<[number, number]>): Match => ({ ...match, sets });

test("the recorded match goes to the home pair", () => {
  assert.equal(winner(match), match.home);
});

test("a straight-sets loss goes to the away pair", () => {
  assert.equal(winner(withSets([4, 6], [3, 6], [4, 6])), match.away);
});

test("a level match has no winner", () => {
  assert.equal(winner(withSets([6, 4], [4, 6])), null);
});

test("the home pair keeps a match when the other set is level", () => {
  assert.equal(winner(withSets([6, 4], [6, 6])), match.home);
});

test("the away pair keeps a match when the other set is level", () => {
  assert.equal(winner(withSets([4, 6], [6, 6])), match.away);
});

test("every set level has no winner", () => {
  assert.equal(winner(withSets([6, 6], [6, 6])), null);
});

test("the recorded result line names who beat whom", () => {
  assert.equal(resultLine(match), "Ashish & Katharina beat Ajish & Felix");
});

test("a level match says the pairs are level", () => {
  assert.equal(resultLine(withSets([6, 4], [4, 6])), "Ashish & Katharina and Ajish & Felix are level");
});
