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
  description: string;
  advice: string;
  primaryCategory: Category;
}

export const questions: Question[] = [
  {
    id: 1,
    text: "You hear scratching behind the wall. What do you do?",
    answers: [
      { text: "Break the wall open", category: "reckless" },
      { text: "Knock on the wall", category: "brave" },
      { text: "Ignore it", category: "cautious" },
      { text: "Tell the ghost to pay rent", category: "funny" }
    ]
  },
  {
    id: 2,
    text: "You find an old locked diary in the attic.",
    answers: [
      { text: "Force it open", category: "reckless" },
      { text: "Read it quietly", category: "curious" },
      { text: "Take photos of it", category: "funny" },
      { text: "Put it back", category: "cautious" }
    ]
  },
  {
    id: 3,
    text: "The lights suddenly go out.",
    answers: [
      { text: "Use phone flashlight", category: "curious" },
      { text: "Sit perfectly still", category: "cautious" },
      { text: "Walk toward the noise", category: "brave" },
      { text: "Scream loudly", category: "funny" }
    ]
  },
  {
    id: 4,
    text: "You hear footsteps behind you at night.",
    answers: [
      { text: "Turn around quickly", category: "brave" },
      { text: "Walk faster", category: "cautious" },
      { text: "Start running blindly", category: "reckless" },
      { text: "Pretend nothing happened", category: "funny" }
    ]
  },
  {
    id: 5,
    text: "A mysterious stranger offers help.",
    answers: [
      { text: "Accept immediately", category: "reckless" },
      { text: "Ask them questions", category: "curious" },
      { text: "Refuse politely", category: "cautious" },
      { text: "Ask if they are single", category: "funny" }
    ]
  },
  {
    id: 6,
    text: "You discover a trapdoor in your house.",
    answers: [
      { text: "Open it", category: "curious" },
      { text: "Call friends first", category: "cautious" },
      { text: "Jump right in", category: "reckless" },
      { text: "Put a rug over it", category: "funny" }
    ]
  },
  {
    id: 7,
    text: "A creepy doll falls from a shelf.",
    answers: [
      { text: "Pick it up", category: "curious" },
      { text: "Throw it away", category: "brave" },
      { text: "Leave the room", category: "cautious" },
      { text: "Talk to it jokingly", category: "funny" }
    ]
  },
  {
    id: 8,
    text: "You hear whispering in an empty room.",
    answers: [
      { text: "Investigate closely", category: "curious" },
      { text: "Yell 'Who's there?!'", category: "brave" },
      { text: "Close the door", category: "cautious" },
      { text: "Whisper back", category: "funny" }
    ]
  },
  {
    id: 9,
    text: "Your phone suddenly shows 'Unknown Caller'.",
    answers: [
      { text: "Answer it immediately", category: "reckless" },
      { text: "Ignore it completely", category: "cautious" },
      { text: "Record the call", category: "curious" },
      { text: "Answer with a fake accent", category: "funny" }
    ]
  },
  {
    id: 10,
    text: "A door slowly opens by itself.",
    answers: [
      { text: "Walk through it", category: "reckless" },
      { text: "Slam it shut", category: "brave" },
      { text: "Watch carefully", category: "curious" },
      { text: "Leave the area entirely", category: "cautious" }
    ]
  },
  {
    id: 11,
    text: "You find a strange key on the floor.",
    answers: [
      { text: "Try it in every lock", category: "curious" },
      { text: "Keep it in your pocket", category: "brave" },
      { text: "Throw it far away", category: "cautious" },
      { text: "Swallow it", category: "reckless" }
    ]
  },
  {
    id: 12,
    text: "You hear a scream outside your house.",
    answers: [
      { text: "Go outside to look", category: "brave" },
      { text: "Call the police", category: "cautious" },
      { text: "Lock the door", category: "cautious" },
      { text: "Grab a frying pan", category: "funny" }
    ]
  },
  {
    id: 13,
    text: "A thick fog covers the entire street.",
    answers: [
      { text: "Explore it", category: "curious" },
      { text: "Watch from the window", category: "cautious" },
      { text: "Run into it blindly", category: "reckless" },
      { text: "Pretend you are in a music video", category: "funny" }
    ]
  },
  {
    id: 14,
    text: "Your reflection moves slightly differently.",
    answers: [
      { text: "Touch the mirror", category: "curious" },
      { text: "Step back slowly", category: "cautious" },
      { text: "Punch the glass", category: "reckless" },
      { text: "Have a dance battle with it", category: "funny" }
    ]
  },
  {
    id: 15,
    text: "You find a mysterious ancient book.",
    answers: [
      { text: "Read it aloud", category: "reckless" },
      { text: "Flip through the pages", category: "curious" },
      { text: "Close it immediately", category: "cautious" },
      { text: "Sell it on eBay", category: "funny" }
    ]
  },
  {
    id: 16,
    text: "The TV turns on by itself to static.",
    answers: [
      { text: "Stare into the static", category: "curious" },
      { text: "Unplug it", category: "cautious" },
      { text: "Smash it", category: "reckless" },
      { text: "Complain about the cable bill", category: "funny" }
    ]
  },
  {
    id: 17,
    text: "You see a dark figure at the end of the hallway.",
    answers: [
      { text: "Walk towards it", category: "brave" },
      { text: "Hide under a blanket", category: "cautious" },
      { text: "Charge at it screaming", category: "reckless" },
      { text: "Wave politely", category: "funny" }
    ]
  },
  {
    id: 18,
    text: "A creepy child asks you to play a game.",
    answers: [
      { text: "Ask what game", category: "curious" },
      { text: "Say 'No' firmly", category: "brave" },
      { text: "Run away", category: "cautious" },
      { text: "Challenge them to Mario Kart", category: "funny" }
    ]
  },
  {
    id: 19,
    text: "Your car breaks down on a deserted road.",
    answers: [
      { text: "Check the engine", category: "brave" },
      { text: "Lock the doors and wait", category: "cautious" },
      { text: "Walk into the woods for help", category: "reckless" },
      { text: "Take a nap", category: "funny" }
    ]
  },
  {
    id: 20,
    text: "You find a VHS tape labeled 'DO NOT WATCH'.",
    answers: [
      { text: "Watch it immediately", category: "reckless" },
      { text: "Examine the tape", category: "curious" },
      { text: "Burn it", category: "brave" },
      { text: "Record over it with a sitcom", category: "funny" }
    ]
  },
  {
    id: 21,
    text: "A Ouija board is sitting on the table.",
    answers: [
      { text: "Ask it a question", category: "curious" },
      { text: "Throw it out the window", category: "brave" },
      { text: "Leave the house", category: "cautious" },
      { text: "Ask for lottery numbers", category: "funny" }
    ]
  },
  {
    id: 22,
    text: "The basement door is slightly ajar.",
    answers: [
      { text: "Peek inside", category: "curious" },
      { text: "Lock it from the outside", category: "cautious" },
      { text: "Walk down without a light", category: "reckless" },
      { text: "Yell 'I have a gun!'", category: "funny" }
    ]
  },
  {
    id: 23,
    text: "You wake up with mud on your shoes, but you were asleep.",
    answers: [
      { text: "Check your security cameras", category: "curious" },
      { text: "Wash them and ignore it", category: "cautious" },
      { text: "Follow the muddy footprints", category: "reckless" },
      { text: "Blame the dog", category: "funny" }
    ]
  },
  {
    id: 24,
    text: "A music box starts playing on its own.",
    answers: [
      { text: "Listen to the melody", category: "curious" },
      { text: "Smash it to pieces", category: "brave" },
      { text: "Back out of the room", category: "cautious" },
      { text: "Start dancing", category: "funny" }
    ]
  },
  {
    id: 25,
    text: "You find a hidden room behind a bookshelf.",
    answers: [
      { text: "Enter without hesitation", category: "reckless" },
      { text: "Shine a light inside", category: "curious" },
      { text: "Seal the wall back up", category: "cautious" },
      { text: "Calculate the extra square footage", category: "funny" }
    ]
  },
  {
    id: 26,
    text: "Your dog is barking viciously at an empty corner.",
    answers: [
      { text: "Look closely at the corner", category: "curious" },
      { text: "Stand between the dog and the corner", category: "brave" },
      { text: "Leave the house with the dog", category: "cautious" },
      { text: "Bark with the dog", category: "funny" }
    ]
  },
  {
    id: 27,
    text: "The GPS leads you to an abandoned asylum.",
    answers: [
      { text: "Go inside to look around", category: "reckless" },
      { text: "Turn the car around immediately", category: "cautious" },
      { text: "Take photos from outside", category: "curious" },
      { text: "Leave a 1-star review for the app", category: "funny" }
    ]
  },
  {
    id: 28,
    text: "You find a rusty knife under your pillow.",
    answers: [
      { text: "Keep it for protection", category: "brave" },
      { text: "Call the police", category: "cautious" },
      { text: "Try to find fingerprints", category: "curious" },
      { text: "Go back to sleep", category: "reckless" }
    ]
  },
  {
    id: 29,
    text: "Someone knocks at 3:00 AM.",
    answers: [
      { text: "Open the door", category: "reckless" },
      { text: "Look through the peephole", category: "curious" },
      { text: "Hide in the closet", category: "cautious" },
      { text: "Yell 'Come back tomorrow!'", category: "funny" }
    ]
  },
  {
    id: 30,
    text: "A painting's eyes seem to follow you.",
    answers: [
      { text: "Stare back to assert dominance", category: "brave" },
      { text: "Turn it facing the wall", category: "cautious" },
      { text: "Examine the canvas", category: "curious" },
      { text: "Draw a mustache on it", category: "funny" }
    ]
  },
  {
    id: 31,
    text: "You receive an email from yourself, sent from the future.",
    answers: [
      { text: "Read the whole thing", category: "curious" },
      { text: "Delete it as spam", category: "cautious" },
      { text: "Reply asking for stock tips", category: "funny" },
      { text: "Follow its exact instructions", category: "reckless" }
    ]
  },
  {
    id: 32,
    text: "The campfire suddenly goes out.",
    answers: [
      { text: "Wander to find more wood", category: "reckless" },
      { text: "Huddle together in silence", category: "cautious" },
      { text: "Turn on a flashlight", category: "curious" },
      { text: "Start telling a ghost story", category: "funny" }
    ]
  },
  {
    id: 33,
    text: "You hear a baby crying in the graveyard.",
    answers: [
      { text: "Run towards the sound", category: "brave" },
      { text: "Walk the other way", category: "cautious" },
      { text: "Follow the sound slowly", category: "curious" },
      { text: "Cover your ears and hum", category: "funny" }
    ]
  },
  {
    id: 34,
    text: "A creepy old woman gives you an amulet.",
    answers: [
      { text: "Wear it instantly", category: "reckless" },
      { text: "Refuse to touch it", category: "cautious" },
      { text: "Examine the markings", category: "curious" },
      { text: "Try to pawn it", category: "funny" }
    ]
  },
  {
    id: 35,
    text: "The bathtub fills with dark red liquid.",
    answers: [
      { text: "Touch it to see what it is", category: "curious" },
      { text: "Drain it immediately", category: "brave" },
      { text: "Leave the bathroom forever", category: "cautious" },
      { text: "Add some bath bombs", category: "funny" }
    ]
  },
  {
    id: 36,
    text: "You find a camera with pictures of you sleeping.",
    answers: [
      { text: "Hunt down the photographer", category: "brave" },
      { text: "Call the police and leave", category: "cautious" },
      { text: "Look through all the photos", category: "curious" },
      { text: "Check if you look good", category: "funny" }
    ]
  },
  {
    id: 37,
    text: "A scarecrow is standing in your living room.",
    answers: [
      { text: "Attack it", category: "reckless" },
      { text: "Walk out the front door", category: "cautious" },
      { text: "Poke it with a broom", category: "curious" },
      { text: "Dress it in your clothes", category: "funny" }
    ]
  },
  {
    id: 38,
    text: "You hear your name called from the woods.",
    answers: [
      { text: "Follow the voice", category: "reckless" },
      { text: "Ignore it and walk away", category: "cautious" },
      { text: "Shout back", category: "brave" },
      { text: "Pretend your name is Bob", category: "funny" }
    ]
  },
  {
    id: 39,
    text: "The walls of the hotel bleed.",
    answers: [
      { text: "Taste it", category: "reckless" },
      { text: "Pack your bags immediately", category: "cautious" },
      { text: "Investigate the floor above", category: "curious" },
      { text: "Ask for a refund", category: "funny" }
    ]
  },
  {
    id: 40,
    text: "You find a skull buried in your garden.",
    answers: [
      { text: "Dig up the rest", category: "curious" },
      { text: "Call the authorities", category: "cautious" },
      { text: "Keep it as a trophy", category: "reckless" },
      { text: "Use it as a planter", category: "funny" }
    ]
  },
  {
    id: 41,
    text: "The elevator stops on the 13th floor, which doesn't exist.",
    answers: [
      { text: "Step out to look", category: "curious" },
      { text: "Mash the close door button", category: "cautious" },
      { text: "Yell into the darkness", category: "brave" },
      { text: "Complain about maintenance", category: "funny" }
    ]
  },
  {
    id: 42,
    text: "Your reflection blinks when you didn't.",
    answers: [
      { text: "Stare intently at it", category: "curious" },
      { text: "Smash the mirror", category: "brave" },
      { text: "Run out of the house", category: "cautious" },
      { text: "Ask for a high five", category: "funny" }
    ]
  },
  {
    id: 43,
    text: "You discover your new house was built on a cemetery.",
    answers: [
      { text: "Perform a seance", category: "reckless" },
      { text: "Move out", category: "cautious" },
      { text: "Research the history", category: "curious" },
      { text: "Charge admission for ghost tours", category: "funny" }
    ]
  },
  {
    id: 44,
    text: "A clown doll keeps appearing in different rooms.",
    answers: [
      { text: "Burn it", category: "brave" },
      { text: "Set up a camera", category: "curious" },
      { text: "Lock it in a safe", category: "cautious" },
      { text: "Put it in the neighbor's yard", category: "funny" }
    ]
  },
  {
    id: 45,
    text: "You hear dragging sounds on the roof.",
    answers: [
      { text: "Climb up to check", category: "reckless" },
      { text: "Hide in the basement", category: "cautious" },
      { text: "Grab a weapon and wait", category: "brave" },
      { text: "Turn up the TV volume", category: "funny" }
    ]
  },
  {
    id: 46,
    text: "The radio broadcasts a warning about you specifically.",
    answers: [
      { text: "Listen carefully", category: "curious" },
      { text: "Flee town", category: "cautious" },
      { text: "Arm yourself", category: "brave" },
      { text: "Call the station to complain", category: "funny" }
    ]
  },
  {
    id: 47,
    text: "You see footprints on the ceiling.",
    answers: [
      { text: "Follow where they lead", category: "curious" },
      { text: "Leave immediately", category: "cautious" },
      { text: "Get a ladder", category: "reckless" },
      { text: "Worry about cleaning them", category: "funny" }
    ]
  },
  {
    id: 48,
    text: "Your shadow detaches from you and walks away.",
    answers: [
      { text: "Chase it down", category: "brave" },
      { text: "Stand in the dark", category: "cautious" },
      { text: "Investigate how it happened", category: "curious" },
      { text: "Say 'Good luck out there'", category: "funny" }
    ]
  },
  {
    id: 49,
    text: "A mysterious countdown appears on your computer screen.",
    answers: [
      { text: "Wait to see what happens", category: "curious" },
      { text: "Unplug the computer", category: "cautious" },
      { text: "Try to hack it", category: "reckless" },
      { text: "Order pizza before it ends", category: "funny" }
    ]
  },
  {
    id: 50,
    text: "You find a voodoo doll under your bed.",
    answers: [
      { text: "Poke it with a needle", category: "reckless" },
      { text: "Throw it out", category: "cautious" },
      { text: "Study its construction", category: "curious" },
      { text: "Give it a little kiss", category: "funny" }
    ]
  }
];

