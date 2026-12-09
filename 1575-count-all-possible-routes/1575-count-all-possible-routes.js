/**
 * @param {number[]} locations
 * @param {number} start
 * @param {number} finish
 * @param {number} fuel
 * @return {number}
 */
var countRoutes = function(locations, start, finish, fuel) {
    const MOD = 1000000007;
    const n = locations.length;

    // memo[현재 도시][남은 연료]
    // -1은 아직 계산하지 않았다는 의미
    const memo = Array.from(
        { length: n },
        () => Array(fuel + 1).fill(-1)
    );

    function dfs(city, remainFuel) {

        // 이미 계산한 상태라면 저장된 결과 반환
        if (memo[city][remainFuel] !== -1) {
            return memo[city][remainFuel];
        }

        // 현재 도시가 도착 도시라면 경로 1개 인정
        let count = city === finish ? 1 : 0;

        // 다음에 이동할 도시 탐색
        for (let next = 0; next < n; next++) {

            // 자기 자신으로는 이동하지 않음
            if (next === city) continue;

            // 두 도시 사이의 이동 비용
            const cost = Math.abs(
                locations[city] - locations[next]
            );

            // 연료가 부족하면 이동 불가능
            if (cost > remainFuel) continue;

            // 다음 도시로 이동한 후 가능한 경로 수 추가
            count = (
                count + dfs(next, remainFuel - cost)
            ) % MOD;
        }

        // 계산 결과 저장
        memo[city][remainFuel] = count;

        return count;
    }

    return dfs(start, fuel);
};