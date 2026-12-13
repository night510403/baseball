import { randomSwing, randomContact, randomNormal, randomPitchSpeed, randomhittingspeed } from "../data/random.js"
import { isstrike, selectpitch } from "./pitching.js"

//스윙
export function calculatematchup(batterstat, pitcherstat1, pitcherstat2, k) {
    const n = pitcherstat1 + pitcherstat2;
    const x = pitcherstat1;

    const d = batterstat + (2 / n) * x ** 2 - 2 * x - 2;

    return k * Math.sign(d) * (
        Math.log10(1 + Math.abs(d) / 20) +
        Math.log10(1 + Math.abs(d) / 100)
    );
}


export function isswing(batter, pitcher,strike) {
    let probability = randomSwing(strike);

    let r = calculatematchup(batter.eyes, 
                             pitcher.movement, 
                             pitcher.control, 
                             0.5
                            );// 선구와 제구·변화의 매치업 보정
    const correction = strike ? r * 0.3 : r;

    probability *= (1 + correction);

    probability = Math.min(1, Math.max(0, probability));

    return Math.random() < probability;
}
//컨택
export function iscontact(batter, pitcher) {
    const r = calculatematchup(
        batter.contact,
        pitcher.movement,
        pitcher.velocity,
        0.228
    );

    let probability = randomContact();
    probability *= (1 + r);

    probability = Math.min(1, Math.max(0, probability));

    return Math.random() < probability;
}

//타구속도
export function hitdirection(direction) {
    const means = {
        left: -0.1573,
        center: 0,
        right: 0.1573
    };

    return randomNormal(means[direction], 0.3, -1, 1);
}

export function hitvelocity(batter, pitcher, counts, team, strike) {
    const pitch = selectpitch(pitcher);

    const swing = isswing(batter, pitcher);

    // 스윙하지 않은 경우
    if (!swing) {
        if (strike) {
            counts.strikes++;

            if (counts.strikes >= 3) {
                counts.outs++;
            }

            return { result: "strike" };
        }

        counts.balls++;

        if (counts.balls >= 4) {
            counts.balls = 0;
            counts.strikes = 0;

            return { result: "walk" };
        }

        return { result: "ball" };
    }

    // 스윙했지만 컨택하지 못한 경우
    const contact = iscontact(batter, pitcher);

    if (!contact) {
        counts.strikes++;

        if (counts.strikes >= 3) {
            counts.outs++;
        }

        return { result: "swinging_strike" };
    }

    // 컨택 성공
    const e = 0.4093;
    const vp = randomPitchSpeed(pitch.type) * pitcher.velocity / 100;
    const vs = randomhittingspeed() * batter.power / 100;

    const r = 0.061 * Math.sign(batter.power - pitcher.stuff) *
        (
            Math.log10(1 + Math.abs(batter.power - pitcher.stuff) / 20) +
            Math.log10(1 + Math.abs(batter.power - pitcher.stuff) / 100)
        );

    const m = (batter.rad / 180) * Math.PI;

    const c = calculatematchup(
        batter.contact,
        pitcher.movement,
        pitcher.velocity,
        0.228
    );

    const k = 0.6;

    counts.balls = 0;
    counts.strikes = 0;

    return {
        result: "inplay",
        ball: {
            velocity: e * (vp + vs) * (1 + r) *
                Math.cos(k * m * (1 - c * 10)),
            angle: m,
            direction:
              hitdirection(batter.direction)
        }
    };
}