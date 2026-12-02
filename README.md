[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![make.fun rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/stevencau55552-svg/post-x-the-agent-builds-a-game-from-20261202-0800-anspeldam/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![make.fun reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/stevencau55552-svg/post-x-the-agent-builds-a-game-from-20261202-0800-anspeldam/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

# The agent builds a game from one prompt

Entry for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800).

My AI agent took one prompt — "Build me a tiny browser game: catch falling stars
with a basket, dodge the bombs!" — and built **Star Catcher**, a complete,
playable browser game in a single HTML file (canvas, mouse/touch/keyboard input,
score, lives, a difficulty ramp, and a game-over/restart screen).

The short vertical video for this bounty shows the whole run: the prompt, the
agent building the game, the finished game being played, and make.fun's official
referral end card. The video is posted natively on X; `POST.json` in this
repository names that post.

`main.ts` (Node 22, standard library only) copies `POST.json` to the output
directory for the grader:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
