import { buildDeck, type RawCard } from "@/lib/cards";

/**
 * THE WHOLE WAY: one night, Connection to Heat to Stretch.
 *
 * 1  Know me   easy talk, light touch
 * 2  Trust me  honest talk, slower touch
 * 3  Want me   talk about desire, sensual dares
 * 4  Stretch   things to try for a minute, plus a new idea you both said yes to
 * 5  Land      aftercare and one last honest thing
 *
 * Why the talking cards look like this: closeness grows when sharing builds
 * gradually, goes both ways, and is met with a response (Aron et al. 1997;
 * Laurenceau et al. 1998). So most honest questions carry a `followUp` for the
 * listener, and the heavier ones wait for the second half of Trust me.
 *
 * Every card has to stand on its own. No card may refer to a card before or
 * after it: use minutes, not "the next three cards". Cards that need clothes
 * on carry `needsClothes`;
 * Stretch cards carry a `step`: 1 a taste, 2 hands and mouths, 3 sex; cards that belong at the end of a stage carry `late`.
 */
const RAW: RawCard[] = [
  // ─── TIER 0 · AGREE ───────────────────────────────────────────────
  { kind: "setup", audience: "both", tier: 0, text: "Phones away, except this one. Tonight is for the two of you." },
  { kind: "setup", audience: "both", tier: 0, text: "Name one thing that's off the table tonight. One each. No reasons needed." },
  { kind: "setup", audience: "both", tier: 0, text: "Pick the word that stops everything, even when \"no\" and \"make me\" are part of the game. Both of you say it out loud." },
  { kind: "setup", audience: "both", tier: 0, text: "Swap a card or pass on it whenever you like. Nobody asks why, and nobody keeps count." },

  // ─── TIER 1 · KNOW ME ─────────────────────────────────────────────
  { kind: "truth", audience: "both", tier: 1, text: "What's been the best ten minutes of your week?" },
  { kind: "truth", audience: "both", tier: 1, text: "What did you first notice about me, and what did you get wrong?" },
  { kind: "truth", audience: "both", tier: 1, text: "Which ordinary day of ours would you happily live again?" },
  { kind: "truth", audience: "both", tier: 1, text: "What's taking up the most room in your head lately?", followUp: "Ask one question about it. Don't offer a fix." },
  { kind: "truth", audience: "both", tier: 1, text: "What do I do that still makes you laugh, even when you try not to?" },
  { kind: "truth", audience: "both", tier: 1, text: "What have you gotten curious about lately that you haven't told me?", followUp: "Ask what drew them to it." },
  { kind: "truth", audience: "both", tier: 1, text: "If we had tomorrow completely to ourselves, what time do we get up and what happens next?" },
  { kind: "truth", audience: "both", tier: 1, text: "What's something about us you'd brag about if bragging weren't rude?" },
  { kind: "truth", audience: "both", tier: 1, text: "When did you last feel looked after? Who did it, and how?", followUp: "Say one small way you could do that this week." },
  { kind: "truth", audience: "both", tier: 1, text: "What's a version of me you miss a little? What's a version you're glad arrived?" },
  { kind: "truth", audience: "both", tier: 1, text: "What's something good that happened lately that you didn't get to tell me properly?", followUp: "Ask about it like it's the best news you've had all day." },
  { kind: "truth", audience: "both", tier: 1, text: "What are you looking forward to, and where am I in it?" },
  { kind: "truth", audience: "both", tier: 1, text: "What's something small I could do tomorrow that would make your day better?" },

  { kind: "dare", audience: "both", tier: 1, text: "Hold hands, look at each other, and say nothing for one minute. Laughing is allowed. Looking away isn't." },
  { kind: "dare", audience: "both", tier: 1, text: "Put on a song from when you were first together. Tell them what you remember before it ends." },
  { kind: "dare", audience: "both", tier: 1, text: "Two minutes on their shoulders and neck. Ask once whether you've got the right spot." },
  { kind: "dare", audience: "both", tier: 1, text: "Tell them three things about how they look right now. Details, not compliments." },
  { kind: "dare", audience: "both", tier: 1, text: "Act out the first time you kissed. Get the setup right, then do the kiss." },
  { kind: "dare", audience: "both", tier: 1, text: "Write one word on their back with your finger. They get two guesses." },
  { kind: "dare", audience: "both", tier: 1, text: "Hug them for a full minute. Stay in it past the point where you'd usually let go." },
  { kind: "dare", audience: "both", tier: 1, text: "Kiss both of their hands, slowly, then tell them something those hands do that you love." },

  { kind: "gratitude", audience: "both", tier: 1, text: "Thank them for something they do so often that it's gone invisible." },
  { kind: "gratitude", audience: "both", tier: 1, text: "Name one thing they made easier for you this week. Say what it saved you." },
  { kind: "gratitude", audience: "both", tier: 1, text: "Tell them about a time you were proud of them and kept it to yourself." },

  // ─── TIER 2 · TRUST ME ────────────────────────────────────────────
  { kind: "truth", audience: "both", tier: 2, text: "When do you feel closest to me? Describe the last time.", followUp: "Tell them what that moment was like from your side." },
  {
    kind: "truth", audience: "both", tier: 2, step: 2, text: "What do you need more of from me that you haven't found a good way to say?",
    followUp: "Say back what you heard. Don't defend it, don't fix it yet.",
  },
  { kind: "truth", audience: "both", tier: 2, step: 2, text: "When do you hide how you're doing from me? What would make it easier not to?", followUp: "Thank them for telling you. Then say which part you can do." },
  {
    kind: "truth", audience: "both", tier: 2, step: 2, text: "What's something you worry I think about you?",
    followUp: "Tell them the truth about it, kindly and in one or two sentences.",
  },
  { kind: "truth", audience: "both", tier: 2, text: "What does being wanted feel like to you? Not sex. The feeling of being wanted.", followUp: "Tell them one time you wanted them and didn't say so." },
  { kind: "truth", audience: "both", tier: 2, step: 2, text: "When have you wanted to reach for me and stopped yourself?", followUp: "Say what you wish they'd known in that moment." },
  { kind: "truth", audience: "both", tier: 2, step: 2, text: "What did you learn about closeness growing up that you've had to unlearn?", followUp: "Say what you understand about them now that you didn't before." },
  { kind: "truth", audience: "both", tier: 2, step: 2, text: "What part of your body do you wish you were easier on?", followUp: "Tell them what you see when you look at it." },
  { kind: "truth", audience: "both", tier: 2, text: "What helps you get out of your head and into your body?", followUp: "Say it back, so you know it for later." },
  { kind: "truth", audience: "both", tier: 2, text: "When a night goes well for you, what happened hours before it?", followUp: "Pick one of those things to do more often." },
  { kind: "truth", audience: "both", tier: 2, text: "What's the kindest way I could turn you down? What's the kindest way I could ask?", followUp: "Try the asking version on them now." },
  { kind: "truth", audience: "both", tier: 2, text: "What makes you feel safe enough to try something new with me?", followUp: "Tell them one thing you'll do tonight to keep it that way." },
  { kind: "truth", audience: "both", tier: 2, text: "What have I been getting right about loving you lately?", followUp: "Take it in. Just say thank you." },
  { kind: "truth", audience: "both", tier: 2, step: 2, text: "What have you been carrying that I might not have noticed?", followUp: "Don't solve it. Say which part sounds hardest." },
  { kind: "truth", audience: "both", tier: 2, step: 2, text: "When have you felt alone even though I was right there?", followUp: "Say back how that felt for them before you say anything else." },
  { kind: "truth", audience: "both", tier: 2, text: "How have you changed in the last few years that I might not have caught up with?", followUp: "Ask one question about who they are now." },
  { kind: "truth", audience: "both", tier: 2, step: 2, text: "What do you wish I'd ask you about more often?", followUp: "Ask them about it now." },

  { kind: "dare", audience: "both", tier: 2, text: "Lie down facing each other, foreheads touching, and breathe together for two minutes." },
  { kind: "dare", audience: "both", tier: 2, text: "Guide their hand to where you hold your stress. Let them stay there for two minutes." },
  { kind: "dare", audience: "both", tier: 2, text: "Ask for exactly the kiss you want: where, how slow, how long. Then get it." },
  { kind: "dare", audience: "both", tier: 2, text: "Touch their face with your fingertips, eyes closed, like you're learning it for the first time." },
  { kind: "dare", audience: "both", tier: 2, text: "Slow-dance to one whole song. Nobody leads for show." },
  { kind: "dare", audience: "both", tier: 2, text: "Pick an arm. For three minutes, find out which kind of touch they like best on it: light, firm, nails, or lips. They only say \"more\" or \"different\"." },
  { kind: "dare", audience: "both", tier: 2, text: "Hold them from behind and tell them, quietly, why you'd choose them again." },
  { kind: "dare", audience: "both", tier: 2, text: "Lie with your head on their chest until you've counted sixty heartbeats." },

  { kind: "gratitude", audience: "both", tier: 2, text: "Thank them for something they said tonight that wasn't easy to say." },
  { kind: "gratitude", audience: "both", tier: 2, text: "Name a time they were patient with you. Say that you noticed." },

  // ─── TIER 3 · WANT ME ─────────────────────────────────────────────
  { kind: "truth", audience: "both", tier: 3, text: "What's a memory of us you go back to when you're on your own?" },
  { kind: "truth", audience: "both", tier: 3, text: "What do I do outside the bedroom that turns you on?" },
  { kind: "truth", audience: "both", tier: 3, text: "Do you like being teased, being told, or being asked? Give an example." },
  { kind: "truth", audience: "both", tier: 3, text: "What do we rush that you'd like to go slower?", followUp: "Say which one you'd like to slow down tonight." },
  { kind: "truth", audience: "both", tier: 3, text: "What have you liked for a while and never mentioned?", followUp: "Say thank you, then ask for one more detail." },
  { kind: "truth", audience: "both", tier: 3, text: "Which would you pick tonight: be in charge, be looked after, or be surprised?" },
  { kind: "truth", audience: "both", tier: 3, text: "What sound or word from me gets to you every time?" },
  { kind: "truth", audience: "both", tier: 3, text: "What do you like to watch me do?" },
  { kind: "truth", audience: "both", tier: 3, text: "What's something you've read, seen, or imagined that you'd want to talk about, even if we never do it?", followUp: "Ask what the best part of it is. No verdicts." },
  { kind: "truth", audience: "both", tier: 3, text: "How can I tell you're really into it? What do I miss?" },
  { kind: "truth", audience: "both", tier: 3, text: "How does your body tell you that you want me?" },
  { kind: "truth", audience: "both", tier: 3, text: "When did you last look at me and think, \"mine\"?" },
  { kind: "truth", audience: "both", tier: 3, text: "What do you hope we're still doing together at seventy?" },
  { kind: "truth", audience: "her", tier: 3, text: "When you push his buttons on purpose, what are you hoping he'll do about it?" },
  { kind: "truth", audience: "him", tier: 3, text: "What does she do when she's being a brat that secretly gets to you?" },
  { kind: "truth", audience: "both", tier: 3, text: "Which praise lands hardest for you: how you look, how you feel, or how well you're doing? Give the exact words." },
  { kind: "truth", audience: "both", tier: 3, text: "Tonight: one yes, one no, and one maybe. What are yours?", followUp: "Ask what would turn the maybe into a yes. If the answer is nothing, that's fine." },
  { kind: "truth", audience: "both", tier: 3, text: "When she's being a brat, which consequences are fun, and which ones aren't?", followUp: "Say back the ones that are off the table." },

  { kind: "dare", audience: "both", tier: 3, needsClothes: true, strips: true, text: "Undress each other, one piece at a time, taking turns. Kiss whatever you uncover." },
  { kind: "dare", audience: "both", tier: 3, text: "Kiss for three minutes. Hands stay above the waist." },
  { kind: "dare", audience: "both", tier: 3, text: "Whisper what you want to do to them, start to finish. Don't do any of it yet." },
  { kind: "dare", audience: "both", tier: 3, text: "Use your mouth to find a spot on them you usually skip. Stay there until they tell you to move." },
  { kind: "dare", audience: "both", tier: 3, text: "Come as close to a kiss as you can without kissing. Whoever gives in first gives the other a two-minute massage, anywhere they like." },
  { kind: "dare", audience: "him", tier: 3, text: "Kiss from her ankle to her hip as slowly as you can. Then do the other leg." },
  { kind: "dare", audience: "him", tier: 3, text: "Warm some oil or lotion in your hands and do her back, hips, and thighs for five minutes. That's all it is." },
  { kind: "dare", audience: "him", tier: 3, text: "Ask her where she wants your mouth. Go there. Stay there until she sends you somewhere else." },
  { kind: "dare", audience: "him", tier: 3, text: "Stand behind her at a mirror. Tell her what you see while your hands go where your words go." },
  { kind: "dare", audience: "him", tier: 3, text: "Hold her wrists loosely above her head and kiss her neck until she asks for more." },
  { kind: "dare", audience: "him", tier: 3, text: "Two minutes of touching her everywhere except the obvious places." },
  { kind: "dare", audience: "her", tier: 3, needsClothes: true, text: "Take off one thing, slowly, and make him stay where he is." },
  { kind: "dare", audience: "her", tier: 3, needsClothes: true, text: "Sit in his lap facing him, clothes on. You set the pace, and he keeps his hands on your hips." },
  { kind: "dare", audience: "her", tier: 3, text: "Read him a paragraph from something you've been reading that got to you. Then tell him which line did it." },
  { kind: "dare", audience: "her", tier: 3, text: "Put his hands behind his back. You get three minutes, and he doesn't get to touch." },
  { kind: "dare", audience: "her", tier: 3, text: "Move his hand to exactly where you want it and show him the pressure you like." },
  { kind: "dare", audience: "her", tier: 3, text: "Kiss down his chest and stomach. Stop where you feel like stopping." },
  { kind: "dare", audience: "her", tier: 3, text: "Blindfold him. Take your time deciding what he feels first." },
  { kind: "dare", audience: "her", tier: 3, text: "Be a brat for three minutes. He asks for one simple thing, and you do everything except that." },
  { kind: "dare", audience: "him", tier: 3, text: "Give her one easy instruction. If she does it, tell her how good she is. If she doesn't, she waits for the next kiss." },
  { kind: "dare", audience: "him", tier: 3, text: "Tell her five things she does beautifully. She has to say thank you after each one without a smart remark. Start over if she can't." },

  { kind: "gratitude", audience: "both", tier: 3, text: "Tell them one thing they've done tonight that you want to remember." },
  { kind: "gratitude", audience: "both", tier: 3, text: "Tell them one thing they do in bed that you'd miss if it stopped." },

  // ─── TIER 4 · STRETCH ─────────────────────────────────────────────
  // Truths here are short. Nobody answers an essay question at this point.
  { kind: "truth", audience: "both", tier: 4, text: "What do you want more of right now?" },
  { kind: "truth", audience: "both", tier: 4, text: "What are you close to asking for? Ask it." },
  { kind: "truth", audience: "both", tier: 4, text: "Slower, softer, or harder?" },
  { kind: "truth", audience: "both", tier: 4, text: "What's surprised you tonight?" },
  { kind: "truth", audience: "both", tier: 4, text: "Is there anything you'd change right now? Say it plainly." },
  { kind: "truth", audience: "both", tier: 4, text: "What do you want to hear me say?" },

  { kind: "dare", audience: "her", tier: 4, step: 2, text: "Sit on his chest, facing him, and touch yourself while he watches. His hands stay down until you say so." },
  { kind: "dare", audience: "her", tier: 4, step: 2, text: "You're in charge for five minutes. He does exactly what you say and nothing you didn't." },
  { kind: "dare", audience: "her", tier: 4, step: 2, text: "Sit over his mouth and set the pace yourself. He follows you." },
  { kind: "dare", audience: "her", tier: 4, step: 2, text: "Tie his hands with something soft, then do what you like with him for five minutes." },
  { kind: "dare", audience: "her", tier: 4, step: 2, text: "Take him in your mouth and stop three times, just to look at him." },
  { kind: "dare", audience: "her", tier: 4, step: 3, text: "Climb on top. He keeps still and you do all the moving, until you tell him he can." },
  { kind: "dare", audience: "her", tier: 4, step: 2, text: "Lie back and talk him through it. He only does what you describe, in the order you describe it." },
  { kind: "dare", audience: "her", tier: 4, step: 2, text: "Tell him a fantasy while he touches you. If you stop talking, he stops touching." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Touch yourself while she watches. She tells you when to slow down and when to stop." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Go down on her with one rule: change nothing when she says \"there\"." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Take her right to the edge with your hands, then stop and kiss her until she asks again." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Melt an ice cube in your mouth, then use your mouth on her. Start somewhere she won't expect." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Tie her wrists with something soft. She can have them free the second she asks. Take your time." },
  { kind: "dare", audience: "him", tier: 4, step: 3, text: "Put her in front of the mirror and take her from behind. Both of you watch." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Take charge for five minutes. Tell her what's coming before you do it, every time." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Ask her for a number of spanks, one to ten. Give her exactly that many, with your hand resting there after each one." },
  { kind: "dare", audience: "both", tier: 4, step: 2, text: "Touch yourselves facing each other. Eyes open. Two minutes." },
  { kind: "dare", audience: "both", tier: 4, step: 3, text: "Move somewhere that isn't the bed. Whoever drew this picks the place, and the other picks the position." },
  { kind: "dare", audience: "both", tier: 4, step: 3, text: "Join your bodies and stay completely still for one minute. Look at each other. Then move." },
  { kind: "dare", audience: "both", tier: 4, step: 2, text: "Mouths on each other at the same time. First one to lose focus owes the other a wish." },
  { kind: "dare", audience: "her", tier: 4, step: 2, text: "Talk back to everything he says for five minutes. He decides what it costs you." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Three instructions, one at a time. Good gets your mouth. Bratty gets nothing until she asks nicely." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Praise her the whole way through this one. Quiet, specific, and nonstop. If she squirms or argues, slow down until she takes it." },

  // Her toy. Only dealt when Settings says there is one.
  { kind: "truth", audience: "both", tier: 4, toy: "needs", text: "Her toy: her holding it, him holding it, or trading off? What does each of you like about that?" },
  { kind: "dare", audience: "her", tier: 4, step: 2, toy: "needs", text: "Use your toy while he watches. Tell him what you're feeling as it changes." },
  { kind: "dare", audience: "her", tier: 4, step: 2, toy: "needs", text: "Put your toy in his hand and teach him: where, which setting, and how much pressure." },
  { kind: "dare", audience: "her", tier: 4, step: 3, toy: "needs", text: "Straddle him and use your toy while you ride him. He holds still so you can keep it where you want it." },
  { kind: "dare", audience: "him", tier: 4, step: 2, toy: "needs", text: "Her toy, lowest setting, everywhere around where she wants it. You move it closer only when she asks." },
  { kind: "dare", audience: "him", tier: 4, step: 2, toy: "needs", text: "Hold her toy in place and leave it there. Kiss her the whole time. She controls the setting." },
  { kind: "dare", audience: "him", tier: 4, step: 2, toy: "needs", text: "Use her toy until she's close, take it away, and count to twenty together. Do it twice." },
  { kind: "dare", audience: "both", tier: 4, step: 2, toy: "needs", text: "Lie with her back against his chest. His arms around her, her toy between you. Whoever drew this holds it." },

  // ─── TRY IT · found by feel, not by asking ────────────────────────
  // One minute, asked for first, then "more, different, or done?". Some of the
  // best things are ones you'd never have put on a list. Angling, shallowing,
  // rocking and pairing come from Hensel et al. 2021, PLOS ONE 16(4): e0249242.
  // Throat cards are a resting hand only. Neck pressure has no safe version.
  { kind: "try", audience: "him", tier: 4, text: "Rest your palm at the base of her throat, fingers along her jaw. Weight of your hand only, never a squeeze. Kiss her like that." },
  { kind: "try", audience: "him", tier: 4, text: "Gather her hair close to the roots and hold it, firm and steady, without pulling. Then kiss her." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Put a pillow under her hips and move slowly inside her. She tilts until something changes, then you stay on that." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Stay just inside her. Only the first inch, slow, for a full minute. Don't go deeper even if you both want to." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Go all the way in and stop thrusting. Keep your bodies pressed together and rock, so she never loses contact." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Rest your palm flat and warm, low on her belly, while your other hand or your mouth is between her legs." },
  { kind: "try", audience: "him", tier: 4, text: "Slide two fingers over her lips and let her decide what to do with them." },
  { kind: "try", audience: "him", tier: 4, text: "Use the edge of your teeth on the inside of her thigh. Barely, then a little more, then a kiss." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Pin her hips to the bed with both hands while you use your mouth. She tries to move. You don't let her." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Run one wet fingertip around her back entrance. Outside only, light circles. Stop the second she says so, and wash that hand before it goes anywhere else." },
  { kind: "try", audience: "him", tier: 4, text: "Talk to her in your lowest voice about what you're about to do. Use the filthiest words you'd normally edit out." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Bring her knees together and take her like that, from behind, slowly." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Hold a fistful of his hair and steer his mouth where you want it." },
  { kind: "try", audience: "her", tier: 4, text: "Drag your nails slowly down his back or chest. Start light and add pressure until his breathing changes." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Rest your hand on his jaw and make him keep looking at you while you touch him." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Press two knuckles or fingertips firmly just behind his balls while you use your other hand on him." },
  { kind: "try", audience: "her", tier: 4, text: "Use your mouth on his nipples. Tongue first, then the lightest bit of teeth." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Hold his wrists down and move on him slowly. He has to ask if he wants it faster." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Get him close, take your hand away, and just watch him for thirty seconds." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Reach down and touch yourself while he's inside you. Tell him to match your pace." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Turn around and ride him facing away. Lean forward, then back, until you find the angle that's yours." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Tell him what a good job he's doing, out loud, in the exact words you'd never say in daylight." },
  { kind: "try", audience: "her", tier: 4, text: "Whisper one filthy instruction and don't explain it." },
  { kind: "try", audience: "her", tier: 4, text: "Bite his shoulder when it feels good instead of telling him." },
  { kind: "try", audience: "him", tier: 4, toy: "needs", text: "Her toy, lowest setting, over one nipple. Then the other. Ask which one wins." },
  { kind: "try", audience: "him", tier: 4, toy: "needs", text: "Her toy through her underwear or a thin sheet, so it's softer and takes longer." },
  { kind: "try", audience: "him", tier: 4, step: 3, toy: "needs", text: "Move slowly inside her while one of you holds her toy in place." },
  { kind: "try", audience: "her", tier: 4, step: 2, toy: "needs", text: "Try your toy on him: lowest setting, just under the head. He says when to move it." },
  { kind: "try", audience: "her", tier: 4, step: 2, toy: "needs", text: "Hold your toy still and move your hips against it instead. Let him feel you do it." },
  { kind: "try", audience: "him", tier: 4, text: "Lie on top of her and let her feel your full weight. Pin her hands and don't move." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Two fingers inside her, curled forward, slow steady pressure. Keep your mouth on her while you do it." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "One firm spank, then slide the same hand between her legs. Three rounds." },
  { kind: "try", audience: "him", tier: 4, step: 3, toy: "needs", text: "Get inside her and stay still while the toy does the work. She says when you move." },
  { kind: "try", audience: "him", tier: 4, step: 2, toy: "needs", text: "Two fingers inside her while her toy stays exactly where it is." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Rub yourself along the length of him without letting him inside." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Squeeze around him while he stays completely still inside you. Tell him to guess your rhythm." },
  { kind: "try", audience: "both", tier: 4, text: "Pick a drink with ice and a warm one. Whoever drew this takes a sip of each and uses their mouth on the other." },
  { kind: "try", audience: "both", tier: 4, step: 3, text: "Lie on your sides, him inside her from behind, barely moving. See how slow you can go." },
  { kind: "try", audience: "both", tier: 4, text: "Whoever drew this wears the blindfold and has to find three places by mouth alone." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Tap your cock slowly and steadily against her clit before you go anywhere else." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Turn her onto her stomach and go down on her from behind." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Hold her wrists together behind her back while you take her from behind. Loose enough that she could pull free." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Her legs over your shoulders. Start slow, and she tells you how deep." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "When it's getting good, pull out and use your mouth on her for a minute. Then go back in." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Slide between her closed thighs, right up against her, without going in." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Kneel between his legs, put his hand in your hair, and look up. He holds on. You decide how deep." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Oil both hands and use them on him together, twisting slowly from top to bottom." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Take his fingers from between your legs and taste them while he watches." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Take him all the way in, stay down, and grind in slow circles instead of moving up and down." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Lie flat on your stomach, legs together, and have him take you with his weight on your back." },
  { kind: "try", audience: "both", tier: 4, step: 3, text: "Standing up: against the wall, or bent over something solid. Whoever drew this picks which." },
  { kind: "try", audience: "both", tier: 4, step: 3, text: "Stop halfway and trade who's leading. Whoever was following sets the pace now." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "One slow breath of cool air wherever your mouth has just been. Work your way down." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Use only the flat of your tongue, slow and wide, for a full minute." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Ten slow strokes, then ten even slower. Don't speed up when she asks. Just this once." },
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Blindfold him and touch him with three different things from around the room. He guesses each one." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Only your lips and your breath, all along the length of him. No tongue yet." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Get on top, lean right down, and tell him in his ear what this feels like." },
  { kind: "try", audience: "both", tier: 4, step: 3, text: "Slow right down, look at them, and say \"I love you\" like you mean it. Then carry on." },

  // Brat and praise. Teasing on purpose, handled on purpose, and told how good.
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Take her chin, make her look at you, and say, \"Try that again, nicely.\"" },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Catch her wrists, hold them still, and wait her out. When she softens, tell her she's good." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Put her over your lap. One light spank for every smart remark, one long stroke for every sweet one." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Stop every time she mouths off. Start again when she asks sweetly." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "When she's good, go deeper. When she's mouthy, go completely still." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Tell her she's your good girl right as she's about to lose it." },
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Look him in the eye, say \"make me,\" and see what he does." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Get him right where he wants to be, grin, and stop." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Do exactly what he asks, perfectly, then wait to be told how good you are." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Get on top and change the rhythm every time he gets used to it. Let him do something about it." },

  // Ideas adapted from sex educators: Dame's guides, and Gigi Engle and Feeld on brat play.
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Drag something silky, a scarf or a tie, over her wrists, the back of her neck, and behind her knees. Find the spot that makes her jump." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Go down on her from the side, so your tongue moves side to side instead of up and down." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "She gave you a half-hearted kiss. Make her do it over until it's a good one, then tell her it was worth the wait." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "She mouths off, you stop, fold your arms, and look away. Ten seconds. Then see how sweet she gets." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Hold her down and tickle her until she says something nice about you. Two taps means stop." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Stay deep and grind your hips against her in circles. No thrusting until she says please." },
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Flop down, sigh dramatically, and refuse to move. He has to deal with it." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Say \"prove it\" to the next thing he promises you." },
  { kind: "try", audience: "both", tier: 4, step: 1, text: "Put a drop of honey, or anything you like the taste of, somewhere on them above the waist. Clean it off with your tongue." },

  // Finishers. Only dealt in the last slot of the stage.
  { kind: "dare", audience: "her", tier: 4, step: 3, late: true, text: "Finish however you want to. Tell him his part in it." },
  { kind: "dare", audience: "her", tier: 4, step: 3, late: true, text: "Choose how he finishes. Say it out loud first." },
  { kind: "dare", audience: "him", tier: 4, step: 3, late: true, text: "She goes first. Ask her how, then do only that until she's done." },
  { kind: "dare", audience: "him", tier: 4, step: 3, late: true, text: "Tell her how you'd like to finish. If she likes the idea too, do it." },
  { kind: "dare", audience: "both", tier: 4, step: 3, late: true, text: "Face each other for this one. Eyes open as long as you can manage." },

  // ─── STRETCH IDEAS · answered privately, dealt only on a match ────
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Sharing a fantasy you've never said out loud, with no promise to act on it.",
    starter: "One fantasy each, one minute each. The listener only asks, \"What's the best part?\" Then pick one small detail and borrow it tonight.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "One of you gives nothing back. One person gets all the attention for fifteen minutes.",
    starter: "Decide who receives first. Set fifteen minutes. The one receiving has one job: say what feels good.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Being watched. One of you puts on a show, the other isn't allowed to touch.",
    starter: "Pick who performs. The other sits across the room, hands to themselves, for three minutes. Whoever performs ends it by inviting them over.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Pleasure with no finish line. Nobody is trying to get there.",
    starter: "Ten minutes, touch only, finishing is off limits for both of you. When the time is up, you decide together what happens.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Recording just your voices: a message for the other one to listen to later.",
    starter: "Record one minute for them, on their own phone. They choose when to listen and when to delete it.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Being tied up properly: hands and feet, comfortable, with all the time in the world.",
    starter: "Hands only tonight, with something soft you can undo in one pull. Five minutes. Never leave them alone tied up.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Touch around the back door. His, hers, or both.",
    starter: "Decide whose turn it is. One fingertip, plenty of lube, outside only, while something else that feels good is happening. That's all it is tonight.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Her toy in his hands for the whole night, and she doesn't get to say when.",
    toy: "needs", starter: "Ten minutes. He decides when it's on, when it's off, and where. Your stop word still beats everything.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Begging. One of you has to ask, beautifully, for every single thing.",
    starter: "Pick who begs. For five minutes, nothing happens until it's asked for in a full sentence. The other one can say \"ask better\".",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Reading something filthy out loud to each other, taking turns.",
    starter: "One page each, from anything you like. Whoever isn't reading can use their hands, slowly.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Dressing for each other: wearing something only because the other one wants to see it.",
    starter: "Each choose one thing for the other to wear. It stays on until the person who chose it says so.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Getting each other worked up by text while you're apart.",
    starter: "Separate rooms, five minutes, texts only. Say what you'd do if you were in there. First one through the door loses.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "One of you decides when the other is allowed to finish.",
    starter: "Pick who decides. The other one has to ask first. You get one \"not yet\" tonight, and then it's a yes.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Doing this somewhere in the house you never have.",
    starter: "Pick a room with a door that locks. Start there, even if you don't stay there.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Watching something together that turns you both on.",
    starter: "Each say one thing you'd want in it and one thing you wouldn't. Choose together, watch five minutes, then say what you liked.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "A long, warm oil massage that's allowed to turn into anything, or nothing.",
    starter: "Ten minutes on one of you, oil warmed in your hands first. The person lying down decides where it goes after that.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Being completely wordless. No talking at all, only hands, eyes and sound.",
    starter: "Five minutes without a word. Show them what you want. A double tap still means stop.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Kissing for ages, like you used to, before anything else is allowed.",
    starter: "Five minutes, kissing only, hands above the waist. Whoever breaks the rule first has to ask nicely to start again.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Watching the other one undress, start to finish, with nowhere to be.",
    starter: "Put something back on first if you need to. One song, as slowly as you can stand. The other one watches with their hands to themselves.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Praise only. One of you hears nothing but how good they are.",
    starter: "Five minutes. Every touch comes with one true, specific thing you love about them.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Washing each other in the shower, and not stopping at clean.",
    starter: "Shower together. Wash each other properly first, all over. Then it's up to whoever has the soap.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Letting a mirror join in.",
    starter: "Set yourselves up where you can both see. Five minutes, and whoever looks away gets told what they missed.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "The quick one. Clothes half on, no bed, no patience.",
    starter: "Pull on just enough to be in the way. Five minutes, standing up or bent over something solid, and nothing comes all the way off.",
  },
  {
    kind: "explore", audience: "both", tier: 4, toy: "needs", text: "Her toy while you're in different cities, with him on the phone.",
    starter: "Practice it now. Lie side by side with your eyes closed, as if you're on a call. He talks, she follows along with her toy. Five minutes.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Something with a little sting: a spank from something other than a hand.",
    starter: "Back of a hairbrush or a soft slipper, on the fullest part of the ass only. Three, spaced out. Ask for a number out of ten after each one, and stay at five or under.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Real roles for a while: one gives orders, the other says yes and uses a name you chose.",
    starter: "Pick who's in charge and what they get called. Ten minutes. Orders have to be clear, and your stop word still ends it instantly.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Staying completely silent while the other one does their best to make you loud.",
    starter: "Three minutes behind a locked door. One tries, the other stays quiet. Then trade.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Being looked at up close, with the lights on, and told exactly what the other one sees.",
    starter: "Lights up. One lies back. The other takes three slow minutes, looking first and touching second, and says all of it out loud.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Keeping going, gently, after one of you has finished.",
    starter: "Agree on it now, for whoever finishes first. The lightest touch, thirty seconds at a time, and stop the moment they say so.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Choosing one new thing to buy together.",
    starter: "Two minutes each on your own phone. Then turn them around at the same time and show your pick. Nothing gets bought tonight.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "A proper brat-taming round: she misbehaves on purpose, and he doesn't let it slide.",
    starter: "First agree on three consequences you'd both enjoy. Then ten minutes: she earns them, he hands them out. End with a full minute of nothing but praise.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Rules for the evening, made to be broken.",
    starter: "He sets three small rules. She picks one to break. He picks what happens, from things you've already said yes to.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Earning it: she gets what she wants only by being very, very good.",
    starter: "She says what she wants. He sets three things she has to do for it, and praises each one. Then he keeps his word.",
  },

  // ─── TIER 4 · BREATHER ────────────────────────────────────────────
  { kind: "cooldown", audience: "both", tier: 4, text: "Hold each other for a minute. Nothing else is happening." },
  { kind: "cooldown", audience: "both", tier: 4, text: "Water. Then each of you says one word for how you feel." },
  { kind: "cooldown", audience: "both", tier: 4, text: "Stop and look at each other for thirty seconds. Is there anything either of you wants to change?" },
  { kind: "cooldown", audience: "both", tier: 4, text: "Slow kisses only, for one minute. Let your breathing come down." },
  { kind: "cooldown", audience: "him", tier: 4, text: "No game for a minute. Hold her, and tell her what you adore about her, seriously this time." },

  // ─── TIER 5 · LAND ────────────────────────────────────────────────
  { kind: "close", slot: "body", audience: "both", tier: 5, text: "Water, a blanket, and five minutes of holding each other. Nobody gets up to tidy." },
  { kind: "close", slot: "body", audience: "both", tier: 5, text: "Lie however is most comfortable, skin touching somewhere. Stay for one whole song." },
  { kind: "close", slot: "body", audience: "both", tier: 5, text: "Ask them what they need right now: quiet, talking, food, or sleep. Do that first." },
  { kind: "close", slot: "check", audience: "both", tier: 5, text: "One thing that felt good, and one thing you'd do differently. Both of you." },
  { kind: "close", slot: "check", audience: "both", tier: 5, text: "Was there a moment you weren't sure about? Say it now, while it's easy to say." },
  { kind: "close", slot: "want", audience: "both", tier: 5, text: "Each name one thing from tonight you'd want again." },
  { kind: "close", slot: "want", audience: "both", tier: 5, text: "What did you learn about them tonight? One thing each." },
  { kind: "close", slot: "want", audience: "both", tier: 5, text: "Pick one thing from the talking part to carry into this week. Say who does what." },
  { kind: "close", slot: "thanks", audience: "both", tier: 5, text: "Tell them one thing you love about them that has nothing to do with tonight." },
  { kind: "close", slot: "thanks", audience: "both", tier: 5, text: "Thank them for something brave they did or said tonight." },
];

export const ARC_DECK = buildDeck(RAW, "arc");
