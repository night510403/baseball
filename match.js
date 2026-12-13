import {
  calculatematchup,
  iscontact,
  hitvelocity,
  isswing,
} from "./function/batting.js";

import { selectpitch, isstrike } from "./function/pitching.js";

import {
  createlineup,
  optimizebattingorder,
  createstarter,
} from "./function/lineup.js";

import { createteams, createteam } from "./function/team.js";

import {
  randomNormal,
  randomContact,
  randomSwing,
  randomPitchSpeed,
  randomhittingspeed,
} from "./data/random.js";

const teams = createteams();
createlineup(teams[0]);
//console.log("선발 라인업:", lineup);
optimizebattingorder(teams[0]);
//console.log("최적화 라인업:", lineup);
createstarter(teams[1]);
selectpitch(teams[1].starter);
