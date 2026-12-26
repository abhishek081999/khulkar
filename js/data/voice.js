// Voice training. meter: "pitch" shows how high or low the voice is, "hold" times one long breath.
// phases: [text, seconds] pairs that repeat until the time is over.
window.K = window.K || {};
K.voiceGoals = [
  ["breath", "Breath: the engine", "A steady voice starts with steady air."],
  ["deep", "Deeper and fuller", "Relax the throat and let your chest vibrate. This is where bass comes from."],
  ["clear", "Clearer", "Wake up your lips and tongue so that every word is easy to catch."],
  ["strong", "Stronger", "Be heard at the back of the room without shouting."],
  ["alive", "More expressive", "Stop sounding flat. Move your pitch, speed and pauses."]
];
K.voice = [
{ id:"release", goal:"breath", en:"Loosen your body", secs:45, why:"A tight jaw and neck make the voice thin and high.",
  steps:["Stand tall with your feet apart and your knees soft.","Roll your shoulders back five times.","Tilt your head slowly to each side.","Let your jaw hang, then massage the muscles in front of your ears.","Finish with one big, lazy yawn."] },
{ id:"belly", goal:"breath", en:"Belly breathing", secs:60, why:"Low breathing gives you longer sentences and a calmer sound.", phases:[["Breathe in through your nose, belly out",4],["Breathe out slowly, belly in",6]],
  steps:["Put one hand on your chest and one on your belly.","Breathe in through your nose. Only the lower hand should move.","Breathe out slowly through your mouth.","Keep your shoulders still."] },
{ id:"hiss", goal:"breath", en:"The long sss", secs:60, meter:"hold", why:"It trains you to let the air out slowly, so you don't run out in the middle of a sentence.",
  steps:["Breathe in low.","Let the air out on one long, even sss.","Stop before you feel strained. Rest, then do it again.","Try to keep the sound equally strong from start to end."] },
{ id:"count", goal:"breath", en:"Count on one breath", secs:60, meter:"hold", why:"It joins breath and speech, which is what you need on a stage.",
  steps:["Breathe in low.","Count aloud from one, at normal speed, on a single breath.","Stop while your voice is still strong. Don't squeeze out the last numbers.","Rest and repeat. Add one or two numbers each week."] },
{ id:"natural", goal:"deep", en:"Find your natural pitch", secs:45, meter:"pitch", why:"Many people speak higher than they need to when they are nervous. This finds your relaxed note.",
  steps:["Imagine a friend tells you something and you agree: mm-hmm.","Say mm-hmm five times, relaxed, with your mouth closed.","Now go straight into words on the same note: mm-hmm, one. mm-hmm, two.","That easy note is your home. Start your sentences there."], lines:["Mm-hmm, that's right.","Mm-hmm, I agree with you.","Mm-hmm, my name is..."] },
{ id:"hum", goal:"deep", en:"Chest humming", secs:60, meter:"pitch", why:"Humming makes your chest and face vibrate, and that vibration is what people hear as a rich, warm voice.",
  steps:["Put your hand flat on your chest.","Hum mmm on a comfortable low note. Feel the buzz in your chest and lips.","Slide a little lower, only as far as it stays easy.","Open the hum into a word: mmm-my, mmm-more, mmm-morning."], lines:["My mother makes more mangoes on Monday.","Many men and women meet in the morning."] },
{ id:"yawn", goal:"deep", en:"The yawn and sigh", secs:45, meter:"pitch", why:"A yawn opens the throat and lowers the voice box naturally. An open throat sounds deeper.",
  steps:["Begin a yawn with your mouth closed and feel the space at the back.","Breathe out with a gentle haaa that slides from high to low.","Let it fall by itself. Never push it down.","Keep that open space and say: how, home, hold on."], lines:["Hello, how are you?","Hold on, I'm going home."] },
{ id:"straw", goal:"deep", en:"Hum through a straw", secs:60, meter:"pitch", why:"Speech therapists use this. It lets your vocal cords vibrate with very little effort, so the voice comes out fuller.",
  steps:["Take a drinking straw. If you have none, round your lips as if you are holding one.","Hum an ooo sound through it for five seconds.","Slide gently from low to high and back.","Take the straw away and speak one sentence with the same ease."], lines:["You know who you are.","Do you want to go to the moon?"] },
{ id:"lowread", goal:"deep", en:"Slow, low reading", secs:60, meter:"pitch", why:"It brings your relaxed low voice into real sentences.",
  steps:["Breathe in low and drop your shoulders.","Read each line slowly. Let your voice fall at the end.","Pause and breathe after each line.","If your voice starts to creak or crackle, you are too low. Come up a little."], lines:["Good evening, and thank you for being here.","Take your time. There is no hurry.","I know exactly what we need to do.","Let me tell you a story about a mountain."] },
{ id:"trill", goal:"clear", en:"Lip trills", secs:45, meter:"pitch", why:"It warms up lips, breath and vocal cords together. Singers do this before every show.",
  steps:["Close your lips loosely and blow, like a horse: brrr.","Add your voice to it.","Slide up and down like a motorbike changing gears.","If it stops, press your cheeks gently with two fingers."] },
{ id:"twist", goal:"clear", en:"Tongue twisters", secs:60, why:"They train the exact movements that English needs. Slow and clear beats fast and messy.",
  steps:["Say each line very slowly and open your mouth wide.","Finish the last sound of every word: want, asked, months.","Say it three times, a little faster each time.","Go slower again when you make a mistake."], lines:["Red lorry, yellow lorry, red lorry, yellow lorry.","She sells seashells by the seashore.","A proper cup of coffee in a proper coffee cup.","Which witch wished which wicked wish?","The thirty-three thieves thought they were thrilling.","Very well, Victor. We will wait in the village."] },
{ id:"ends", goal:"clear", en:"Finish your words", secs:60, why:"Swallowed endings are the main reason people ask you to repeat.",
  steps:["Read each line and hit the last sound of every word lightly.","Listen for t, d, k, p, s and the sound -ed.","Now say it naturally, but keep the endings."], lines:["I asked the last guest to wait.","She worked hard and finished first.","The next desk is left of the lift.","He helped us pack the red bags."] },
{ id:"wall", goal:"strong", en:"Speak to the far wall", secs:60, meter:"loud", why:"Power comes from breath and direction, not from the throat.",
  steps:["Look at the wall farthest from you.","Breathe in low, then send the sentence to that wall like a ball.","Feel your belly work and your throat stay loose.","If your throat hurts, you are shouting. Use more air and less force."], lines:["Good morning, everyone!","Can you hear me at the back?","This is the moment we have been waiting for."] },
{ id:"finish", goal:"strong", en:"Strong endings", secs:60, meter:"loud", why:"Most people fade at the end of a sentence, exactly where the important word is.",
  steps:["Take a new breath before each line.","Say the last word with the same strength as the first.","Then stop. Be silent for two seconds."], lines:["We can do this together.","The answer is no.","I need your decision today.","Thank you for your time."] },
{ id:"siren", goal:"alive", en:"The siren", secs:45, meter:"pitch", why:"It stretches your range, so you have more notes to speak with.",
  steps:["Say ooo and slide slowly from your low note to a high one.","Slide back down.","Keep it soft and smooth, with no breaks.","Do it again on eee."] },
{ id:"stress", goal:"alive", en:"Move the strong word", secs:60, why:"In English the strong word carries the meaning. Changing it changes the message.",
  steps:["Say each line and make the word in capitals longer, higher and louder. The first line has I as the strong word.","Notice how the meaning changes.","Then do the same with a sentence of your own."], lines:["I never said she took the car.","I NEVER said she took the car.","I never said SHE took the car.","I never said she took the CAR."] },
{ id:"pause", goal:"alive", en:"The power of the pause", secs:60, why:"A pause makes you sound sure of yourself and gives people time to think.",
  steps:["Read each line. At every full stop, close your mouth and count: one, two.","Do not say umm. Silence is fine.","Look up from the text during each pause."], lines:["I have one question. Why not?","We tried. We failed. We tried again.","There are two kinds of people. Those who wait. And those who begin."] },
{ id:"tone", goal:"alive", en:"Up or down?", secs:60, meter:"pitch", why:"A falling end sounds certain. A rising end sounds like a question, even when it isn't one.",
  steps:["Say each line with your voice falling at the end, as a fact.","Say it again rising, as a question. Hear the difference.","In interviews and meetings, let your statements fall."], lines:["I can do this job.","We'll finish by Friday.","My name is Aman.","That's the right decision."] }
];
K.voiceRoutine = ["release", "belly", "hiss", "trill", "hum", "siren", "twist", "wall"];
K.voicePassage = "Every morning, the sun comes up behind the mountains and the valley slowly fills with light. I open the window, take a deep breath, and listen. Some days are easy, and some days are hard. But every day, I get a new chance to say what I mean, clearly and calmly.";
K.voiceCare = [
  ["Can I really change my voice?", "Partly. The size of your vocal cords sets your basic pitch, and exercise can't change that. But most people never use their full voice. With relaxed muscles, good breath and more vibration, the same voice sounds deeper, warmer and stronger."],
  ["How long does it take?", "You may notice an easier sound right after a warm-up. A lasting habit takes weeks of short daily practice. Five minutes every day is better than an hour on Sunday."],
  ["What helps the voice?", "Water through the day, enough sleep, and a short warm-up before a long call or speech. Steam or a warm drink feels good when your throat is dry."],
  ["What harms it?", "Smoking, shouting, clearing your throat again and again, and forcing your voice lower than it wants to go. Hard whispering also tires the voice."],
  ["When should I stop?", "Stop if anything hurts, burns or makes you hoarse, and rest your voice. If you stay hoarse for more than three weeks, see a doctor."]
];
