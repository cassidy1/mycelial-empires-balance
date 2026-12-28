# Mycelial Empires: balance numbers

The game downloads [balance.json](balance.json) when it opens. Changing a number there changes the
game without an app update.

## Change a number

1. Open [balance.json](https://github.com/cassidy1/mycelial-empires-balance/edit/main/balance.json) for editing.
2. Change the number. Leave the quotes, commas and brackets as they are.
3. Change `"note"` near the top to a few words about it. The game shows them under the speaker
   button on the main menu, so you can see that the change has arrived.
4. Tap **Commit changes**, and again to confirm.

After about 5 minutes, close the game and open it again. A match under way keeps its old numbers.

## If something goes wrong

- Each change is checked. A red cross beside it means there is a mistake, and **Actions** says which line.
  The game skips a number it can't use, and keeps its last good copy when it can't read the file.
- To undo a change, open [the history](https://github.com/cassidy1/mycelial-empires-balance/commits/main/balance.json),
  open the last good version, copy it and paste it over the current one.

## What the words mean

- `time`: seconds to train, build or research. `attackEvery`: seconds between attacks. `recharge`:
  seconds before a hero can use an ability again.
- `capacity`: how much spore capacity a unit takes up.
- `explosion`: damage when it bursts. `cloudDamage`: damage each second in its cloud.
- `computerIncome`: 1 is normal. `damageToPlayer`: 0.5 means opponents do half damage.
  `missionEnemies`: 1.35 means about 35% more enemies in campaign missions.
- `upgradeDelay`: higher means the computer waits longer before upgrading.
- Leave `format` and `release` alone. `built-in.json` is the app's own copy, used by the check.
