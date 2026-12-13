import { randomNormal, randomContact, randomSwing, randomPitchSpeed, randomhittingspeed } from "../data/random.js"
//기본가중치곱하기
import { runacceleration } from "./player.js";
//타구정보
export function ballinfo(a,t) {
    if (!a) return false;

    const g = 127094.18;
    const v = a.velocity;
    const θ = a.angle;
    const cosx = a.direction;

    return {
        time: t,
        x: (v*Math.cos(θ)*cosx*(t/3600))*1000,
        y: (v * Math.cos(θ) *
            Math.sqrt(1 - cosx ** 2) *
            (t / 3600)) * 1000,
        z: (v*Math.sin(θ)*(t/3600)-(1/2)*g*(t/3600)**2)*1000+1
    };
}

// 타구 수비 판정
export function hitresult(ball, team, counts) {
    if (!ball || ball.result !== "inplay") return false;

    const dt = 0.01;
    const defenders = [];
    

    // 수비수 초기 상태 생성
    for (const lineup of team.teamlineup) {
        const position = lineup.position;
        const start = team.defense[position];

        if (!start) continue;

        defenders.push({
            position: position,
            player: lineup.player,
            x: start.x,
            y: start.y,
            vx: 0,
            vy: 0,
            time: 0
        });
    }

    let t = dt;
  
    while (true) {
        const currentBall = ballinfo(ball.ball, t);

        // 공이 지면에 도달하면 종료
        if (t > 0 && currentBall.z <= 0) {
            return {
                result: "safe",
                ball: currentBall,
                counts: counts
            };
        }

        for (const defender of defenders) {
            const dx = currentBall.x - defender.x;
            const dy = currentBall.y - defender.y;
            const distance = Math.sqrt(dx ** 2 + dy ** 2);

            // 포구 판정
            if (distance <= 0.5) {
              
                counts.outs++;
                return {
                    result: "out",
                    ball: currentBall,
                    counts: counts
                };
            }

            // 이동 방향
            const ux = dx / distance;
            const uy = dy / distance;
            const running = defender.position === "P"
                ? 40
                : defender.player.run;

            // 가속도 계산
            const acceleration =
              runacceleration(running, defender.time);
            // 속도 갱신
            defender.vx += ux * acceleration * dt;
            defender.vy += uy * acceleration * dt;

            // 위치 갱신
            defender.x += defender.vx * dt;
            defender.y += defender.vy * dt;
            defender.time += dt;
            console.log({
              position: defender.position,
              player: defender.player.name,
              gameTime: t.toFixed(2),
              defenderTime: defender.time.toFixed(2),
              acceleration: acceleration.toFixed(2),
              speed: Math.sqrt(
                defender.vx ** 2 +
                defender.vy ** 2).toFixed(2),
              distance: distance.toFixed(2)
            });
        }
      t += dt;
    }
}






//낙구지점, 낙하시간

//수비판정

//주루판정