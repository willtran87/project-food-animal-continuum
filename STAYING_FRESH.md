# Harvest Friends: Staying Fresh

Design outline, fifteenth draft, 2026-12-24. **Proposed, not canon.** Earlier drafts were called *Living Culture*, *Nobody Gets Left Behind* and *Still Good*.

*Staying Fresh* is the whole job. Food animals never go hungry, but they spoil, and keeping each other fresh is what the friends do all day.

**In one line:** nine thousand friends are ahead of you on the north road, a few more are lost behind you, and you have to decide who you go back for.

- **Genre:** real-time survival with a small party. You walk, gather, fight and make camp while the weather and the column keep moving.
- **View:** from above, like *Revolt*, with *Revolt*'s characters and rig.
- **Made in:** three.js, in `project-food-animals-survival`. Run `npm run game`.
- **Look:** *Revolt*'s pixels and ink for now. Woodcut and linocut is still the idea for the finished game: older memories print rougher.
- **Mood:** cold outside, funny inside. These are friends who complain about each other's steam.
- **Span:** from the north road (before Year -3) to the harbor lights (about Year 186), one descendant at a time.

Parts marked **(built)** can be played now. Everything else is still only an idea.

**The title and menus (built).** The name is trodden into the snow beside the first camp, and starting puts the fire out and walks you straight out of the picture. In the menus, wood is something you can choose and dark board is something you can read. Kettle brings up whoever you lost or left behind last time.

## Where it starts (from *Revolt*)

The finale of *Revolt* already says:

- "By then there were nine thousand of us on the north road."
- "People came out to look at us. Nobody tried to stop us. Some of them held the gate."
- "That winter we all slept in one heap."
- "The food animals shared one dream. Nobody in it was ever cut."

You are Paz. You, Crumb and Kettle have fallen behind the column as winter closes in, and its trail is fading. You are not the only ones who fell behind.

## Nobody gets left behind (built)

This is what the journey is for. Two friends are out there, and the column does not wait while you look for them.

- **Nori** (Sushi Seal) is on the frozen river.
- **Udon** (Noodle Newt) is behind a closed door in an empty town.

You can catch the column without either of them. You can also lose Crumb and Kettle on the way. The ending depends on how many of you get there.

**Five endings (built).**

| Who gets there | First line | What you see |
|---|---|---|
| All five | "That winter we all slept in one heap." | Everybody asleep in a row, with the column piled up behind |
| Four | "We left a gap in the heap." | A red scarf where the fifth should be. The next line is different for each friend. Without Kettle: "It was a quiet heap. Nobody complained about anybody's steam." |
| Three | "Three of us lay down together." | Two scarves, in two empty places |
| Two | "The two of us sat up." | The two of you awake at the fire, apart from the heap, with three scarves |
| Paz alone | "You got there." | Paz awake at the fire, with four scarves. "Nine thousand friends, and not one of the ones you set out with." |

Each ending also says what became of everyone who is not there: eaten, moldy, still out on the ice, or still behind a door. The game remembers which of the five you have seen.

**The road splits (built).** A sign shows both ways: the place, what might be there, and what it does to your distance from the column. You have time for one. This happens once or twice a day.

| Place | Its own rule | Distance |
|---|---|---|
| The road | Pines, barns, sticks. Nothing special | No change |
| The frozen river | Thin ice breaks if you run and holds if you creep. A fire melts through | Quicker by 15 steps, or 40 once Nori is with you |
| The empty town | You cannot see behind a closed door: wood, a useful thing, wolves, Udon, or nothing | Slower by 10 steps |

Going out of your way for a friend you passed costs 20 to 40 steps, and the sign says so.

**Each friend changes the rules.**

| Friend | Brings | Makes harder |
|---|---|---|
| Nori | You can run over thin ice, rivers become the short way, snowballs at wolves | Goes off beside a fire, which is where Kettle wants to be |
| Udon | Ties up a crouching wolf in noodles, closes cracks at camp | Dries out in wind and by the fire, and wants the steam that ruins Paz |

A bigger heap is a warmer heap, and with four or five of you the others can carry Paz instead of waiting for evening.

