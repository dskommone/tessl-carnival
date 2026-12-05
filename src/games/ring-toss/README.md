# Ring Toss

Land rings on the necks of the bottles at the back of the booth.

## How to play

- Move the mouse to aim, and click to throw a ring. The cross-hair shows where it will land.
- Your hand sways from side to side, so the cross-hair drifts by up to 30 px: time your throw.
- A ring that lands within 12 px of the centre of a bottle neck goes over it. Each bottle holds
  one ring, so a ring that lands on a ringed bottle misses.
- You have 8 rings. The round ends when you have thrown them all and the last ring has landed.
- Click again on the game over screen to play another round.

## Scoring

Fifteen bottles stand in three rows. Bottles further back score more:

| Row    | Points |
| ------ | ------ |
| Back   | 30     |
| Middle | 20     |
| Front  | 10     |

Your final score is saved to the carnival's score board when the round ends.

## Files

- `game.ts`: the game logic (`createState`, `toss`, `step`, `bottleAt`, `swayAt`) and the
  `ringToss` entry, the default export the midway finds.
- `game.test.ts`: tests for the game logic.
