const game = {
    lineup: [],
    pitcher: null,
    battingorder: 0
};

function calculatebattingindex(player) {
    return (
        player.power * 1.067 +
        player.contact * 0.907 +
        player.eyes * 0.426
    );
}

export function createlineup(team) {
    team.teamlineup = [];

    const positions = [
        "C", "1B", "2B", "3B",
        "SS", "LF", "CF", "RF"
    ];

    const available = team.players1.filter(
        player => player.pos1
    );

    // 포지션별 선발
    for (const position of positions) {
        const candidates = available.filter(
            player =>
                player.pos1 === position ||
                player.pos2 === position
        );

        const selected = candidates.reduce(
            (best, player) =>
                !best ||
                calculatebattingindex(player) >
                calculatebattingindex(best)
                    ? player
                    : best,
            null
        );

        if (!selected) continue;

        team.teamlineup.push({
            position: position,
            player: selected
        });

        available.splice(available.indexOf(selected), 1);
    }

    // 지명타자 선발
    const dh = available.reduce(
        (best, player) =>
            !best ||
            calculatebattingindex(player) >
            calculatebattingindex(best)
                ? player
                : best,
        null
    );

    if (dh) {
        team.teamlineup.unshift({
            position: "DH",
            player: dh
        });
    }
}

//타순가중치
const battingorderweights = [
    { power: 1.14, contact: 1.20, eyes: 1.27 },
    { power: 1.16, contact: 1.20, eyes: 1.25 },
    { power: 1.19, contact: 1.20, eyes: 1.21 },
    { power: 1.21, contact: 1.19, eyes: 1.16 },
    { power: 1.16, contact: 1.13, eyes: 1.09 },
    { power: 1.10, contact: 1.05, eyes: 1.00 },
    { power: 1.06, contact: 1.02, eyes: 0.99 },
    { power: 1.01, contact: 1.01, eyes: 1.00 },
    { power: 0.97, contact: 1.00, eyes: 1.03 }
];

function calculatebattingorderscore(player, order) {
    const weight = battingorderweights[order];

    return (
        player.power * 1.067 * weight.power +
        player.contact * 0.907 * weight.contact +
        player.eyes * 0.426 * weight.eyes
    );
}

export function optimizebattingorder(team) {
    let bestScore = -Infinity;
    let bestlineup = [];

    function search(current, remaining) {
        if (current.length === 9) {
            let score = 0;

            for (let i = 0; i < 9; i++) {
                score += calculatebattingorderscore(
                    current[i].player,
                    i
                );
            }

            if (score > bestScore) {
                bestScore = score;

                bestlineup = current.map((item, i) => ({
                    position: item.position,
                    player: item.player,
                    order: i,
                    score: calculatebattingorderscore(
                        item.player,
                        i
                    )
                }));
            }

            return;
        }

        for (let i = 0; i < remaining.length; i++) {
            current.push(remaining[i]);

            search(
                current,
                remaining.filter((_, index) => index !== i)
            );

            current.pop();
        }
    }

    search([], team.teamlineup);

    team.teamlineup = bestlineup;
}

//선발투수
export function createstarter(team) {
    const pitchers = team.players1.filter(
        player => player.pitches
    );

    team.starter = pitchers.reduce(
        (best, player) =>
            !best || player.overall > best.overall
                ? player
                : best,
        null
    );
}