## Food animals never go hungry (built)

They spoil. Hunger belongs to humans. Each friend has a freshness bar that is always moving, and the reasons it is moving are written under it, so you never have to guess.

| Friend | Goes off by | Wants | Cannot stand |
|---|---|---|---|
| Paz (Taco Tiger) | Going soft | Dry, and warm if possible | Rain, melting snow, steam |
| Crumb (Toast Tortoise) | Going stale | Steam, shelter from wind | Wind, sleeping right beside the fire |
| Kettle (Hot Chip Hamster) | Going cold and limp | As much heat as possible | Cold, wind, wet, steam |
| Nori (Sushi Seal) | Going warm | Cold, snow, ice | Fire |
| Udon (Noodle Newt) | Drying out | Water, steam | Fire, wind |

**Somebody who spoils cannot walk.** You carry them, slowly, until they are well enough to get up. If Paz spoils, the friends shelter Paz, the column gains that time, and Paz wakes up nearly half moldy. With no friends left there is nobody to shelter Paz, and that is the end.

## The column is the clock (built)

It starts 200 steps ahead, walks all day and stops at night. You are a little faster than it is, and from the third day it tires. Every stop costs ground, and so does every night walked badly.

Catch it, with everybody close by, and you win.

**You hear it before you see it.** The column sings as it walks. The song is faint from about 130 steps away and clearer as you gain on it, and it stops at night and when wolves are about. It has five parts, one for each friend: Paz has the tune, Crumb the low notes. Whoever is well sings it at camp by the fire, and the ending sings it with whoever got there, so a missing friend is a missing voice. Options can turn the singing off.

## What they talk about (built)

When nothing is wrong, the friends talk to each other: two to four short lines, then half a minute or so of quiet. The talk carries the story and never explains it.

- **It picks up threads.** The two who did not answer at the count, noon with no lunch bell, what is north, a tune nobody wrote, and one dream about a long table that more of them have each night (the quiet setup for the *Chorus*).
- **It answers what just happened.** A post, a sign with a familiar bark or cough, somebody found, the way not taken. After a loss nobody chats for a while, and later whoever is left does the thing that friend used to do.
- **It stays light.** They talk about the blanket, not the sorrow. Kettle is loud, Crumb is polite and exact, Nori says half of it, Udon is thorough, Paz would rather not.
- **It never gets in the way.** Wolves, warnings and anybody who needs something come first. Talk is in a dark bubble with a softer voice, and needs are in a pale one. Nothing said in it is needed to play.
- **It goes on next time.** The game remembers what you have heard, so later journeys pick up where the last one stopped.

## Three ways to lose (built)

| How it ends | What leads to it | What stops it |
|---|---|---|
| **The trail goes cold** | Falling more than 330 steps behind | Walking |
| **Paz is eaten** | Each bite leaves a crack. After three, the next bite is the last | A slice from a friend mends a crack. After the third bite the wolves back off for at least nine seconds, so there is always time to act |
| **Paz goes moldy** | Mold grows on anyone nearly spoiled (below 15) who is still getting worse, and twice as fast once they are down | Getting better, or being carried, stops it at once. A pinch of salt clears it on the spot, and a good rest clears it slowly. It takes about a minute at the fastest, except that every time Paz spoils adds nearly half at once |

- **Only losing Paz ends it.** Friends can be eaten or go moldy by the same rules. They are gone for the rest of the journey, along with whatever they could do, and you walk on without them.
- **You can leave somebody behind.** If a friend can't walk and you go on, the game tells you at 26 steps. At 60 they are out of sight for good, and the last page says you left them.
- **Losing a friend is marked.** Somebody says something, and a post with a red scarf goes up where it happened. Wolves that have eaten somebody leave.
- **Mold shows on the body**, in blue-green patches that spread, and as a percentage on the card.
- **Udon never molds.** Dried noodles keep.
- **No gore.** There is a puff of crumbs, and somebody is not there any more.
- The last page says what happened and what would have stopped it, and Kettle brings it up at the title next time.

So there are two questions all day: **push on, or stop and get well? And who do you go back for?** A journey takes about six minutes, or ten if you go back for both.

