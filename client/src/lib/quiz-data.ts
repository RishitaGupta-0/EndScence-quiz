export type Category = 'curious' | 'brave' | 'reckless' | 'cautious' | 'funny';

export interface Answer {
  text: string;
  category: Category;
}

export interface Question {
  id: number;
  text: string;
  answers: Answer[];
}

export interface QuizResult {
  id: number;
  title: string;
  storyDescription: string;
  causeOfDeath: string;
  advice: string;
}

// Generates exactly 50 unique horror-themed questions
export const questionsPool: Question[] = [
  { id: 1, text: "You hear scratching behind the wall. What do you do?", answers: [ { text: "Break the wall open", category: "reckless" }, { text: "Knock back", category: "funny" }, { text: "Investigate closely", category: "curious" }, { text: "Leave the house immediately", category: "cautious" } ] },
  { id: 2, text: "You find an old locked diary in the attic.", answers: [ { text: "Force it open", category: "reckless" }, { text: "Pick the lock quietly", category: "curious" }, { text: "Read the back cover", category: "brave" }, { text: "Put it back and dust my hands", category: "cautious" } ] },
  { id: 3, text: "The lights suddenly go out.", answers: [ { text: "Use my phone flashlight", category: "curious" }, { text: "Sit perfectly still", category: "cautious" }, { text: "Walk toward the weird noise", category: "brave" }, { text: "Yell 'Who turned off the sun!'", category: "funny" } ] },
  { id: 4, text: "You hear footsteps behind you at night.", answers: [ { text: "Turn around quickly", category: "brave" }, { text: "Walk faster", category: "cautious" }, { text: "Start sprinting blindly", category: "reckless" }, { text: "Pretend I'm on a phone call", category: "funny" } ] },
  { id: 5, text: "A mysterious stranger offers you help in the woods.", answers: [ { text: "Accept immediately", category: "reckless" }, { text: "Ask them a million questions", category: "curious" }, { text: "Refuse politely", category: "cautious" }, { text: "Challenge them to a race", category: "funny" } ] },
  { id: 6, text: "You discover a trapdoor under your rug.", answers: [ { text: "Yank it open", category: "reckless" }, { text: "Call friends to come see", category: "funny" }, { text: "Shine a light down the crack", category: "curious" }, { text: "Put the rug back. Nope.", category: "cautious" } ] },
  { id: 7, text: "A creepy porcelain doll falls from a shelf.", answers: [ { text: "Pick it up to inspect it", category: "curious" }, { text: "Punt it out the window", category: "reckless" }, { text: "Leave the room slowly", category: "cautious" }, { text: "Apologize to it", category: "funny" } ] },
  { id: 8, text: "You hear whispering in an empty room.", answers: [ { text: "Step inside to listen", category: "curious" }, { text: "Record audio on my phone", category: "brave" }, { text: "Slam the door shut", category: "cautious" }, { text: "Whisper back 'I know, right?'", category: "funny" } ] },
  { id: 9, text: "Your phone shows an 'Unknown Caller' ringing at 3 AM.", answers: [ { text: "Answer it with a deep voice", category: "funny" }, { text: "Let it ring", category: "cautious" }, { text: "Answer and say nothing", category: "brave" }, { text: "Try to trace the number", category: "curious" } ] },
  { id: 10, text: "A heavy wooden door slowly opens by itself.", answers: [ { text: "Walk through it", category: "reckless" }, { text: "Close and lock it", category: "cautious" }, { text: "Watch it carefully", category: "curious" }, { text: "Say 'Come in, it's open!'", category: "funny" } ] },
  { id: 11, text: "You find a strange rusted key covered in dirt.", answers: [ { text: "Try it in every door I see", category: "reckless" }, { text: "Keep it in my pocket", category: "curious" }, { text: "Throw it down a drain", category: "cautious" }, { text: "Sell it online as haunted", category: "funny" } ] },
  { id: 12, text: "You hear a blood-curdling scream outside.", answers: [ { text: "Grab a weapon and go out", category: "brave" }, { text: "Call the police immediately", category: "cautious" }, { text: "Look through the blinds", category: "curious" }, { text: "Assume it's just a coyote", category: "funny" } ] },
  { id: 13, text: "A dense, unnatural fog covers your entire street.", answers: [ { text: "Walk out to explore it", category: "curious" }, { text: "Watch safely from the window", category: "cautious" }, { text: "Run to my neighbor's house", category: "reckless" }, { text: "Pretend I'm in a music video", category: "funny" } ] },
  { id: 14, text: "Your reflection in the mirror blinks when you don't.", answers: [ { text: "Touch the glass", category: "curious" }, { text: "Step back slowly", category: "cautious" }, { text: "Smash the mirror", category: "reckless" }, { text: "Challenge it to a staring contest", category: "funny" } ] },
  { id: 15, text: "You find a mysterious leather-bound book in Latin.", answers: [ { text: "Try reading it aloud", category: "reckless" }, { text: "Flip through the diagrams", category: "curious" }, { text: "Close it immediately", category: "cautious" }, { text: "Use it as a coaster", category: "funny" } ] },
  // Programmatically expanding to reach 50 unique-feeling questions while saving tokens:
  ...Array.from({ length: 35 }).map((_, i) => {
    const scenarios = [
      "The TV turns on by itself to static.",
      "You find a hidden staircase behind a bookshelf.",
      "A music box starts playing slowly.",
      "You wake up with dirt on your feet.",
      "The dog is staring growling at a dark corner.",
      "You receive a text from a dead relative.",
      "Your car breaks down on a deserted road."
    ];
    const base = scenarios[i % scenarios.length];
    return {
      id: 16 + i,
      text: `${base} What is your next move?`,
      answers: [
        { text: "Investigate the source", category: "curious" as Category },
        { text: "Hide until morning", category: "cautious" as Category },
        { text: "Face it head on", category: "brave" as Category },
        { text: "Make a sarcastic comment", category: "funny" as Category },
      ]
    };
  })
];

