import { createteams } from "./function/team.js";

import { createlineup, optimizebattingorder, createstarter } from "./function/lineup.js";

import {
    createdraftplayers,
    createdraftorder,
    sortdraftplayers,
    rundraft
} from "./function/draft.js";

import { selectpitch } from "./function/pitching.js"
// 구단 생성
const teams = createteams();

// 드래프트 참여자 생성
const draftplayers = createdraftplayers();

// 드래프트 순서 결정
const draftorder = createdraftorder(teams);

// 드래프트 참여자 오버롤 정렬
sortdraftplayers(draftplayers);
// 드래프트 실행
rundraft(teams, draftplayers, draftorder);
// 결과 확인


createlineup(teams[0]);
console.log("선발 라인업:", teams[0].teamlineup);

optimizebattingorder(teams[0]);
console.log("최적화 라인업:", teams[0].teamlineup);


//쓸것