## Camp, in real time (built)

You stop where you like, light a fire and call camp. The friends look for the best place they can find for themselves and lie down. What you control is what there is to find.

- **Where you stop.** Pines, rocks and barns stop wind and snow on their far side.
- **What you brought.** A door stops wind, a tarp is a roof, a teapot makes steam. A friend can carry one thing each, sets it up when you camp, and takes it along again when you move on. A hint says what each one is for, and a dashed patch on the snow shows where a door keeps the wind off.
- **The pieces affect each other.** Fire melts snow, and the damp ruins Paz. A pot steams for Crumb, and the wind carries that steam onto someone else.
- **The weather turns** while you sleep, and the fire burns down. Time runs faster while everyone sleeps, and slows if something is wrong.
- **Touching helps.** Sleeping beside a friend is worth something, and what each of them needs pulls them apart.

## Jobs, and things to make (built)

Friends move about on their own, so you never have to walk up to one. **Click a friend's card, or the friend, or press their number.** Time slows down while the card is open. It shows three jobs, and whatever makes sense to ask them just then.

| Job | What they do | Who it suits |
|---|---|---|
| Stay close | Walks beside you and rests when you do | Anybody who is low |
| Gather | Fetches sticks as you walk, and keeps the fire fed at camp | Kettle is quickest. Udon reaches furthest |
| Guard | Stands between you and the nearest wolf, and sits up at night | Crumb blocks, Nori throws snow, Udon ties wolves up, Kettle crackles |

- **A job costs freshness, because working is not resting.** Below 35 they stop and the card says why ("too cold to gather"). They start again at 50. Crumb never stops, which is the trouble with Crumb.
- **A guard lets you sleep.** With somebody on watch and a fire going, wolves nearby no longer wake you.
- **Friends come to you.** Ask for a slice from across the camp and they walk over with it.

Clicking Paz opens four things to make. They use the same sticks as the fire, so every weapon is a colder night.

| Thing | Costs | What it is for |
|---|---|---|
| Torch | 2 sticks and a lit fire | Wolves keep off whoever holds it, and you can walk at night. Lasts 45 seconds, less in wind |
| Poker | 2 sticks | Reaches further and scares wolves faster. Snaps after eight blows |
| Stakes | 3 sticks | Wolves keep away from them with no fire at all. They stay where they are put |
| Snow wall | 6 of Paz's freshness | Stops the wind like a door, anywhere there is snow |

**Nothing here kills.** A poker takes a wolf's nerve faster and that is all it does.

**What was left out on purpose:** thirst, tiredness, an inventory, recipes to learn, and better grades of the same weapon. Each would be one more bar or list to watch, and none would make you choose between two friends.

## Things to find (built)

The door and the pot turn up on the first stretch, as before. Every stretch after that has one more thing beside the way. The two ways of a fork never have the same thing, and never one you have had already, so taking one means passing up the other. There are seven in all, and a journey is long enough for most of them.

**Big things take both arms**, so nobody carries more than one. With five of them and four friends at most, something stays behind.

| Thing | What it does | Who it is for |
|---|---|---|
| Picnic cooler | Beside it, a fire hardly warms Nori | Nori, who can now sleep in the light with everybody else |
| Sled | Whoever can't walk rides, and Paz walks at nearly full speed instead of two thirds | Anybody who has spoiled |

**Small things are worn, one each.** Paz puts one on by picking it up. Handing it over is a choice on a friend's card.

| Thing | What it does | Good for | Bad for |
|---|---|---|---|
| Kitchen foil | Keeps heat in | Kettle most of all, and Udon | Nori, who refuses: "Foil. Fish. Think about it." |
| Drying packet, marked DO NOT EAT | Keeps damp off | Paz | Udon, who refuses, and Crumb, who doesn't |
| Dumpling's scarf | Keeps wind off | Crumb | Nobody |
| Flask of hot water | Steams for a minute on the road, and fills by itself beside a pot | Udon most of all, and Crumb | Paz and Kettle, who go soft. Nori refuses |
| The noon bell | Ring it and every wolf nearby runs, sleeping ones too | Whoever is in trouble | Everybody. It is the lunch bell, and it takes 10 freshness from each of you |