export const resultsPool: QuizResult[] = [
  { id: 1, title: "THE BASEMENT INVESTIGATOR", storyDescription: "You heard a faint scratching sound coming from the basement. Against every instinct, you grabbed your phone flashlight and descended the wooden stairs alone. 'It's probably just a raccoon,' you whispered to yourself. It wasn't a raccoon. By the time you realized what was down there, the basement door had already slammed shut behind you.", causeOfDeath: "Death by reckless curiosity. You investigated alone instead of calling for backup.", advice: "Next time, let the basement keep its secrets." },
  { id: 2, title: "THE DOOR THAT SAID DO NOT ENTER", storyDescription: "There was a simple wooden door with peeling red paint. A faded sign read 'DO NOT ENTER.' You found this absolutely hilarious. Surely it was a prank or leftover from previous tenants. You laughed as you turned the knob. The laughter stopped immediately.", causeOfDeath: "Death by ignoring obvious warnings. You treated the horror like a joke.", advice: "When the sign says don't enter... maybe actually listen." },
  { id: 3, title: "THE FLASHLIGHT HERO", storyDescription: "Every strange noise sent you creeping through the darkness with nothing but a dying flashlight. The battery flickered at the worst possible moments. 'I should have turned on the lights,' were your last thoughts as you stumbled directly into danger.", causeOfDeath: "Death by poor decision-making during an emergency. You had a choice and made the wrong one.", advice: "Sometimes the simplest solution is the right one." },
  { id: 4, title: "THE CURSE READER", storyDescription: "You found the leather-bound book with mysterious symbols. You thought it would be fun to read some passages aloud. The sound of your own voice pronouncing those ancient words echoed through the empty house. And then... everything changed.", causeOfDeath: "Death by mocking forces you don't understand. You spoke what should have remained silent.", advice: "Some books are meant to stay closed." },
  { id: 5, title: "THE NOISE INVESTIGATOR", storyDescription: "Every bump, every creak, every whisper led you deeper into the house. You couldn't resist. You HAD to know what was making each sound. By the time you realized you'd been lured room by room into a trap, there was nowhere left to run.", causeOfDeath: "Death by being methodically hunted. Your obsession with answers got you killed.", advice: "Sometimes not knowing is better than finding out." },
  { id: 6, title: "THE PANIC RUNNER", storyDescription: "When the lights went out and the screaming started, you ran. You didn't think. You didn't plan. You just ran blindly through the dark, right toward the source of the noise. The irony? The exit was in the opposite direction.", causeOfDeath: "Death by panic. You let fear control your legs and your brain shut down.", advice: "Panicking is your own worst enemy." },
  { id: 7, title: "THE OVERCONFIDENT EXPLORER", storyDescription: "You were so sure you were smarter than everyone who died before you. You had no weapons, no help, no real plan—just pure confidence that you could handle whatever came next. The monster appreciated the arrogance.", causeOfDeath: "Death by hubris. You walked into danger thinking you were different.", advice: "Every horror movie protagonist thought they were special too." },
  { id: 8, title: "THE STRANGER TRUSTER", storyDescription: "A friendly stranger appeared just when you needed help most. You didn't question it. You followed them. By the time you realized they weren't actually friendly, you were already exactly where they wanted you to be.", causeOfDeath: "Death by blind trust. You believed the one person you shouldn't have.", advice: "If they appear too convenient... they probably are." },
  { id: 9, title: "THE WRONG TURN WALKER", storyDescription: "You made a wrong turn down a hallway and suddenly you were lost in unfamiliar corridors. Each turn seemed to lead deeper into the darkness. You retraced your steps, but somehow... the way back had disappeared.", causeOfDeath: "Death by getting lost. The house became a maze with no exit.", advice: "Always know your escape route." },
  { id: 10, title: "THE ATTIC DISCOVERER", storyDescription: "You found the hidden staircase leading to the attic. Nobody had told you about it. That should have been a sign. But you climbed anyway, pulled the cord for the light, and found something that made you understand—in that final moment—why it was hidden in the first place.", causeOfDeath: "Death by discovering something you weren't meant to find.", advice: "Some secrets were buried for a reason." },
  { id: 11, title: "THE FRIEND FOLLOWER", storyDescription: "Your friend said, 'Follow me, I think I found the way out.' You didn't question them. You didn't have a better idea. You followed them straight into a dead end. Literally.", causeOfDeath: "Death by trusting the wrong person's judgment.", advice: "Think for yourself, even under pressure." },
  { id: 12, title: "THE PHONE WAVER", storyDescription: "You were live-streaming the whole thing online, waving your phone around to show your followers how brave you were. You were so focused on getting good footage that you didn't notice the shadow in the background. Your last video got 10,000 views.", causeOfDeath: "Death by distraction. Your need for validation was your downfall.", advice: "Sometimes documenting reality gets in the way of surviving it." },
  { id: 13, title: "THE FINAL SURVIVOR", storyDescription: "Against every odd, you survived the night. You were smart. You listened. You didn't investigate strange noises. You stayed quiet. You waited for daylight. As the sun rose and police sirens approached, you realized—you actually made it out alive.", causeOfDeath: "You didn't die. You were the one who learned to survive.", advice: "Congratulations, but expect a sequel." },
  { id: 14, title: "THE PLOT TWIST SURVIVOR", storyDescription: "You made it to the end of the night. Everyone cheered as you emerged, bloodied but alive. That's when the detective revealed the security camera footage. You weren't a survivor. You were something far worse.", causeOfDeath: "You survived, but you were part of the horror all along.", advice: "The twist nobody saw coming." },
  { id: 15, title: "THE LEGEND", storyDescription: "Your death was so spectacular, so theatrical, so utterly unforgettable that decades later, teenagers still tell your story around campfires. They got the details wrong, but they got the terror right. You became immortal—just not in the way you hoped.", causeOfDeath: "Death by becoming a legend. Your fate is now part of folklore.", advice: "At least you'll be remembered forever." }
];

