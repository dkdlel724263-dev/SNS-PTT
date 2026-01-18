
import { Part, ResultContent, PrivacyType } from './types';

export const PARTS: Part[] = [
  {
    id: 1,
    title: "Part 1: Visual Privacy",
    description: "What's hiding in your photos?",
    questions: [
      {
        id: "p1q1",
        text: "You filmed a TikTok in your school uniform. Your name and school badge are clearly visible. If you upload this...",
        choices: [
          { text: "😎 Totally fine! The dance is what matters.", score: 1 },
          { text: "🙂 No big deal. People probably know my name anyway.", score: 2 },
          { text: "🤔 Unsure. Everyone else posts in uniform too.", score: 3 },
          { text: "😟 A bit risky. I don't want strangers knowing my name.", score: 4 },
          { text: "🚨 No way! I'll cover the badge with a sticker first.", score: 5 },
        ]
      },
      {
        id: "p1q2",
        text: "Unboxing new shoes! The delivery box clearly shows your name, address, and phone number. Post the video?",
        choices: [
          { text: "😎 Doesn't matter! The text is too small to read.", score: 1 },
          { text: "🙂 It's okay. My fans aren't going to stalk me.", score: 2 },
          { text: "🤔 Should I hide it? But editing is so much work.", score: 3 },
          { text: "😟 Worried. Someone might zoom in on my address.", score: 4 },
          { text: "🚨 Danger! I must blur the label before filming.", score: 5 },
        ]
      },
      {
        id: "p1q3",
        text: "Room view vlog! Through the window, the landmarks and buildings near your home are very easy to see.",
        choices: [
          { text: "😎 No problem! My neighborhood view is pretty.", score: 1 },
          { text: "🙂 Fine. Seeing a building doesn't reveal my room number.", score: 2 },
          { text: "🤔 I don't know. Is the background really a risk?", score: 3 },
          { text: "😟 Risky. Someone could track my home using the map.", score: 4 },
          { text: "🚨 Stop! I'll close the curtains. My location is private.", score: 5 },
        ]
      },
      {
        id: "p1q4",
        text: "Airport flex! Posting a photo of your boarding pass. The barcode and booking ID are clearly visible.",
        choices: [
          { text: "😎 Flex it! The barcode is just a cool pattern.", score: 1 },
          { text: "🙂 Fine. Bragging about my trip is more important!", score: 2 },
          { text: "🤔 Can people really steal my info from a barcode?", score: 3 },
          { text: "😟 Might be bad. I'll cover the flight numbers just in case.", score: 4 },
          { text: "🚨 Never! My flight info could get stolen. Cover it!", score: 5 },
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Part 2: Daily Movement",
    description: "Are you being digitally followed?",
    questions: [
      {
        id: "p2q1",
        text: "At a super trendy cafe! Do you post a story with a real-time 'Location Tag' right now?",
        choices: [
          { text: "😎 Of course! Let everyone know I'm at the hot spot!", score: 1 },
          { text: "🙂 It's fine. Only my friends see my stories anyway.", score: 2 },
          { text: "🤔 Maybe I'll wait until I leave to tag the place?", score: 3 },
          { text: "😟 A bit scary. People will know where I am right now.", score: 4 },
          { text: "🚨 Risky! Stalkers could find me. I'll post it later.", score: 5 },
        ]
      },
      {
        id: "p2q2",
        text: "'Walk to School' vlog! It shows your bus stop, your daily path, and exactly where you enter the school.",
        choices: [
          { text: "😎 So aesthetic! It's a great memory of my day.", score: 1 },
          { text: "🙂 It's just a street. No one is paying that much attention.", score: 2 },
          { text: "🤔 Does this show my daily routine too clearly?", score: 3 },
          { text: "😟 Dangerous. Someone could wait for me on this path.", score: 4 },
          { text: "🚨 No way! My daily route is for my eyes only.", score: 5 },
        ]
      },
      {
        id: "p2q3",
        text: "Dancing in front of your house! The video shows your house number and the sound of your door lock code.",
        choices: [
          { text: "😎 Whatever! The dance is fire, the house is just background.", score: 1 },
          { text: "🙂 The code happens so fast, no one will figure it out.", score: 2 },
          { text: "🤔 Hide the house number? I'm not sure.", score: 3 },
          { text: "😟 I feel weird. What if someone learns my password?", score: 4 },
          { text: "🚨 Deleting now! My home and password must stay secret.", score: 5 },
        ]
      },
      {
        id: "p2q4",
        text: "Sharing a screenshot of your 5km run. The map shows the exact start and end points (which is your home).",
        choices: [
          { text: "😎 Proud! I want everyone to see my exact route.", score: 1 },
          { text: "🙂 It's just a neighborhood run. It's fine.", score: 2 },
          { text: "🤔 Wait... is my house location too obvious on the map?", score: 3 },
          { text: "😟 Might be bad. I'm literally giving directions to my house.", score: 4 },
          { text: "🚨 Never share! This is a 100% home location leak.", score: 5 },
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Part 3: Online Circles",
    description: "Who are you talking to?",
    questions: [
      {
        id: "p3q1",
        text: "A stranger DMs you: 'I love your posts! Can I send you a gift? When do you finish school? Tell me your address!'",
        choices: [
          { text: "😎 Lucky me! I'll send my address for the free gift!", score: 1 },
          { text: "🙂 Sure. I'll take the gift and block them if they're weird.", score: 2 },
          { text: "🤔 Maybe I'll just tell them my school name for now?", score: 3 },
          { text: "😟 Suspicious. Why would a stranger give me a free gift?", score: 4 },
          { text: "🚨 Block! This is grooming behavior. Never share info.", score: 5 },
        ]
      },
      {
        id: "p3q2",
        text: "You wanted to stay private, but a friend posts a photo of your face and tags your ID without asking.",
        choices: [
          { text: "😎 It's fine! If my friend looks good, I'm happy.", score: 1 },
          { text: "🙂 A bit annoying, but I'll let it go for our friendship.", score: 2 },
          { text: "🤔 Maybe ask them to untag me quietly?", score: 3 },
          { text: "😟 Not cool. They should have asked before tagging me.", score: 4 },
          { text: "🚨 Delete it! I have a right to control my face online.", score: 5 },
        ]
      },
      {
        id: "p3q3",
        text: "Answering an 'AMA' story. Someone asks for your birthday, height, and which park you visit on Saturdays.",
        choices: [
          { text: "😎 TMI is my vibe! I'll answer every single detail.", score: 1 },
          { text: "🙂 Birthday and height are fine. Everyone shares those.", score: 2 },
          { text: "🤔 I'll answer, but I won't say exactly where I hang out.", score: 3 },
          { text: "😟 Small details can be used to track me. Be careful.", score: 4 },
          { text: "🚨 Ignore! My private life is not for public Q&A.", score: 5 },
        ]
      },
      {
        id: "p3q4",
        text: "A private account with zero posts and no profile picture requests to follow you. Accept?",
        choices: [
          { text: "😎 Yes! More followers = more popularity!", score: 1 },
          { text: "🙂 Why not? I'll see who it is and delete later.", score: 2 },
          { text: "🤔 I'll accept first to check their 'following' list.", score: 3 },
          { text: "😟 Blank accounts are usually creepy. Better ignore.", score: 4 },
          { text: "🚨 Reject! I only let people I know follow me.", score: 5 },
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Part 4: Small Mistakes",
    description: "The little things you might miss.",
    questions: [
      {
        id: "p4q1",
        text: "You used a school computer to check your SNS. The bell rang and you ran to class without logging out.",
        choices: [
          { text: "😎 It'll be fine. No one cares about my account.", score: 1 },
          { text: "🙂 Too lazy to go back. Hope the next person is nice.", score: 2 },
          { text: "🤔 A bit worried. What if someone reads my DMs?", score: 3 },
          { text: "😟 Anxious. I need to change my password right now.", score: 4 },
          { text: "🚨 Emergency! I'll log out remotely via my phone.", score: 5 },
        ]
      },
      {
        id: "p4q2",
        text: "A 'prank challenge' is trending. It involves doing something silly or risky to strangers on camera. Post it?",
        choices: [
          { text: "😎 Guaranteed viral! It's just for fun, everyone loves it.", score: 1 },
          { text: "🙂 It's a memory. We're young, let's be wild.", score: 2 },
          { text: "🤔 Might be too much? I'll post it and see the reaction.", score: 3 },
          { text: "😟 Risky. This could haunt me for a long time.", score: 4 },
          { text: "🚨 No way! I don't want a bad digital footprint.", score: 5 },
        ]
      },
      {
        id: "p4q3",
        text: "Flexing! You post a photo of a cool credit card or ID card without hiding the numbers properly.",
        choices: [
          { text: "😎 Flex! I want everyone to see the 'gold' status.", score: 1 },
          { text: "🙂 It's fine. My friends wouldn't steal my money.", score: 2 },
          { text: "🤔 Maybe a sticker over the numbers? I'm not sure.", score: 3 },
          { text: "😟 Money stuff is scary. I'm worried about scams.", score: 4 },
          { text: "🚨 Disaster! I'm inviting hackers to take my money. Never!", score: 5 },
        ]
      },
      {
        id: "p4q4",
        text: "Sharing a funny video where a stranger's phone number or home address is accidentally shown in the background.",
        choices: [
          { text: "😎 Post it! I'm not the one who filmed it, so I'm safe.", score: 1 },
          { text: "🙂 It's already viral. Me sharing it doesn't change anything.", score: 2 },
          { text: "🤔 Is it okay to show that person's private info?", score: 3 },
          { text: "😟 Spreading someone else's data is wrong. I'll pass.", score: 4 },
          { text: "🚨 Don't share! That's cyberbullying and a privacy crime.", score: 5 },
        ]
      }
    ]
  }
];

export const RESULTS: ResultContent[] = [
  {
    code: "RRRR",
    title: "Walking Personal Info",
    subtitle: "The Clumsy Raccoon 🦝",
    description: "Your life is an open book! You are cheerful and love sharing, but you've left your digital front door wide open. Stalkers and scammers could easily find your house or school.",
    strengths: ["Super friendly 'Inssa'", "Honest and transparent", "Natural content creator"],
    weaknesses: ["Zero visual filters", "Live location leaks", "Vulnerable to social engineering"],
    tips: {
      1: "Set your account to 'Private' immediately. Only let real friends see your posts.",
      2: "Follow the 'Latergram' rule: Post location photos after you've left the place.",
      3: "Blur your name tag and background buildings before you hit upload.",
      4: "Never show shipping labels or barcodes—they contain your phone number!"
    },
    imageUrl: "input_file_2.png"
  },
  {
    code: "SSSS",
    title: "The Iron Wall Guard",
    subtitle: "The Prickly Hedgehog 🦔",
    description: "You are a digital ghost! You protect your data like gold. While you're 100% safe, your friends might think you're a bit too mysterious or hard to reach.",
    strengths: ["Perfect security awareness", "Zero chance of hacking", "Master of stealth"],
    weaknesses: ["Can seem unapproachable", "Missing out on social fun", "A bit over-cautious"],
    tips: {
      1: "Try sharing hobbies (pets, food, art) that don't reveal your face or location.",
      2: "Use 'Close Friends' lists to share stories safely with your real besties.",
      3: "You don't need a blank profile—use a cute avatar to represent yourself!",
      4: "Help your friends stay safe by sharing your top security tips with them."
    },
    imageUrl: "input_file_10.png"
  },
  {
    code: "RSSS",
    title: "The Boasting Peacock",
    subtitle: "The Aesthetic Peacock 🦚",
    description: "You're usually careful, but you lose your head when you have something cool to show off. A concert ticket or a new box? You'll post it and forget the barcode is a key to your life!",
    strengths: ["Great aesthetic sense", "Good location privacy", "Socially selective"],
    weaknesses: ["Flexing over safety", "Barcode blind spots", "Impulsive posting"],
    tips: {
      1: "Use cute digital stickers to cover barcodes and shipping labels on unboxing videos.",
      2: "Always check the background—is your school bag or name tag visible in the flex?",
      3: "Flex your style, not your data. Barcodes contain your personal flight/booking info!",
      4: "Remove shipping labels from boxes before you start filming your unboxing."
    },
    imageUrl: "input_file_9.png"
  },
  {
    code: "SRSS",
    title: "The Lost Pigeon",
    subtitle: "The Navigation Pigeon 🐦",
    description: "You hide your face well, but you're screaming 'I AM HERE!' with your location tags. Anyone can track your daily routine from home to school just by following your posts.",
    strengths: ["Strong visual identity protection", "Smart about face leaks", "Cautious with strangers"],
    weaknesses: ["Real-time location tags", "Predictable daily routes", "Map-based tracking risk"],
    tips: {
      1: "Use broad location tags (like 'New York') instead of specific cafe or building names.",
      2: "Turn on 'Ghost Mode' on map-sharing apps so people can't see your live movement.",
      3: "Wait until you've arrived home safely before posting photos of your hangout spots.",
      4: "Avoid posting your daily path to school—it reveals exactly where you live."
    },
    imageUrl: "input_file_4.png"
  },
  {
    code: "SSRS",
    title: "The Trusting Insider",
    subtitle: "The Palpitating Puppy 🐶",
    description: "Your tech settings are solid, but your heart is too open. You think every nice stranger online is a potential best friend. You're a sweetheart, but you're an easy target for scams.",
    strengths: ["Warm and polite online", "Good technical security", "Natural bridge-builder"],
    weaknesses: ["Believes every compliment", "Hard to say 'No'", "Vulnerable to 'Social Engineering'"],
    tips: {
      1: "Follow the 'No Gift' policy: If a stranger offers gifts or money, block them instantly.",
      2: "Always check for real mutual friends before accepting a new follow request.",
      3: "Set your DM settings to 'Only friends can send requests' to filter out creeps.",
      4: "Remember: Not everyone who likes your photo is your friend. Stay suspicious!"
    },
    imageUrl: "input_file_12.png"
  },
  {
    code: "SSSR",
    title: "The Forgetful Squirrel",
    subtitle: "The Logout Squirrel 🐿️",
    description: "You know the rules, but you're just a bit lazy or forgetful. One minute you're safe, the next you've left your SNS logged in on a school computer for everyone to see!",
    strengths: ["High security knowledge", "Great visual/location habits", "Smart social filter"],
    weaknesses: ["Forgetful basics (Logout)", "Weak public device habits", "Risk of account takeover"],
    tips: {
      1: "Turn on 2-Factor Authentication (2FA) NOW. It's your ultimate safety net.",
      2: "Check 'Login Activity' in your settings monthly and log out of all old devices.",
      3: "Use 'Incognito Mode' whenever you log in on a computer that isn't yours.",
      4: "Set a lock on your phone and individual apps for extra layers of protection."
    },
    imageUrl: "input_file_0.png"
  },
  {
    code: "SRRR",
    title: "The Owl with Glasses",
    subtitle: "The Detail Detective Owl 🦉",
    description: "You have 'Eagle Eyes' for barcodes and tiny labels, but you ignore the big picture. You're hiding a ticket number while leaking your whole life route to thousands of strangers.",
    strengths: ["Sharp eye for visual leaks", "Attentive to detail", "Resourceful"],
    weaknesses: ["Socially vulnerable", "Predictable routine", "Messy account privacy"],
    tips: {
      1: "A clean follower list is as important as a blurred label. Remove strangers today!",
      2: "Delete old location history from your feed—it creates a map of your life.",
      3: "Switch to a 'Private Account' to ensure only trusted people see your details.",
      4: "Don't let your sharp eyes distract you from basic 'Stranger Danger' rules."
    },
    imageUrl: "input_file_7.png"
  },
  {
    code: "RSRR",
    title: "The Secretive Star",
    subtitle: "The Hide-and-Seek Cat 🐱",
    description: "You think 'Privacy = Home Address'. You protect your house like a fort, but you're leaking your school, face, and uniform everywhere else. People can find your home just by tracing your steps!",
    strengths: ["Strong location privacy", "Independent", "Safe at home"],
    weaknesses: ["Ignoring visual leaks", "Illusion of being safe", "Uniform/Identity risks"],
    tips: {
      1: "Your school uniform logo tells people exactly where to find you. Cover it with an emoji.",
      2: "Close the curtains or blur the background in room selfies—reflections reveal your street.",
      3: "Don't accept friend requests from 'blank' accounts, even if they seem harmless.",
      4: "Remember that your identity is more than just your house number. Hide your badge too!"
    },
    imageUrl: "input_file_6.png"
  },
  {
    code: "RRSR",
    title: "The Grumpy Cat",
    subtitle: "The Anti-Social Cat 🐱",
    description: "You're a boss at blocking creeps! But while you're shouting 'Don't talk to me!', you're posting so much public info that people don't even need to talk to you to know everything.",
    strengths: ["Safe from social engineering", "Not easily fooled", "Strong social boundaries"],
    weaknesses: ["Careless visual leaks", "Location tagging habit", "Silent stalker risk"],
    tips: {
      1: "Stop posting photos of your school or neighborhood. Strangers are watching silently.",
      2: "Remove all past location tags from your grid to wipe your digital footprint.",
      3: "Since you hate strangers, your account MUST be private to match your vibe.",
      4: "A block button doesn't fix a leaked address—prevent the leak before it happens!"
    },
    imageUrl: "input_file_1.png"
  },
  {
    code: "RRRS",
    title: "The Robot Security Guard",
    subtitle: "The Robotic Bear 🧸",
    description: "You follow technical rules like a machine—logout, complex passwords, 2FA. But you're 'Doxing' yourself by voluntarily posting uniforms and live locations because it's not in your 'manual'.",
    strengths: ["Perfect device habits", "Reliable security", "Hacker-proof account"],
    weaknesses: ["Doesn't see 'content' risks", "Low social intuition", "Mechanical approach"],
    tips: {
      1: "Follow the 'Grandma Rule': If a bad person saw this post, could they find you?",
      2: "Treat your location and school info as secret passwords. Don't share them!",
      3: "Look for reflections or street signs in your photos before you hit 'Post'.",
      4: "Use your technical skills to help friends set up their 2FA and privacy settings."
    },
    imageUrl: "input_file_3.png"
  },
  {
    code: "RRSS",
    title: "The Online Tiger",
    subtitle: "The Room Tiger 🐯",
    description: "Online, you're a warrior—locked accounts, smart DMs. But in the real world, you're messy with your info. You hide your login but show your home address on an unboxing box!",
    strengths: ["Great digital manners", "Smart interactions", "Hacker-aware"],
    weaknesses: ["Careless physical leaks", "Weak location privacy", "Offline vulnerability"],
    tips: {
      1: "Take off your school uniform or name tag before filming TikToks in your room.",
      2: "Never post 'I'm home alone' or share real-time updates of your empty house.",
      3: "Be as careful with your delivery labels as you are with your SNS passwords.",
      4: "Location privacy is part of your safety—don't leak your neighborhood!"
    },
    imageUrl: "input_file_14.png"
  },
  {
    code: "SSRR",
    title: "The Visual Artist",
    subtitle: "The Artist Rabbit 🐰",
    description: "Your posts are perfectly edited and your location is hidden. You're a creative genius! But your account is wide open to hacking because you trust 'fans' too easily and forget to log out.",
    strengths: ["Perfect content editing", "High location safety", "Creative privacy"],
    weaknesses: ["Weak account security", "Trusts strangers fast", "Careless logout habits"],
    tips: {
      1: "Quality over Quantity: Don't accept requests just to get more followers.",
      2: "Double-check the 'Logout' button every time you leave a school or library PC.",
      3: "Change your password every 3 months to keep your 'Art' safe from hackers.",
      4: "A 'Fan Letter' in DMs can be a phishing link. Never click unrecognized links!"
    },
    imageUrl: "input_file_8.png"
  },
  {
    code: "RSRS",
    title: "The Cautious Celeb",
    subtitle: "The Nervous Meerkat 🦦",
    description: "You want the views, but you're also terrified of being found! You're stuck between 'Look at me!' and 'Don't look at me!', making your security habits very messy and inconsistent.",
    strengths: ["Highly alert", "Big social dreams", "Quick to spot danger"],
    weaknesses: ["Inconsistent rules", "Anxious energy", "Leaking info when excited"],
    tips: {
      1: "Use AR filters or masks if you want to be active publicly without showing your face.",
      2: "Trust your gut: If a conversation with a follower feels weird, block them immediately.",
      3: "Stick to one rule: Name tags are ALWAYS covered, no matter how good the photo looks.",
      4: "You can talk to new people, but NEVER share your school, age, or full name."
    },
    imageUrl: "input_file_5.png"
  },
  {
    code: "SRSR",
    title: "The Selective Ninja",
    subtitle: "The Chameleon 🦎",
    description: "You're great at hiding your face and ignoring strangers. But you totally forget to hide your location! People don't know who you are, but they know exactly where you are standing right now.",
    strengths: ["Good at identity hiding", "Adaptable", "Socially careful"],
    weaknesses: ["Location tag addiction", "Weak device maintenance", "Overconfident"],
    tips: {
      1: "Use 'Ghost Mode' on map apps—you don't need to broadcast your every step.",
      2: "Tag vague locations like 'Hanoi' or 'Seoul' instead of your specific street.",
      3: "Avoid 'challenges' that require you to film pranks or risky stuff in public.",
      4: "Make 'Logging Out' a habit, not a choice. It saves you from account theft."
    },
    imageUrl: "input_file_11.png"
  },
  {
    code: "RSSR",
    title: "The Confused Fox",
    subtitle: "The Clumsy Fox 🦊",
    description: "You locked the front door but left the window wide open. You hide your location perfectly, but you're leaking your uniform and talking to dangerous strangers in DMs.",
    strengths: ["Great location privacy", "Good device habits", "Self-reflective"],
    weaknesses: ["Visual leaks (Uniforms)", "Social rookie", "Inconsistent filters"],
    tips: {
      1: "Stop sharing your school name and grade—that's the master key to finding you.",
      2: "Never meet 'online friends' offline without your parents knowing. Stay safe!",
      3: "Take off your name tag before taking photos. It's a small habit with big impact.",
      4: "Set your account to private to bridge the gap in your visual security."
    },
    imageUrl: "input_file_13.png"
  },
  {
    code: "SRRS",
    title: "The Smart Monkey",
    subtitle: "The Techie Monkey 🐒",
    description: "You know all the app features and technical tricks! Your visuals and locations are safe, but you're way too polite to scammers. You're about to click a 'Free Banana' scam link!",
    strengths: ["Great with app features", "Smart content creator", "Technically skilled"],
    weaknesses: ["Socially vulnerable", "Careless clicker", "A bit too polite online"],
    tips: {
      1: "Never click links sent by strangers, even if they offer gifts or money (Phishing).",
      2: "Avoid logging into your SNS accounts on free or public Wi-Fi—it's not safe.",
      3: "Be skeptical! If someone online is being 'too' nice, there is usually a reason.",
      4: "Use your tech skills to help others spot fake accounts and scam links."
    },
    imageUrl: "input_file_0.png"
  }
];