**Two things belong to everybody**, like the sticks. You pick them up by walking over them, and they are counted along the bottom.

| Thing | What it does | The catch |
|---|---|---|
| Salt shaker, three pinches | A pinch clears all of somebody's mold and gives back 25 freshness, which gets anybody who has spoiled back on their feet. It works on Paz too | It never goes on Udon, who would dry right out |
| Road map | At each fork, from further off, it shows what lies down both ways, how much wood there is, and whether wolves are asleep there | It is paper. Rain ruins it unless Paz wears the drying packet, and so does falling through the ice |

- **Salt is the healing, so it is not left to luck.** There is a shaker on the second stretch and on every third one after that, and in some kitchens. A journey turns up two or three.
- **Salt does not replace resting.** A computer player who never stops gets there 10% of the time, and 38% with salt used freely. One who rests at night gets there 93% of the time without any.
- **Only Crumb will carry the bell for you.** Crumb always says yes. That is the trouble with Crumb. If it reaches the column with you, they bury it.

- **The same thing is right for one friend and wrong for another.** That is why each of these is here. Nothing is simply better.
- **There is one scarf**, blue and white, a few steps after a post that asks for it back. If it reaches the column with any of you, the ending says so.
- **There is still no inventory.** You can see everything anybody has, on their body and on their card.

## Where the column slept (built)

Nine thousand animals leave a hollow in the snow, with a dent for everybody who lay in it, ears and all. You come across one for most nights they are ahead of you.

- **It is a good camp.** It keeps most of the wind off, and there are three sticks by the ashes, left for anyone behind them.
- **It says how close you are.** The ashes are warm if they left that morning.
- **There is a gap by the fire, five wide.** Nobody explains it.

## Others who fell behind (built)

You are not the only ones who fell behind. You meet about four on a long journey, sitting in the snow, and **each wants one thing.**

| Who | What is wrong | What helps | What it costs you | What comes back |
|---|---|---|---|---|
| Rye, a Toast Tortoise | Going moldy, and won't say so | A pinch of salt | The pinch | Wood, stacked in order of size |
| Ridge, a Hot Chip Hamster | Cold right through | A fire, any fire | Three sticks | A fire left burning for you |
| Maki, a Sushi Seal | Worn-out flippers | Company as far as the next sign | Your pace, unless somebody has the sled | A shaker of salt |
| Soba, a Noodle Newt | In a knot | You stopping to wait | About 20 steps | The column is asked to wait: 30 steps |
| Pico, a Taco Tiger | Bitten | A slice of you | Freshness, and time to grow back | Stakes and two sticks |

- **It works like asking a friend.** A sixth card appears, saying what is wrong. Click it, or them, or press 6, and choose. You never have to walk up to anybody.
- **You can say you can't stop.** They stay where they are, and you can change your mind until you have walked on. Nobody tells you off.
- **It comes back.** Whoever you helped leaves something further on. They are at the back of the column when you catch it, waving, and asleep in the heap. The last page names them. For the others it says "Nobody had seen Soba", and no more than that.
- **It makes the sticks, the salt and the sled matter more**, because somebody else may need them.
- **Their names are what they are made of**, as in the tactics game, where animals have menu numbers until they pick a name.

## Tracks in the snow (built)

From the second stretch on, tracks sometimes leave the road. You are told once, as you come past, and what they look like tells you what made them.

| What you see | Where it goes |
|---|---|
| One pair of feet, and not very steady | Somebody who fell behind and wandered off |
| A crowd of them, there and back again | An old camp: sticks, and salt or something to carry |
| Big ones, with claws. None come back | Sleeping wolves, beside sticks and something to carry |

- **Nothing marks them after that.** You follow the prints or you walk on, and either is fine.
- **It is about eight steps off the road**, so a look costs a few seconds and creeping past wolves costs more.

## The storm (built)

The weather gets a little worse every day. Once in a journey, on the second or third day, it does something else.

