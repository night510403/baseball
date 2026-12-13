import { randomName } from "../data/random.js";
import { createfielder, createpitcher } from "./player.js";

const fieldinfo = {
  home: { x: 0, y: 0 },
  mound: { x: 0, y: 18.44 },
  first: { x: 19.4, y: 19.4 },
  second: { x: 0, y: 38.8 },
  third: { x: -19.4, y: 19.4 },
};

export const stadiums = [
  {
    id: 1,
    name: "잠실",
    region: "수도권",
    fence: [
      { x: -70.71, y: 70.71, h: 2.6 },
      { x: -45.92, y: 110.87, h: 2.6 },
      { x: 0, y: 125, h: 2.6 },
      { x: 45.92, y: 110.87, h: 2.6 },
      { x: 70.71, y: 70.71, h: 2.6 },
    ],
  },
  {
    id: 2,
    name: "고척",
    region: "수도권",
    fence: [
      { x: -70.01, y: 70.01, h: 4 },
      { x: -42.29, y: 102.09, h: 4 },
      { x: 0, y: 122, h: 4 },
      { x: 42.29, y: 102.09, h: 4 },
      { x: 70.01, y: 70.01, h: 4 },
    ],
  },
  {
    id: 3,
    name: "수원",
    region: "수도권",
    fence: [
      { x: -69.3, y: 69.3, h: 4 },
      { x: -44.01, y: 106.25, h: 4 },
      { x: 0, y: 120, h: 4 },
      { x: 44.01, y: 106.25, h: 4 },
      { x: 69.3, y: 69.3, h: 4 },
    ],
  },
  {
    id: 4,
    name: "인천",
    region: "수도권",
    fence: [
      { x: -67.18, y: 67.18, h: 2.8 },
      { x: -44.01, y: 106.25, h: 2.8 },
      { x: 0, y: 120, h: 2.8 },
      { x: 44.01, y: 106.25, h: 2.8 },
      { x: 67.18, y: 67.18, h: 2.8 },
    ],
  },
  {
    id: 5,
    name: "대전",
    region: "지방",
    fence: [
      { x: -70.01, y: 70.01, h: 2.4 },
      { x: -44.01, y: 106.25, h: 2.4 },
      { x: 0, y: 122, h: 2.4 },
      { x: 42.87, y: 103.48, h: 2.4 },
      { x: 67.18, y: 67.18, h: 8 },
    ],
  },
  {
    id: 6,
    name: "대구",
    region: "지방",
    fence: [
      { x: -70.36, y: 70.36, h: 3.6 },
      { x: -40.95, y: 98.86, h: 3.6 },
      { x: 0, y: 122.5, h: 3.6 },
      { x: 40.95, y: 98.86, h: 3.6 },
      { x: 70.36, y: 70.36, h: 3.6 },
    ],
  },
  {
    id: 7,
    name: "창원",
    region: "지방",
    fence: [
      { x: -71.42, y: 71.42, h: 3.3 },
      { x: -31.84, y: 118.81, h: 3.3 },
      { x: 0, y: 122, h: 3.3 },
      { x: 31.84, y: 118.81, h: 3.3 },
      { x: 71.42, y: 71.42, h: 3.3 },
    ],
  },
  {
    id: 8,
    name: "사직",
    region: "지방",
    fence: [
      { x: -67.75, y: 67.75, h: 6 },
      { x: -43.25, y: 104.4, h: 4.8 },
      { x: 0, y: 121, h: 6 },
      { x: 43.25, y: 104.4, h: 4.8 },
      { x: 67.75, y: 67.75, h: 6 },
    ],
  },
  {
    id: 9,
    name: "광주",
    region: "지방",
    fence: [
      { x: -70.01, y: 70.01, h: 2.6 },
      { x: -44.78, y: 108.1, h: 2.6 },
      { x: 0, y: 121, h: 2.6 },
      { x: 44.78, y: 108.1, h: 2.6 },
      { x: 70.01, y: 70.01, h: 2.6 },
    ],
  },
];

export const teaminfo = [
  { id: 1, name: "두산", stadium: 1, prerank: 5 },
  { id: 2, name: "LG", stadium: 1, prerank: 4 },
  { id: 3, name: "키움", stadium: 2, prerank: 10 },
  { id: 4, name: "KT", stadium: 3, prerank: 2 },
  { id: 5, name: "SSG", stadium: 4, prerank: 6 },
  { id: 6, name: "한화", stadium: 5, prerank: 9 },
  { id: 7, name: "삼성", stadium: 6, prerank: 1 },
  { id: 8, name: "NC", stadium: 7, prerank: 8 },
  { id: 9, name: "롯데", stadium: 8, prerank: 7 },
  { id: 10, name: "기아", stadium: 9, prerank: 3 },
];

export function createdefense(stadiumId) {
  const fence = stadiums[stadiumId - 1].fence;

  return {
    P: {
      x: fieldinfo.mound.x,
      y: fieldinfo.mound.y,
    },
    C: {
      x: fieldinfo.home.x,
      y: fieldinfo.home.y - 1,
    },
    "1B": {
      x: fieldinfo.first.x,
      y: fieldinfo.first.y,
    },
    "2B": {
      x: (fieldinfo.second.x * 4 + fieldinfo.third.x * 2) / 6,
      y: (fieldinfo.second.y * 4 + fieldinfo.third.y * 2) / 6,
    },
    "3B": {
      x: fieldinfo.third.x,
      y: fieldinfo.third.y,
    },
    SS: {
      x: (fieldinfo.second.x * 4 + fieldinfo.first.x * 2) / 6,
      y: (fieldinfo.second.y * 4 + fieldinfo.first.y * 2) / 6,
    },
    LF: {
      x: (fence[1].x * 5) / 6,
      y: (fence[1].y * 5) / 6,
    },
    CF: {
      x: (fence[2].x * 5) / 6,
      y: (fence[2].y * 5) / 6,
    },
    RF: {
      x: (fence[3].x * 5) / 6,
      y: (fence[3].y * 5) / 6,
    },
  };
}

export function createteam(info, isUser) {
  return {
    id: info.id,
    name: info.name,
    stadium: info.stadium,
    defense: createdefense(info.stadium),
    isUser: isUser,
    previousrank: info.prerank,
    players1: [],
    players2: [],
    wins: 0,
    losses: 0,
    draws: 0,
    starter: false,
    teamlineup: [],
  };
}

function createFirstTeam(team) {
  const positions = [
    "C",
    "1B",
    "2B",
    "3B",
    "SS",
    "LF",
    "CF",
    "RF",
    "C",
    "SS",
    "RF",
    "1B",
    "2B",
    "3B",
  ];

  for (let i = 0; i < 13; i++) {
    team.players1.push(createpitcher(randomName(), 20));
  }

  for (let i = 0; i < 14; i++) {
    team.players1.push(createfielder(randomName(), 20, positions[i]));
  }
}

function createSecondTeam(team) {
  const fielderCount = Math.floor(Math.random() * 8) + 10;
  const pitcherCount = 27 - fielderCount;

  for (let i = 0; i < fielderCount; i++) {
    team.players2.push(createfielder(randomName(), 20));
  }

  for (let i = 0; i < pitcherCount; i++) {
    team.players2.push(createpitcher(randomName(), 20));
  }
}

export function createteams() {
  const teams = [];

  for (let i = 0; i < teaminfo.length; i++) {
    teams.push(createteam(teaminfo[i], i === 0));
  }

  for (const team of teams) {
    createFirstTeam(team);
    createSecondTeam(team);
  }

  return teams;
}
