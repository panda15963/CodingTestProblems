/**
 * Predicts which party will win in the Dota2 Senate voting game
 * Uses a greedy strategy where each senator bans the next opponent senator
 * 
 * @param senate - String representing the senate with 'R' for Radiant and 'D' for Dire
 * @returns The name of the winning party: "Radiant" or "Dire"
 */
function predictPartyVictory(senate: string): string {
    const senateLength: number = senate.length;
  
    // Queue to store indices of Radiant senators
    const radiantQueue: number[] = [];
    // Queue to store indices of Dire senators
    const direQueue: number[] = [];
  
    // Initialize queues with initial positions of each senator
    for (let i = 0; i < senateLength; ++i) {
        if (senate[i] === 'R') {
            radiantQueue.push(i);
        } else {
            direQueue.push(i);
        }
    }
  
    // Simulate the voting process
    // Each senator bans the next opponent in the circular queue
    while (radiantQueue.length > 0 && direQueue.length > 0) {
        // Get the front senator from each party
        const radiantIndex: number = radiantQueue.shift()!;
        const direIndex: number = direQueue.shift()!;
      
        // The senator with smaller index acts first and bans the opponent
        // The winner gets to act again in the next round (circular)
        if (radiantIndex < direIndex) {
            // Radiant senator bans Dire senator and gets next turn
            radiantQueue.push(radiantIndex + senateLength);
        } else {
            // Dire senator bans Radiant senator and gets next turn
            direQueue.push(direIndex + senateLength);
        }
    }
  
    // The party with remaining senators wins
    return radiantQueue.length > 0 ? 'Radiant' : 'Dire';
}