| When | What happens |
|---|---|
| Afternoon | The sky turns yellow, and you are told: a storm by dark. A white line on the day bar shows how long it will last |
| Before dark | The column stops early and digs in, so making camp now costs you nothing |
| Night | You can't see further than a few steps. In the open everybody loses about one freshness a second, and a fire is blown out in ten |
| Morning | Branches everywhere, and the column needs a while to dig itself out |

- **Behind a wall, by a fire, you lose half as much. Under a roof as well, you get better.** Pines, barns, the door, a snow wall and the tarp all count. A fire behind a wall lasts three times as long as one in the open.
- **It blows from one side all night**, so a wall in the right place stays in the right place.
- **No wolves come out in it.** It is one thing at a time.
- **There is nothing new to learn.** It is an ordinary camp that has to be a good one.

## Putting it away (built)

The game keeps your journey when you pause, sleep, wake or close the page, and the title offers to go on with it. There is one journey at a time and no going back to an earlier point, so a loss stays lost.

The pause page and the last page draw **the way you came**: each stretch, a fire for each night, a face where you found somebody, a red scarf where you lost them, and a dark shape down the road you did not take.

## Giving a slice

**You can give. You can ask. You can never take. (built)**

Bites leave a crack, and a cracked friend cannot hold as much freshness however well they sleep. A slice from someone else closes it. The giver holds less until it grows back, which takes rest.

**The hard part is not getting a yes.** Crumb offers whenever Paz is cracked and Crumb still can. The card shows how fresh Crumb is and what it would cost, and nobody will stop you but you.

| Friend | How they answer |
|---|---|
| Crumb | Offers too soon and too often. Learning to say "not tonight, Crumb" is most of chapter 1 |
| Kettle | Says no when cold, loudly |
| Nori | Says no when warm: "Not while I'm warm. You'd regret it." |
| Udon | Says no when dry: "No, and you know why." Regrows three times as fast, and offers slices at camp without being asked |
| Paz | They ask you, too. You can say no |

### Reading a "no"

Nobody refuses on a dice roll. The card gives the reason before you ask, and they say it when you do.

| Reason | What they say (sample lines) | What changes it | Built |
|---|---|---|---|
| Still regrowing | "Give me a little while." | Rest | Yes |
| Needs it | "No. Ask me when I'm hot." | Getting them well | Yes |
| Afraid | "Not while they're out there." | Driving the wolves off | Yes |
| Trust broken | "Ask me tomorrow. TOMORROW." The card says "You left Udon" | A day and a night, or doing something for them | Yes |
| Doesn't want to | "No. I don't want to today." | Nothing. It is never held against either of you | No |

- **Fixing it does not buy a yes.** It removes a reason. The friend still chooses.
- **Asking again changes nothing** until something real has changed. No dialogue option applies pressure.

## What they remember, and what they ask for (built)

**Friends remember the last thing you did that mattered to them**, for a day and a night. It is on their card in their own words: "You carried me." "You left Udon."

| What you did | What comes of it |
|---|---|
| Carried or pulled them, gave a slice or salt, stopped when they asked, or came back for them | They say yes sooner, even when they are not at their best |
| Left somebody behind, or said you would stop and then didn't | No slices and no carrying. Crumb still says yes, and that is worse |

- **There is no trust bar.** One line in words is all there is. Only the last thing counts, so a wrong can be put right.

**They ask you for things too.** The friend's card lights up with a yes and a no on it.

| They ask for | When | What it costs you |
|---|---|---|
| A slice | They are cracked | Freshness, until it grows back |
| A stop | They are low, on the road | 15 seconds |
| A turn on the sled | They are lower still, and somebody has the sled | You pull, for half a minute |

- **No is a real answer.** Nobody holds it against you. What they do remember is a yes you didn't keep, unless wolves or the storm were the reason.
- **They don't nag.** One friend asks at a time, and the same one not again for two minutes. Crumb never asks for a slice.

## Trouble on the road

**You never kill anything. (built)** Wolves can eat you, but they have nerve, not health. Swipes, blocks and firelight wear it down until they run.

Wolves come at night and will not cross firelight. One crouches before it jumps: step aside, then swipe. Crumb blocks for friends close by, and Kettle crackles at anything near while there is heat left to crackle with. Some barns have wolves asleep in them beside something worth having, and you can creep past.