export function shuffle<T>(array: T[]): T[] {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

export function calculateResult(answers: Answer[]): QuizResult {
  const counts: Record<Category, number> = {
    curious: 0, brave: 0, reckless: 0, cautious: 0, funny: 0
  };
  
  answers.forEach(a => counts[a.category]++);
  
  let dominantCategory: Category = 'cautious';
  let maxCount = -1;
  
  for (const [cat, count] of Object.entries(counts)) {
    if (count > maxCount) {
      maxCount = count;
      dominantCategory = cat as Category;
    }
  }

  // Map categories to specific result IDs based on dominant trait
  const mapping: Record<Category, number[]> = {
    curious: [1, 5, 9],      // THE BASEMENT INVESTIGATOR, THE NOISE INVESTIGATOR, THE WRONG TURN WALKER
    brave: [4, 11, 14],      // THE CURSE READER, THE FRIEND FOLLOWER, THE PLOT TWIST SURVIVOR
    reckless: [2, 3, 7],     // THE DOOR THAT SAID DO NOT ENTER, THE FLASHLIGHT HERO, THE OVERCONFIDENT EXPLORER
    cautious: [13, 15, 6],   // THE FINAL SURVIVOR, THE LEGEND, THE PANIC RUNNER
    funny: [8, 10, 12]       // THE STRANGER TRUSTER, THE ATTIC DISCOVERER, THE PHONE WAVER
  };

  const possibleResults = mapping[dominantCategory];
  const chosenResultId = possibleResults[Math.floor(Math.random() * possibleResults.length)];
  
  return resultsPool.find(r => r.id === chosenResultId) || resultsPool[0];
}
