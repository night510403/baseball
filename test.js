import { hitresult } from "./function/game.js";
import { createlineup, createstarter } from "./function/lineup.js";
import {
  createteams,
  createteam,
  stadiums,
  createdefense,
} from "./function/team.js";
import { hitdirection } from "./function/batting.js";
import {
  randomSwing,
  randomContact,
  randomNormal,
  randomPitchSpeed,
  randomhittingspeed,
} from "./data/random.js";

// 아웃카운트
const counts = {
  outs: 0,
};

//console.log(teams[0].teamlineup);
//console.log(teams[0].defense);

const teams = createteams();
createlineup(teams[0]);
createstarter(teams[0]);

//console.log(hitresult(ball, teams[0], counts));console.log("최종 아웃카운트:", counts.outs);
//console.log(teams[0].teamlineup);

const ball = {
  result: "inplay",
  ball: {
    velocity: 100,
    angle: Math.PI / 6,
    direction: hitdirection("center"),
  },
};

const count = {
  outs: 0,
};

console.log(hitresult(ball, teams[0], count));
