import { randomName } from "../data/random.js";
import { createfielder, createpitcher } from "./player.js";

function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

export function createdraftplayers() {
    const draftplayers = [];

    const fielderCount = Math.floor(Math.random() * 299) + 1;
    const pitcherCount = 300 - fielderCount;

    for (let i = 0; i < fielderCount; i++) {
        draftplayers.push(createfielder(randomName(), 19));
    }

    for (let i = 0; i < pitcherCount; i++) {
        draftplayers.push(createpitcher(randomName(), 19));
    }

    return draftplayers;
}

export function createdraftorder(teams) {
    const lowerteams = shuffle(
        teams.filter(team => team.previousrank >= 6)
    );

    const upperteams = teams
        .filter(team => team.previousrank <= 5)
        .sort((a, b) => b.previousrank - a.previousrank);

    const draftorder = lowerteams
        .concat(upperteams)
        .map(team => team.id);

    return draftorder;
}

export function sortdraftplayers(draftplayers) {
    const groups = {};

    for (const player of draftplayers) {
        if (!groups[player.overall]) {
            groups[player.overall] = [];
        }

        groups[player.overall].push(player);
    }

    const sortedoveralls = Object.keys(groups)
        .map(Number)
        .sort((a, b) => b - a);

    draftplayers.length = 0;

    for (const overall of sortedoveralls) {
        draftplayers.push(...shuffle(groups[overall]));
    }

    return draftplayers;
}
export function rundraft(teams, draftplayers, draftorder) {
    for (let round = 1; round <= 11; round++) {
        for (const teamId of draftorder) {
            // 지명할 선수 선택
            const player = draftplayers.shift();

            // 지명 선수 2군 등록
            const team = teams.find(team => team.id === teamId);
            team.players2.push(player);
        }
    }
}