export const results: QuizResult[] = [
  { id: 1, title: "THE CURIOUS VICTIM", description: "Your curiosity is stronger than your survival instincts.", advice: "Next time... mind your own business.", primaryCategory: "curious" },
  { id: 2, title: "THE HERO WHO TRIPS", description: "You try to save everyone but gravity wins.", advice: "Next time... watch your step.", primaryCategory: "brave" },
  { id: 3, title: "THE FIRST TO GO", description: "You ignored every warning sign.", advice: "Next time... listen to the creepy old locals.", primaryCategory: "reckless" },
  { id: 4, title: "THE COMIC RELIEF", description: "You made jokes until the monster noticed you.", advice: "Next time... stay quiet.", primaryCategory: "funny" },
  { id: 5, title: "THE MYSTERIOUS DISAPPEARANCE", description: "You vanish halfway through the story.", advice: "Next time... stick with the group.", primaryCategory: "cautious" },
  { id: 6, title: "THE SUSPICIOUS SURVIVOR", description: "You survive but everyone suspects you.", advice: "Next time... look a little more scared.", primaryCategory: "cautious" },
  { id: 7, title: "THE OVERCONFIDENT EXPLORER", description: "You believe nothing can scare you.", advice: "Next time... believe in ghosts.", primaryCategory: "reckless" },
  { id: 8, title: "THE DOOR OPENER", description: "If a door says do not enter, you enter first.", advice: "Next time... read the signs.", primaryCategory: "curious" },
  { id: 9, title: "THE FLASHLIGHT INVESTIGATOR", description: "You investigate every noise with a tiny flashlight.", advice: "Next time... buy a floodlight. Or just run.", primaryCategory: "curious" },
  { id: 10, title: "THE WRONG PLACE WRONG TIME", description: "You were simply unlucky.", advice: "Next time... stay home and watch Netflix.", primaryCategory: "reckless" },
  { id: 11, title: "THE PANIC RUNNER", description: "Your survival plan is running.", advice: "Next time... do some cardio beforehand.", primaryCategory: "cautious" },
  { id: 12, title: "THE UNLUCKY FRIEND", description: "You followed the wrong group.", advice: "Next time... pick better friends.", primaryCategory: "funny" },
  { id: 13, title: "THE FINAL SURVIVOR", description: "Against all odds you survive the entire horror movie.", advice: "Next time... write a book about it.", primaryCategory: "brave" },
  { id: 14, title: "THE PLOT TWIST CHARACTER", description: "You survive but reveal a shocking secret.", advice: "Next time... no spoilers.", primaryCategory: "funny" },
  { id: 15, title: "THE GHOST STORY LEGEND", description: "You didn't survive but your story becomes legend.", advice: "Next time... haunt the rich people.", primaryCategory: "brave" }
];

export const getRandomQuestions = (count: number): Question[] => {
  const shuffled = [...questions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

export const calculateResult = (answers: Category[]): QuizResult => {
  const counts: Record<Category, number> = {
    curious: 0, brave: 0, reckless: 0, cautious: 0, funny: 0
  };
  
  answers.forEach(cat => counts[cat]++);
  
  let topCategory: Category = 'curious';
  let maxCount = -1;
  
  Object.entries(counts).forEach(([cat, count]) => {
    if (count > maxCount) {
      maxCount = count;
      topCategory = cat as Category;
    }
  });

  // Filter results that match the primary category
  const matchingResults = results.filter(r => r.primaryCategory === topCategory);
  
  // If we found matches, pick a random one from the matching category pool
  // This ensures variety while respecting the dominant trait
  if (matchingResults.length > 0) {
    return matchingResults[Math.floor(Math.random() * matchingResults.length)];
  }
  
  return results[0]; // Fallback
};