**Crows are a nuisance, not a danger. (built)** If you camp by day, your sticks lie in a pile beside you, and sooner or later a crow comes for one. Walk at it or swipe, and it drops what it has and goes. A friend on guard keeps them off. Nobody has ever hurt one.

| Who | When | What is at stake | Built |
|---|---|---|---|
| Wolves | Every chapter | Your friends at night, and the best barns | Yes |
| Crows | Every chapter, by day | A stick each from your camp, never the last two | Yes |
| Boar, gulls | Every chapter | The tarp, the short way | No |
| Green Ark collectors | Chapters 1 and 2 | They hold the short road. Going round costs steps | No |
| Desperate people | Chapter 2 | They have a fire. They are hungry. They might share | No |

**No human enemies after Year 0.** Humanity is gone from the surface, so chapters 3 to 6 are wild animals only. The Ark's survivors in chapter 7 are not enemies.

## Generations

Each chapter is played by a descendant of the last. You inherit a **skill**, a **custom** and a **story**.

Customs are road rules: "never sleep under a bridge", "the pot goes north of the fire". Some are wisdom, some were only true once, and some are a joke that lost its ending. You find out which by living by them. Then you choose what to pass on, and the next player character believes you.

## Chapters

Each chapter breaks a habit that the one before taught you.

| # | Chapter | When | What is new | The hard choice |
|---|---|---|---|---|
| 1 | The North Road | Before Year -3 | Learning who likes what | When to turn Crumb down |
| 2 | Hungry Neighbours | War years | Your fire can be seen | Whether to give to humans |
| 3 | The Quiet | Year 0 | Whole empty houses to camp in, already claimed by animals | Go and look, or keep away |
| 4 | The Bloom | After the war | War-spore mould spreads between friends who touch | Sleep together, or apart |
| 5 | Fallen Frames | Decades on | A dead war-frame: huge shelter, with a pilot still asleep inside | Take in one more who can spoil |
| 6 | The Long Dark | A century on | A winter the customs did not prepare you for | Which story to stop believing |
| 7 | Lanterns | About Year 186 | A camp on a boat: salt, spray, and ground that moves | What you bring to the Ark's survivors |

In chapter 2 starving people find you, and your bodies are the one thing that would certainly save them. They may ask, you may refuse, and nobody takes.

## The dream (built)

On a great night the heap shares a dream, and in it nothing spoils and nobody is cut. Everybody sits at one long table with blue cups on it, and it is longer every time. Friends you have lost are there too, and nobody says anything about it.

**You keep one memory from the day**, out of up to three, and it makes one thing a little easier from then on.

| Memory | It can come up if, that day | What it does |
|---|---|---|
| How the fire was banked | You kept a fire | Fires last a third longer |
| A leaf that shed the rain | It rained or snowed hard | Rain and melting snow do a third less harm |
| A joke of Kettle's | Kettle is with you | Walking and carrying tire nobody |
| Where Nori stepped | You crossed ice with Nori | Thin ice holds longer, and you slide less |
| Who gave whom a slice | Somebody gave one | Slices grow back twice as fast |
| Who carried whom | You carried somebody | Carrying slows you half as much |
| How the wolves ran | You drove some off | Wolves have a third less nerve |
| A place at the table | Whenever there is room for it | Lying down does everybody a little more good |

- **What makes a great night:** at least two of you, asleep together, with nobody down or moldy, everybody at 60 or better in the morning, and nobody lost since the morning before.
- **One memory comes with you on the next journey.** You choose it on the last page. That is the reason to walk again, and it is one small thing, so a first journey is not a worse one.

In a bad winter it is tempting not to wake. This quietly sets up the *Chorus*, without your band ever knowing the word.

## Ending

You reach the harbor where *The Ghost Press* leaves off. The Ark's survivors have exact records from Press-00. You have stories. The two accounts differ, and the ending is built from what you chose to pass on.

## First playable: the north road

The first version was liked as an idea but had too little variety and no purpose. Forks, the river, the town, Nori, Udon and the heap are the answer to that.

