//구종선택
export function selectpitch(pitcher) {
    const total = pitcher.pitches.reduce(
        (sum, pitch) => sum + pitch.per, 0
    );

    let random = Math.random() * total;

    for (const pitch of pitcher.pitches) {
        random -= pitch.per;

        if (random < 0) {
            return pitch;
        }
    }
  }



//볼,스트라이크
export function isstrike(pitcher) {
    const probability = 0.63 + pitcher.control / 2500;
    const strike = Math.random() < probability;

    return strike
}