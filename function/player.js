
import {
    randomstat,
    randomper,
    randomtrain,
    randomavgrad,
    randomgrowthType,
    randomfastpitchtype,
    randomdirection,
    randombatside,
    randomfapreference,
    randompitchform,
    randompitchhand,
    randompos1,
    randomFastPitchType2,
    randomBreakPitchType,
    randomNormal
} from "../data/random.js";

let nextPlayerId = 1;

export function common() {
    return {
        growthphase: "rookie",
        growthtime: 0,
        injury: false,
        fayears: 0
    };
}

const defenseweight = {
    "C": 0.4,
    "SS": 0.35,
    "CF": 0.35,
    "2B": 0.3,
    "3B": 0.25,
    "RF": 0.18,
    "LF": 0.15,
    "1B": 0.1,
    "DH": 0
};

export function calculatefielderoverall(player) {
    const defense = defenseweight[player.pos1];
    const other = (1 - defense) / 4;

    return (
        player.power * other +
        player.contact * other +
        player.eyes * other +
        player.run * other +
        player.defense * defense
    );
}

export function calculatepitcheroverall(player) {
    return (
        (player.velocity +
         player.stuff +
         player.control +
         player.movement +
         player.stamina
        ) * 0.2
    );
}

export function createfielder(name, age, pos1) {
    if (!pos1) {
        pos1 = randompos1();
    }

    const id = nextPlayerId;
    nextPlayerId++;

    const player = {
        ...common(),
        id: id,
        name: name,
        age: age,
        power: randomstat(),
        contact: randomstat(),
        eyes: randomstat(),
        run: randomstat(),
        defense: randomstat(),
        clutch: randomstat(),
        train: randomtrain(),
        growthtype: randomgrowthType(),
        fapreference: randomfapreference(),
        avgrad: randomavgrad(),
        batside: randombatside(),
        pos1: pos1,
        pos2: false,
        direction: randomdirection(),
        overall: 0
    };

    player.overall = calculatefielderoverall(player);

    return player;
}

export function createpitcher(name, age) {
    const pitches = [];

// 첫 번째 속구
    const fast1 = {
      type: randomfastpitchtype(),
      per: randomper()
    };

    pitches.push(fast1);

// 두 번째 속구
    const fast2type = randomFastPitchType2(
      fast1.per,
      fast1.type
    );

    if (fast2type) {
        pitches.push({
            type: fast2type,
            per: randomper()
      });
    }

// 변화구
    const breakPitches = [];

    for (let i = 0; i < 4; i++) {
        const per = randomper();
    
        const type = randomBreakPitchType(
            breakPitches,
            per
        );

      if (!type) break;

      pitches.push({
          type: type,
          per: per
      });

      breakPitches.push(type);
  }
    const id = nextPlayerId;
    nextPlayerId++;

    const player = {
        ...common(),
        id: id,
        name: name,
        age: age,
        velocity: randomstat(),
        movement: randomstat(),
        stuff: randomstat(),
        stamina: randomstat(),
        control: randomstat(),
        train: randomtrain(),
        growthtype: randomgrowthType(),
        fapreference: randomfapreference(),
        pitchrole: false,
        pitchorder: false,
        pitchform: randompitchform(),
        pitchhand: randompitchhand(),
        pitches: pitches,
        overall: 0
    };

    player.overall = calculatepitcheroverall(player);

    return player;
}
//가속도
export function runacceleration(running, t) {
    const r = (running - 100) / 100;

    const vmax = 8.57 + 1.15 * Math.sign(r) * Math.abs(r) ** 0.85;
    const k = 0.77 + 0.13 * Math.sign(r) * Math.abs(r) ** 0.85;
    const a0 = vmax * k;

    return a0 * Math.exp(-k * t);
}