What six computer players show, 24 journeys each, 144 for the second and 72 each for the last two (`npm run game-check`):

| Player | Caught the column | Trail cold | Eaten | Moldy | Found Nori / Udon | Minutes |
|---|---|---|---|---|---|---|
| Never stops | 13% | 0% | 13% | 75% | 0% / 0% | 3.8 |
| Stops only at night | 66% | 0% | 12% | 22% | 0% / 0% | 5.8 |
| Also stops when somebody is low, and leaves the lost friends | 96% | 0% | 0% | 4% | 0% / 0% | 5.8 |
| Also brings, wears and uses what it finds | 100% | 0% | 0% | 0% | 0% / 0% | 5.5 |
| Goes back for both | 86% | 7% | 0% | 0% | 94% / 96% | 11.5 |
| Goes back for both, gives everybody a job and makes pokers | 90% | 3% | 1% | 3% | 97% / 93% | 10.3 |

Where a row does not add up to 100%, a few journeys were still walking when the test stopped them at 20 minutes. The last two players help whoever they meet. Everybody but the first two gets ready for the storm. All of them say yes when a friend asks for something they can spare, though the first never stays to keep its word.

- **The five newest mechanics add things to decide, and cost a careful player little or nothing.** The player with jobs was also run ignoring all of them: no answers, no tracks, crows left alone and no memories kept. In that comparison it got there 94% of the time instead of 88%, which is four journeys in 72 and within chance. A journey has about two shared dreams, two or three sets of tracks and two requests in it.
- **They may cost a careless player something.** Whoever stops only at night got there 76% of the time before them and 66% now, over 144 journeys each. That could still be chance. (The 88% in the last draft came from 24 journeys, and was luck.)
- **Crows are nearly harmless.** With somebody on guard, about five are chased off in a journey and hardly a stick is lost.
- **Jobs help, but not much.** They save about a minute, and there are half as many bites. They get there no more often than chance could explain. A person who switches jobs as things change should get more out of them than a computer that hands them out by rule.
- **Helping others and getting ready for the storm cost time, not the journey.** Before the newest mechanics, the player with jobs was also run with nobody helped and no storm. It got there just as often, 86%, and half a minute sooner. It lost half as many friends, but that is 6 against 12 in 72 journeys.
- **The storm is for people who don't get ready.** Whoever stops only at night now loses nearly one friend a journey. Before there was a storm it was one in ten.
- **What you find is worth stopping for.** Before there were meetings and a storm, the last two players were also run without anything found after the door, the tarp and the pot. They got there 82% and 83% of the time instead of 90%, and lost about four times as many friends. Seven or eight points is close to what chance alone could do. The friends are not.
- **Each way of losing punishes something different.** Never stopping gets you eaten or moldy. The cold trail is for taking too long.
- **Going back costs something real.** It takes nearly twice as long. It used to fail several times as often too, and with salt and the rest it hardly does, so the price is now mostly time. If going back starts to feel like the obvious choice, this is the thing to change.
- **All five endings turn up, but not evenly.** Of the 127 journeys that went back and got there, 117 arrived with all five and 10 with four. Players who leave Nori and Udon mostly arrive as three. Since the storm, arriving as two or alone happens now and then to anybody careless.
- **Stopping when somebody is low pays.** Whoever does gets there nearly every time, and keeps nearly everybody. Whoever stops only at night gets there two times in three.
- **These numbers wobble.** With 24 journeys, 10 points either way is chance.
- **It cannot show whether this is fun**, or whether leaving a friend hurts. Only playing can.

It works if you stop at a sign and argue with yourself, and if an ending with somebody missing makes you want to walk it again.

**Next, if it works:** more friends to find.

## Decided

- **Being eaten and going moldy end the journey**, as well as losing the trail, **but only if it is Paz.**
- **The ending changes with how many of you are left.**
- **Meetings on the road and one big storm are in.** A ball, a sandwich bag, matches and a radio are not.
- **Friends who remember, friends who ask, the dream, tracks and crows are in.** None of them is a thing to pick up. There will be no more things to find.
- **The bread tortoise legend is not a retelling of Crumb.** It stays its own legend, and canon does not change.
