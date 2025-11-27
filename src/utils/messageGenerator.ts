import { Relation } from "@/pages/Index";

const messages: Record<Relation, string[]> = {
  friend: [
    "Wishing you a day filled with laughter, joy, and unforgettable memories. Happy Birthday to an amazing friend!",
    "May your birthday be as wonderful and extraordinary as our friendship. Cheers to another year of adventures together!",
    "Happy Birthday! Thank you for being such an incredible friend. Here's to celebrating you today and always!",
  ],
  "best friend": [
    "Happy Birthday to my best friend! You're not just a friend, you're family. Here's to a lifetime of laughter and memories!",
    "To my partner in everything, Happy Birthday! Thank you for being my rock, my confidant, and my greatest cheerleader.",
    "Happy Birthday to the person who knows me better than anyone! Can't imagine life without you. Love you tons!",
  ],
  mother: [
    "To the most amazing mother in the world, Happy Birthday! Thank you for your endless love, wisdom, and support.",
    "Mom, you are my guiding light and inspiration. Wishing you a birthday as beautiful as your heart!",
    "Happy Birthday to the woman who gave me everything. May your day be filled with love, laughter, and joy!",
  ],
  father: [
    "Happy Birthday, Dad! Thank you for being my hero, my mentor, and my biggest supporter. Enjoy your special day!",
    "To the best father anyone could ask for, Happy Birthday! Your strength and wisdom continue to inspire me every day.",
    "Dad, you're not just my father, you're my best friend. Wishing you a birthday filled with happiness and love!",
  ],
  sibling: [
    "Happy Birthday to my partner in crime! Growing up with you has been the greatest adventure of my life.",
    "To my amazing sibling, Happy Birthday! Thanks for all the memories, the laughs, and being my lifelong friend.",
    "Happy Birthday! From childhood games to adult adventures, I'm so grateful to have you as my sibling.",
  ],
  partner: [
    "Happy Birthday to the love of my life! Every moment with you is a gift. Here's to many more birthdays together!",
    "To my incredible partner, Happy Birthday! You make every day brighter and more beautiful. I love you endlessly!",
    "Happy Birthday, my love! Thank you for being my everything. Wishing you a day as amazing as you are!",
  ],
  colleague: [
    "Happy Birthday! Wishing you success, happiness, and wonderful moments both in and out of the office!",
    "To a fantastic colleague and friend, Happy Birthday! Thank you for making work more enjoyable every day.",
    "Happy Birthday! May this year bring you exciting opportunities and all the success you deserve!",
  ],
  grandparent: [
    "Happy Birthday to the most wonderful grandparent! Your love, stories, and wisdom mean the world to me.",
    "To my amazing grandparent, Happy Birthday! Thank you for all the special moments and unconditional love.",
    "Happy Birthday! You've filled my life with so much joy and warmth. Wishing you a day as special as you are!",
  ],
  child: [
    "Happy Birthday to my precious child! Watching you grow brings me endless joy. May all your dreams come true!",
    "To my amazing child, Happy Birthday! You make every day brighter and I'm so proud of the person you're becoming.",
    "Happy Birthday! You are my greatest blessing and I love you more than words can express. Have a magical day!",
  ],
  cousin: [
    "Happy Birthday, cousin! Thanks for being more than family—you're an awesome friend too!",
    "To my fantastic cousin, Happy Birthday! Here's to more fun times and family adventures together!",
    "Happy Birthday! So lucky to have a cousin as amazing as you. Let's make this year unforgettable!",
  ],
  aunt: [
    "Happy Birthday to my wonderful aunt! Your kindness, humor, and love have always meant so much to me.",
    "To the best aunt ever, Happy Birthday! Thank you for all the special moments and being such an inspiration.",
    "Happy Birthday! You're not just my aunt, you're a cherished friend and mentor. Wishing you all the best!",
  ],
  uncle: [
    "Happy Birthday to my awesome uncle! Thanks for all the great advice, laughs, and memories over the years.",
    "To my incredible uncle, Happy Birthday! Your wisdom and sense of humor always brighten my day.",
    "Happy Birthday! So grateful to have an uncle as cool and caring as you. Have an amazing day!",
  ],
  teacher: [
    "Happy Birthday to an exceptional teacher! Thank you for inspiring, guiding, and believing in your students.",
    "To a truly amazing teacher, Happy Birthday! Your dedication and passion make a difference every single day.",
    "Happy Birthday! Thank you for being more than a teacher—you're a mentor and role model. Enjoy your special day!",
  ],
  boss: [
    "Happy Birthday! Wishing you a wonderful day and thanking you for your excellent leadership and guidance.",
    "To a fantastic boss, Happy Birthday! Your vision and support inspire us all to do our best work.",
    "Happy Birthday! Thank you for creating such a positive work environment. Hope your day is as great as you are!",
  ],
  neighbor: [
    "Happy Birthday to a wonderful neighbor! Thank you for making our community such a friendly place.",
    "To my amazing neighbor, Happy Birthday! So grateful to have such kind and thoughtful people next door.",
    "Happy Birthday! You're not just a neighbor, you're a friend. Wishing you all the best on your special day!",
  ],
};

export const getPersonalizedMessage = (name: string, relation: Relation): string => {
  const messageList = messages[relation];
  const randomMessage = messageList[Math.floor(Math.random() * messageList.length)];
  return randomMessage;
};
