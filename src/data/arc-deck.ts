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
  { kind: "truth", audience: "both", tier: 1, text: "What did you first notice about me, and what did you get wrong?", followUp: "Tell them what you were thinking at that moment." },
  { kind: "truth", audience: "both", tier: 1, text: "Which ordinary day of ours would you happily live again?", followUp: "Add one detail they left out." },
  { kind: "truth", audience: "both", tier: 1, text: "What's taking up the most room in your head lately?", followUp: "Ask one question about it. Don't offer a fix." },
  { kind: "truth", audience: "both", tier: 1, text: "What do I do that still makes you laugh, even when you try not to?" },
  { kind: "truth", audience: "both", tier: 1, text: "What have you gotten curious about lately that you haven't told me?", followUp: "Ask what drew them to it." },
  { kind: "truth", audience: "both", tier: 1, text: "If we had tomorrow completely to ourselves, what time do we get up and what happens next?" },
  { kind: "truth", audience: "both", tier: 1, text: "What's something about us you'd brag about if bragging weren't rude?" },
  { kind: "truth", audience: "both", tier: 1, text: "When did you last feel looked after? Who did it, and how?", followUp: "Say one small way you could do that this week." },
  { kind: "truth", audience: "both", tier: 1, text: "What's a version of me you miss a little? What's a version you're glad arrived?", followUp: "Say which one you miss too." },
  { kind: "truth", audience: "both", tier: 1, text: "What's something good that happened lately that you didn't get to tell me properly?", followUp: "Ask about it like it's the best news you've had all day." },
  { kind: "truth", audience: "both", tier: 1, text: "What are you looking forward to, and where am I in it?" },
  { kind: "truth", audience: "both", tier: 1, text: "What's something small I could do tomorrow that would make your day better?" },
  { kind: "truth", audience: "both", tier: 1, text: "What's the funniest thing that's ever happened to us?" },
  { kind: "truth", audience: "both", tier: 1, text: "What do you secretly think we're better at than other couples?", followUp: "Agree, or make your case for something better." },

  { kind: "dare", audience: "both", tier: 1, text: "Hold hands, look at each other, and say nothing for one minute. Laughing is allowed. Looking away isn't." },
  { kind: "dare", audience: "both", tier: 1, text: "Put on a song from when you were first together. Tell them what you remember before it ends." },
  { kind: "dare", audience: "both", tier: 1, text: "Two minutes on their shoulders and neck. Ask once whether you've got the right spot." },
  { kind: "dare", audience: "both", tier: 1, text: "Tell them three things about how they look right now. Details, not compliments." },
  { kind: "dare", audience: "both", tier: 1, text: "Act out the first time you kissed. Get the setup right, then do the kiss." },
  { kind: "dare", audience: "both", tier: 1, text: "Write one word on their back with your finger. They get two guesses." },
  { kind: "dare", audience: "both", tier: 1, text: "Hug them for a full minute. Stay in it past the point where you'd usually let go." },
  { kind: "dare", audience: "both", tier: 1, text: "Kiss both of their hands, slowly, then tell them something those hands do that you love." },
  { kind: "dare", audience: "both", tier: 1, text: "Tell the story of how you got together, one sentence each, taking turns. Correcting each other is encouraged." },
  { kind: "dare", audience: "both", tier: 1, text: "His version, her version. Pick one memory and each tell it your way. Find one detail the other never knew." },
  { kind: "dare", audience: "both", tier: 1, text: "Invent the most ridiculous date you can. Every sentence has to start with \"yes, and.\" Two minutes." },
  { kind: "dare", audience: "both", tier: 1, text: "Each pick one song for the mixtape of the two of you. Play the first minute, and say why it made the cut." },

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
  { kind: "truth", audience: "both", tier: 2, text: "When we're apart, what do you miss first? What do you miss last thing at night?", followUp: "Tell them what you do when you miss them." },
  { kind: "truth", audience: "both", tier: 2, text: "What small decision of ours turned out to matter more than we knew?", followUp: "Say what you're glad about because of it." },
  { kind: "truth", audience: "both", tier: 2, text: "What's something we stopped doing that you'd like back?", followUp: "If you miss it too, pick a day this week." },
  { kind: "truth", audience: "both", tier: 2, step: 2, text: "When we've had a bad day with each other, what helps you come back to me?", followUp: "Say it back, and say you'll try it." },
  { kind: "truth", audience: "both", tier: 2, step: 2, text: "How does feeling close to me change what you want in bed?", followUp: "Tell them which one comes first for you: feeling close, or wanting." },

  { kind: "dare", audience: "both", tier: 2, text: "Lie down facing each other, foreheads touching, and breathe together for two minutes." },
  { kind: "dare", audience: "both", tier: 2, text: "Guide their hand to where you hold your stress. Let them stay there for two minutes." },
  { kind: "dare", audience: "both", tier: 2, text: "Ask for exactly the kiss you want: where, how slow, how long. Then get it." },
  { kind: "dare", audience: "both", tier: 2, text: "Touch their face with your fingertips, eyes closed, like you're learning it for the first time." },
  { kind: "dare", audience: "both", tier: 2, text: "Slow-dance to one whole song. Nobody leads for show." },
  { kind: "dare", audience: "both", tier: 2, text: "Pick an arm. For three minutes, find out which kind of touch they like best on it: light, firm, nails, or lips. They only say \"more\" or \"different\"." },
  { kind: "dare", audience: "both", tier: 2, text: "Hold them from behind and tell them, quietly, why you'd choose them again." },
  { kind: "dare", audience: "both", tier: 2, text: "Lie with your head on their chest until you've counted sixty heartbeats." },
  { kind: "dare", audience: "both", tier: 2, text: "Finish this sentence three times, looking at them: \"I feel close to you when...\" Then they do the same." },
  { kind: "dare", audience: "both", tier: 2, text: "They talk for two minutes about anything at all. You only listen. Then say what you heard, and how it seemed to feel." },

  { kind: "gratitude", audience: "both", tier: 2, text: "Thank them for something they said tonight that wasn't easy to say." },
  { kind: "gratitude", audience: "both", tier: 2, text: "Name a time they were patient with you. Say that you noticed." },

  // ─── TIER 3 · WANT ME ─────────────────────────────────────────────
  { kind: "truth", audience: "both", tier: 3, text: "What's a memory of us you go back to when you're on your own?", followUp: "Tell them the part you remember best." },
  { kind: "truth", audience: "both", tier: 3, text: "What do I do outside the bedroom that turns you on?", followUp: "Say whether you knew." },
  { kind: "truth", audience: "both", tier: 3, text: "Do you like being teased, being told, or being asked? Give an example." },
  { kind: "truth", audience: "both", tier: 3, text: "What do we rush that you'd like to go slower?", followUp: "Say which one you'd like to slow down tonight." },
  { kind: "truth", audience: "both", tier: 3, step: 2, text: "What have you liked for a while and never mentioned?", followUp: "Say thank you, then ask for one more detail." },
  { kind: "truth", audience: "both", tier: 3, text: "Which would you pick tonight: be in charge, be looked after, or be surprised?", followUp: "Tell them one way you could give them that tonight." },
  { kind: "truth", audience: "both", tier: 3, step: 2, text: "What sound or word from me gets to you every time?", followUp: "Remember it. Use it later." },
  { kind: "truth", audience: "both", tier: 3, text: "What do you like to watch me do?", followUp: "Do a little of it now, if you can." },
  { kind: "truth", audience: "both", tier: 3, text: "What's something you've read, seen, or imagined that you'd want to talk about, even if we never do it?", followUp: "Ask what the best part of it is. No verdicts." },
  { kind: "truth", audience: "both", tier: 3, step: 2, text: "How can I tell you're really into it? What do I miss?", followUp: "Say back the sign you'll look for." },
  { kind: "truth", audience: "both", tier: 3, text: "How does your body tell you that you want me?", followUp: "Ask if it's saying anything right now." },
  { kind: "truth", audience: "both", tier: 3, text: "When did you last look at me and think, \"mine\"?" },
  { kind: "truth", audience: "both", tier: 3, text: "What do you hope we're still doing together at seventy?" },
  { kind: "truth", audience: "her", tier: 3, text: "When you push his buttons on purpose, what are you hoping he'll do about it?" },
  { kind: "truth", audience: "him", tier: 3, text: "What does she do when she's being a brat that secretly gets to you?" },
  { kind: "truth", audience: "both", tier: 3, step: 2, text: "Which praise lands hardest for you: how you look, how you feel, or how well you're doing? Give the exact words." },
  { kind: "truth", audience: "both", tier: 3, step: 2, text: "Tonight: one yes, one no, and one maybe. What are yours?", followUp: "Ask what would turn the maybe into a yes. If the answer is nothing, that's fine." },
  { kind: "truth", audience: "both", tier: 3, text: "When she's being a brat, which consequences are fun, and which ones aren't?", followUp: "Say back the ones that are off the table." },
  { kind: "truth", audience: "both", tier: 3, text: "What do you wish we'd spend longer on before anything else happens?", followUp: "Pick one of those and promise it for tonight." },
  { kind: "truth", audience: "both", tier: 3, step: 2, text: "What do I know about your body that you love me knowing?", followUp: "Ask what you still haven't figured out." },
  { kind: "truth", audience: "both", tier: 3, step: 2, text: "What makes a night feel good to you even if you don't finish?", followUp: "Say it back, so there's no pressure about it later." },
  { kind: "truth", audience: "both", tier: 3, text: "What takes you out of the moment that I might not notice?", followUp: "Thank them. That one's worth knowing." },
  { kind: "truth", audience: "both", tier: 3, text: "Which scene from a book has stayed with you? Was it the words, the power, or the waiting?", followUp: "Ask which part of it you could borrow." },

  { kind: "dare", audience: "both", tier: 3, step: 2, needsClothes: true, strips: true, text: "Undress each other, one piece at a time, taking turns. Kiss whatever you uncover." },
  { kind: "dare", audience: "both", tier: 3, text: "Kiss for three minutes. Hands stay above the waist." },
  { kind: "dare", audience: "both", tier: 3, text: "Whisper what you want to do to them, start to finish. Don't do any of it yet." },
  { kind: "dare", audience: "both", tier: 3, step: 2, text: "Use your mouth to find a spot on them you usually skip. Stay there until they tell you to move." },
  { kind: "dare", audience: "both", tier: 3, text: "Come as close to a kiss as you can without kissing. Whoever gives in first gives the other a two-minute massage, anywhere they like." },
  { kind: "dare", audience: "him", tier: 3, step: 2, text: "Kiss from her ankle to her hip as slowly as you can. Then do the other leg." },
  { kind: "dare", audience: "him", tier: 3, step: 2, text: "Warm some oil or lotion in your hands and do her back, hips, and thighs for five minutes. That's all it is." },
  { kind: "dare", audience: "him", tier: 3, step: 2, text: "Ask her where she wants your mouth. Go there. Stay there until she sends you somewhere else." },
  { kind: "dare", audience: "him", tier: 3, step: 2, text: "Stand behind her at a mirror. Tell her what you see while your hands go where your words go." },
  { kind: "dare", audience: "him", tier: 3, text: "Hold her wrists loosely above her head and kiss her neck until she asks for more." },
  { kind: "dare", audience: "him", tier: 3, step: 2, text: "Two minutes of touching her everywhere except the obvious places." },
  { kind: "dare", audience: "her", tier: 3, needsClothes: true, text: "Take off one thing, slowly, and make him stay where he is." },
  { kind: "dare", audience: "her", tier: 3, needsClothes: true, text: "Sit in his lap facing him, clothes on. You set the pace, and he keeps his hands on your hips." },
  { kind: "dare", audience: "her", tier: 3, text: "Read him a paragraph from something you've been reading that got to you. Then tell him which line did it." },
  { kind: "dare", audience: "her", tier: 3, text: "Put his hands behind his back. You get three minutes, and he doesn't get to touch." },
  { kind: "dare", audience: "her", tier: 3, step: 2, text: "Move his hand to exactly where you want it and show him the pressure you like." },
  { kind: "dare", audience: "her", tier: 3, step: 2, text: "Kiss down his chest and stomach. Stop where you feel like stopping." },
  { kind: "dare", audience: "her", tier: 3, step: 2, text: "Blindfold him. Take your time deciding what he feels first." },
  { kind: "dare", audience: "her", tier: 3, text: "Be a brat for three minutes. He asks for one simple thing, and you do everything except that." },
  { kind: "dare", audience: "him", tier: 3, text: "Give her one easy instruction. If she does it, tell her how good she is. If she doesn't, she waits for the next kiss." },
  { kind: "dare", audience: "him", tier: 3, text: "Tell her five things she does beautifully. She has to say thank you after each one without a smart remark. Start over if she can't." },
  { kind: "dare", audience: "both", tier: 3, text: "One rule: no kissing for two minutes. Anything you can do to make the other one break it is allowed." },
  { kind: "dare", audience: "both", tier: 3, text: "You're not supposed to want each other. Keep a straight face, sit close, and see who cracks first." },
  { kind: "dare", audience: "him", tier: 3, text: "Professor for five minutes. Set her one small lesson, be very particular about how it's done, and grade her generously." },
  { kind: "dare", audience: "him", tier: 3, step: 2, text: "Ask her to teach you something about her body that you think you already know. Do it her way." },
  { kind: "dare", audience: "him", tier: 3, step: 2, text: "With something that washes off, write one word on her where only you will see it. Then read it to her." },
  { kind: "dare", audience: "her", tier: 3, step: 2, text: "Give him a lesson in one thing you like. Make him repeat it until he gets top marks." },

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

  // More brat play.
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Tell her to do something small and count down from three. She decides whether to make it. You decide what happens if she doesn't." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Offer her two consequences you know she'd enjoy, and make her choose one out loud." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Hands flat on the wall, feet apart. Make her wait there while you take your time. Every look over her shoulder starts it again." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Keep a tally of every smart remark, out loud, for two minutes. Then collect." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Whatever she tells you to do, do the opposite until she says please." },
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Steal something he needs right now and make him come and get it." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Give him exactly what he asked for, in the most annoying way possible." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Tell him he's not allowed to win this one. Then see how long you last." },

  // More praise.
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Pick one part of her she's hard on. Kiss every inch of it and tell her, in detail, why you love it." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Say \"look at you,\" then don't say anything else for a while. Just look, and let her feel it." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Every time she makes a sound you like, tell her that's the one." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Say something true about how good she is, and have her say it back about herself before you carry on." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Tell her how she feels around you, moment by moment. Don't skip anything." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "Talk her all the way there: how close she is, how good she's doing, and that you've got her." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Tell him what he tastes like, feels like, and does to you. No jokes, and no taking it back." },
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Tell him three things he did for you this week that turned you on. Touch him while you say them." },

  // The held, claimed feeling, on places that don't press on the neck.
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Lay your palm flat across her collarbones, below her throat, and hold her there while you kiss her." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Hold her jaw and run your thumb slowly across her bottom lip. Don't kiss her until she leans in." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Wrap your hand around the back of her neck and steer her with it, gently: closer, then exactly where you want her." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Kiss straight down the front of her throat, slowly, with your hand holding the back of her head." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "From behind, bring your forearm across her upper chest, well below her neck, and pull her back against you." },
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Take his hand and put it where you like it, on your jaw, your collarbone, or resting at your throat. Leave it there." },
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Rest your hand lightly at the base of his throat while you kiss him. Weight only. See how he takes it." },

  // Brat play with her mouth on him, and hers to run too.
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Give that smart mouth something better to do. She gets on her knees, and you tell her how good she looks there. Two taps on your leg means stop." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Her mouth on you, your rules: slower, softer, or stop, and she has to listen. Tell her she's good every time she does." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "She has to ask for your cock nicely before she gets it in her mouth. If she's bratty about it, she waits." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Hands behind her back while she uses her mouth on you. If they wander, she stops and starts over." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Hold her hair out of her face while she goes down on you, and praise her for every single thing she does right." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Go down on him, and pull off with a grin every time he gets bossy. See how long he lets you get away with it." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Use your mouth on him and keep eye contact the whole time. If you look away, he gets to decide what's next." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Lick him slowly from base to tip and tell him he has to earn the rest." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Slide two fingers inside yourself, then taste them while you look him in the eye. Decide if he gets a taste too." },

  // Queen.
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Sit back like you're on a throne. He kisses his way up from your feet, and stops when you raise a hand." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Sit on the edge of the bed and have him kneel. He stays down there until you're satisfied with his work." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Point. Wherever you point, he kisses. No words." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "Ride him like you own him. He calls you his queen, and he only touches where you put his hands." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Kneel in front of her. Tell her three reasons she runs this place, and kiss her hand after each one." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Ask \"What does my queen want?\" Do precisely that, then ask again." },
  { kind: "dare", audience: "him", tier: 4, step: 2, text: "Serve her for five minutes. Whatever she asks for, the answer is \"yes, my queen,\" and then you do it beautifully." },

  // Find out: spanking, light slaps, and overlooked places. Always light first.
  // Only on padded places. Never the lower back over the kidneys, spine,
  // tailbone, neck or head. The cheek is a private idea both have to say yes to.
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Spanking, from nothing up. Start with a pat on the fullest part of her ass and go up one notch at a time. She says \"there\" when it gets good." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "One cupped-hand spank, one flat-hand spank. The first thuds, the second stings. Ask which one she wants again." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Right where her ass meets her thigh. Three light spanks, rubbing the spot warm in between." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Raise your hand, wait, and don't land it. Do that twice. Then land one when she's stopped expecting it." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Light, quick slaps on the inside of her thighs, one side then the other, moving slowly upward. Stop just short." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Pat her pussy lightly with flat fingers, softer than you think. Build a slow rhythm, and let her say if she wants more." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "A light slap on the side of her breast, then your mouth on the same spot. Go softer or firmer when she tells you." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Pinch her nipple gently, hold it for three breaths, then let go. The letting go is the part to notice." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Warm breath behind her ear, then your teeth on the lobe, barely there. Then say one filthy word and stop." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Fingertips and then your tongue along the soft inside of her arm, from wrist to elbow. Slower than makes sense." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Press the heel of your hand into the small of her back and circle it, firm and slow, while she's on her stomach." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Scratch her scalp slowly with all ten fingers, then close your hands in her hair for three seconds and let go." },
  { kind: "try", audience: "him", tier: 4, step: 1, text: "Kiss the back of her neck with your whole body against her back, and don't let her turn around." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "One spank at the deepest point, then hold still. Three times, and she tells you whether to do it again." },
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Give him one good spank and see what his face does." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Tap his cock lightly against your tongue while you look up at him. Ask if he wants it firmer." },
  { kind: "try", audience: "her", tier: 4, step: 1, text: "Pinch, lick, or bite his nipples, one after the other, and have him rank them." },
  { kind: "try", audience: "both", tier: 4, step: 1, text: "Eyes closed for one of you. The other picks five spots nobody ever touches and tries each one. Name your favorite." },

  // Named touch techniques from the OMGYES and Indiana University research.
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Hinting. Circle all around her clit and only brush over it once in a while, as if by accident." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Break the pattern. Get into a rhythm with your fingers, then change one thing just before she expects it." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Find the best half-inch of the stroke. Ask her which part of the motion feels best, then linger on only that part." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Go around the hood of her clit instead of straight on it. One side, then the other. Ask which side is better." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Don't change anything. Same spot, same speed, same pressure, for as long as she likes it." },
  { kind: "try", audience: "him", tier: 4, step: 3, text: "After she comes, cup your whole hand over her, still and warm, until it stops being too much. Then ask if she wants another." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Put your hand over his and drive. He's only there to learn what you do." },
  { kind: "try", audience: "both", tier: 4, step: 1, text: "Playful wrestling, one minute. Whoever ends up on top gets to stay there. Two taps means stop." },

  // Location, pressure, shape and pattern vary a lot from woman to woman
  // (Herbenick et al. 2018), so these ask instead of assuming.
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Three shapes, twenty seconds each: circles, up and down, side to side. She ranks them, then you do her favorite." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Start with pressure so light it's barely there and turn it up a little at a time. She says \"that\" when you hit it." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "One finger on either side of her clit, stroking the lips and not the middle. Slow. Let her decide when that's not enough." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Three waves. Bring her up, ease off, bring her up higher. Tell her which wave you're on." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Hold your hand completely still and let her move against it. She does the steering." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Lube, and a slow massage of everything outside, with no goal at all. Two minutes before you go near the middle." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Press your palm just above her pubic bone, warm and firm, while your fingers are lower down. Ask what it changes." },
  { kind: "try", audience: "him", tier: 4, step: 2, text: "Pick one touch and do it twice: once with her legs apart, once with them together. Ask which was stronger." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Show him how you do it when you're alone. Then put his hand where yours was." },
  { kind: "try", audience: "her", tier: 4, step: 2, text: "Talk him in: higher, lower, softer, slower. One word at a time, until you don't need any words." },
  { kind: "try", audience: "her", tier: 4, step: 3, text: "When you're close, squeeze around him, then let everything go soft. See which one tips you over." },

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
  {
    kind: "explore", audience: "both", tier: 4, text: "Being worshipped: every part of one of you gets kissed and praised, head to toe, nothing asked back.",
    starter: "Ten minutes. Start at the forehead and work down, one true compliment for each place you stop. The one lying there can only say thank you.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Wearing something that means you're theirs for the night: a necklace, a ribbon on the wrist, their shirt.",
    starter: "Choose it together and put it on them slowly. While it's on, they get spoiled and bossed around. Taking it off ends the game, any time.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "A tally that builds all day: every bit of attitude gets counted, and tonight it gets settled.",
    starter: "Try the short version. For the next ten minutes she can be as bratty as she likes, and he keeps count. Then agree together what each one is worth.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Overhearing it: one of you brags about the other as if they weren't in the room.",
    starter: "Close your eyes and pretend you're listening through a door. The other one tells an imaginary friend what you're like in bed, for two whole minutes.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Queen for the night: she's waited on, worshipped, and obeyed.",
    starter: "Ten minutes. She makes herself comfortable and gives the orders. He serves, praises, and asks what else his queen would like.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "The bratty queen: she gives ridiculous orders, and he decides when she's gone too far.",
    starter: "She gets five orders. He obeys with a straight face until one goes too far, and then the crown comes off and he's in charge for five minutes.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "A light tap on the cheek, in the middle of things.",
    starter: "Agree out loud first, on who and how light. One hand steadies the jaw. The other gives one soft tap with the fingers, on the fleshy part of the cheek, well away from the ear and eye. Then stop, look at each other, and decide if there's a second.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "A real spanking, over the knee, taken slowly.",
    starter: "Agree on a number and a word for \"softer.\" Start with rubbing, then light, then a little firmer. Rest your hand there after each one. Finish with lotion and praise.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Being chased and caught.",
    starter: "Ten seconds' head start, lights low, obstacles out of the way. When you're caught, you're pinned and kissed until you give in. Your stop word still works while running.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Strangers at a hotel bar: different names, different lives, going home together.",
    starter: "One of you is already at the counter with a drink. The other walks up. Five minutes of flirting as someone else, and then an invitation.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Going again: seeing if she'd like a second one, with no pressure to get there.",
    starter: "After her first, one minute of a warm, still hand. Then start again at half the pressure. She says keep going or come cuddle.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "A lesson: one of you teaches, the other is a very attentive student.",
    starter: "Pick who teaches. Ten minutes, one subject, plenty of correction. Good answers earn praise and kisses. Wrong answers get repeated until they're right.",
  },
  {
    kind: "explore", audience: "both", tier: 4, text: "Forbidden: pretending the two of you really shouldn't.",
    starter: "Pick the reason you can't. Five minutes of almost touching, almost kissing, and talking yourselves out of it. Then give in.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Letting go completely: chasing a deeper, fuller release, even if it gets messy.",
    starter: "Bathroom first, then a towel down so nobody's thinking about the sheets. Slow and warm to start, then two fingers curled forward with steady pressure. The only job is to relax. Nothing has to happen, and either of you can switch to something else.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Warm wax, dripped slowly, from a massage candle made for skin.",
    starter: "If you have a candle made for skin, blow it out, test it on your own wrist, then drip a little on their back or thighs and rub it in. If you don't, use warmed oil and a blindfold tonight. Never a regular candle.",
  },
  {
    kind: "explore", audience: "both", tier: 4, edge: true, text: "Being hushed: a hand over your mouth while the other one keeps going.",
    starter: "Agree who gets hushed. Palm lightly over the mouth, nose always clear, ten seconds at a time. Two taps means the hand comes off right away.",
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
