// ── DATA ──────────────────────────────────────────────────────────────────────
const BOOKS_DATA = [
  {
    id: 1,
    isbn: '9780525559474',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    genre: 'Fiction',
    price: 749,
    oldPrice: 899,
    badge: 'best',
    stars: '★★★★★',
    image: 'assets/cover_midnight_library.webp',
    takeaways: [
      "Explore life's infinite paths and the weight of choices",
      "A deeply comforting look at overcoming regrets and finding meaning",
      "Over 5 million copies sold worldwide and winner of the Goodreads Choice Award"
    ],
    specs: {
      format: "Hardcover",
      pages: 304,
      publisher: "Viking",
      pubDate: "September 29, 2020",
      language: "English",
      isbn10: "0525559477",
      isbn13: "978-0525559474",
      dimensions: "5.3 x 1.1 x 8.3 inches",
      weight: "13.4 ounces"
    },
    authorBio: "Matt Haig is the number one bestselling author of Reasons to Stay Alive, Notes on a Nervous Planet, and several highly acclaimed novels, including How to Stop Time and The Humans. His work has been translated into over forty languages and has sold millions of copies worldwide.",
    authorSub: "#1 New York Times Bestselling Author",
    authorAvatar: "MH",
    excerpt: "Between life and death there is a library, she said. And within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets? Nora had never felt so sure that she wanted to die, but now she was forced to look at all the lives she might have lived, and decide what truly makes life worth living.",
    reviews: [
      { name: "Amanda S.", rating: 5, title: "Exactly what I needed to read", date: "2 days ago", content: "This book completely changed my perspective on life and regrets. The concept of the Midnight Library is so beautifully explored. I couldn't put it down and ended up finishing it in two sittings. Highly recommend it to anyone feeling lost!", initial: "A", avatarColor: "var(--bronze)" },
      { name: "Michael R.", rating: 4, title: "Thought provoking and warm", date: "1 week ago", content: "A very cozy read. The pacing was a bit slow in the middle, but the ending was incredibly satisfying. Matt Haig has a wonderful way of putting complex emotions into simple, resonant sentences.", initial: "M", avatarColor: "var(--leather)" },
      { name: "Karthik P.", rating: 5, title: "Deeply moving", date: "2 weeks ago", content: "A beautiful exploration of mental health and self-acceptance. Highly recommend the audiobook too, but holding this hardcover version is a joy in itself.", initial: "K", avatarColor: "var(--gold)" }
    ],
    editorialReview: {
      quote: "A beautiful fable about the choices we make and the regrets we carry. Haig's masterpiece is a warm, life-affirming read.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 2,
    isbn: '9780735211292',
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help & Business',
    price: 899,
    oldPrice: 1099,
    badge: 'sale',
    stars: '★★★★★',
    image: 'assets/cover_atomic_habits.webp',
    takeaways: [
      "Learn how tiny 1% changes accumulate into massive life-changing results",
      "Master the four laws of behavior change to break bad habits and build good ones",
      "Practical strategies for design, cues, cravings, response, and rewards"
    ],
    specs: {
      format: "Hardcover",
      pages: 320,
      publisher: "Avery",
      pubDate: "October 16, 2018",
      language: "English",
      isbn10: "0735211299",
      isbn13: "978-0735211292",
      dimensions: "6.3 x 1.1 x 9.3 inches",
      weight: "1.1 pounds"
    },
    authorBio: "James Clear is a writer and speaker focused on habits, decision making, and continuous improvement. He is the author of the #1 New York Times bestseller Atomic Habits. His popular email newsletter, the 3-2-1 Newsletter, has over 1 million subscribers.",
    authorSub: "#1 New York Times Bestseller",
    authorAvatar: "JC",
    excerpt: "On the last day of my sophomore year of high school, I was hit in the face with a baseball bat. As my classmate took a full swing, the bat slipped out of his hands and flew toward me before striking me directly between the eyes. My nose was broken. My brain had undergone a severe injury... It was a long journey back, but it taught me that habits are the compound interest of self-improvement.",
    reviews: [
      { name: "Sarah K.", rating: 5, title: "Life-changing advice", date: "4 days ago", content: "I've read a lot of self-help books, but this one is by far the most practical. Clear provides clear actionable steps. Implementing the 2-minute rule has already helped me start reading daily and working out regularly.", initial: "S", avatarColor: "var(--bronze)" },
      { name: "John D.", rating: 5, title: "Outstanding framework", date: "3 weeks ago", content: "A masterpiece of behavioral psychology translated into everyday actions. Clear writes with incredible clarity and compiles years of research into a manual for life.", initial: "J", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "Atomic Habits is a stellar guide to breaking bad routines and forming positive habits. Highly structured and immensely useful.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 3,
    isbn: '9780441172719',
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Sci-Fi & Fantasy',
    price: 649,
    oldPrice: 750,
    badge: 'sale',
    stars: '★★★★☆',
    image: 'assets/cover_dune.webp',
    takeaways: [
      "Immerse yourself in the greatest sci-fi epic of all time",
      "Intricate themes of ecology, religion, power, and political intrigue",
      "The inspiration for the award-winning cinematic franchise"
    ],
    specs: {
      format: "Paperback",
      pages: 604,
      publisher: "Ace",
      pubDate: "October 1, 1990",
      language: "English",
      isbn10: "0441172717",
      isbn13: "978-0441172719",
      dimensions: "5.5 x 1.3 x 8.2 inches",
      weight: "1.2 pounds"
    },
    authorBio: "Frank Herbert (1920–1986) was an American science fiction novelist, best known for his 1965 novel Dune and its five sequels. Dune is the best-selling science fiction novel of all time and is widely considered a masterpiece of the genre.",
    authorSub: "Hugo & Nebula Award Winner",
    authorAvatar: "FH",
    excerpt: "A beginning is the time for taking the most delicate care that the balances are correct. This every sister of the Bene Gesserit knows. To begin your study of the life of Muad'Dib, then, take care that you first place him in his time: born in the 57th year of the Padishah Emperor, Shaddam IV. And place him most particularly on Arrakis, the desert planet...",
    reviews: [
      { name: "Vikram R.", rating: 5, title: "A masterpiece of world-building", date: "5 days ago", content: "There is nothing quite like Dune. The political intrigue, ecological themes, and spiritual elements blend into a rich narrative that deserves multiple readings. This edition looks gorgeous.", initial: "V", avatarColor: "var(--bronze)" },
      { name: "Elena G.", rating: 4, title: "Slow but incredibly rewarding", date: "1 month ago", content: "The terminology is dense at first, but once you adjust to the pacing, it's an absolute page-turner. Paul Atreides' journey is legendary.", initial: "E", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "An absolute pinnacle of science fiction literature. Dune creates a world so complete and vivid that it remains unmatched.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 4,
    isbn: '9780061122415',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    genre: 'Fiction',
    price: 549,
    oldPrice: null,
    badge: 'new',
    stars: '★★★★★',
    image: 'assets/cover_the_alchemist.webp',
    takeaways: [
      "A beautiful allegorical fable about listening to your heart and pursuing your dreams",
      "One of the most translated books in history, inspiring millions of readers",
      "A warm, quick read filled with timeless wisdom and spiritual depth"
    ],
    specs: {
      format: "Paperback",
      pages: 208,
      publisher: "HarperOne",
      pubDate: "April 15, 2014",
      language: "English",
      isbn10: "0062315005",
      isbn13: "978-0062315007",
      dimensions: "5.3 x 0.5 x 8.0 inches",
      weight: "5.6 ounces"
    },
    authorBio: "Paulo Coelho is a Brazilian lyricist and novelist and a member of the Brazilian Academy of Letters. He is best known for his novel The Alchemist, which became an international bestseller and has been translated into 80 languages.",
    authorSub: "Bestselling Novelist",
    authorAvatar: "PC",
    excerpt: "The boy's name was Santiago. Dusk was falling as he arrived with his herd at an abandoned church. The roof had fallen in long ago, and an enormous sycamore had grown on the spot where the sacristy had once stood. He decided to spend the night there...",
    reviews: [
      { name: "Rohan M.", rating: 5, title: "Pure inspiration", date: "1 day ago", content: "A simple story with profound life lessons. Whenever I feel stuck, I re-read this book. It teaches us to see the signs and follow our Personal Legend.", initial: "R", avatarColor: "var(--bronze)" },
      { name: "Claire T.", rating: 5, title: "A modern fable for the soul", date: "2 weeks ago", content: "Coelho writes with a poetic simplicity that makes this book universal. It's a quick read but the lessons stick with you forever.", initial: "C", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "Coelho's fable is simple and transformative. It speaks directly to the soul of anyone who has ever dreamed of finding their personal legend.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 5,
    isbn: '9780062316097',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'History & Science',
    price: 799,
    oldPrice: 950,
    badge: 'best',
    stars: '★★★★★',
    image: 'assets/cover_sapiens.webp',
    takeaways: [
      "An evolutionary history of humanity from insignificant apes to rulers of Earth",
      "Explores how shared myths like money, religion, and nation-states shape society",
      "Provocative questions about our species' future and the search for happiness"
    ],
    specs: {
      format: "Paperback",
      pages: 512,
      publisher: "Harper Perennial",
      pubDate: "May 15, 2015",
      language: "English",
      isbn10: "0062316095",
      isbn13: "978-0062316097",
      dimensions: "5.3 x 1.2 x 8.0 inches",
      weight: "14.4 ounces"
    },
    authorBio: "Yuval Noah Harari is an Israeli historian, philosopher, and bestselling author of Sapiens: A Brief History of Humankind, Homo Deus: A Brief History of Tomorrow, and 21 Lessons for the 21st Century. He is a professor at the Hebrew University of Jerusalem.",
    authorSub: "Bestselling Historian & Scholar",
    authorAvatar: "YH",
    excerpt: "About 13.5 billion years ago, matter, energy, space and time came into being in what is known as the Big Bang. The story of these fundamental features of our universe is called physics. About 300,000 years after their appearance, matter and energy started to coalesce into complex structures, called atoms...",
    reviews: [
      { name: "Anish K.", rating: 5, title: "Mind-blowing perspective", date: "6 days ago", content: "This book completely reframes human history. The concept of imaginary realities (like corporations and money) is particularly enlightening. A must-read for every human.", initial: "A", avatarColor: "var(--bronze)" },
      { name: "Sophie L.", rating: 4, title: "Highly engaging history", date: "3 weeks ago", content: "Very sweeping and accessible. While some details are simplified, Harari is an excellent storyteller who makes big history feel readable and exciting.", initial: "S", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "Harari sweeps away the cobwebs of history with this brilliant, challenging account of how Homo sapiens conquered the globe.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 6,
    isbn: '9781455586691',
    title: 'Deep Work',
    author: 'Cal Newport',
    genre: 'Self-Help & Business',
    price: 699,
    oldPrice: null,
    badge: 'new',
    stars: '★★★★☆',
    image: 'assets/cover_deep_work.webp',
    takeaways: [
      "Four rules for cultivating the rare and valuable superpower of deep focus",
      "Actionable methods to minimize digital distractions and shallow tasks",
      "Backed by psychological insights and historical examples of high achievers"
    ],
    specs: {
      format: "Hardcover",
      pages: 304,
      publisher: "Grand Central Publishing",
      pubDate: "January 5, 2016",
      language: "English",
      isbn10: "1455586692",
      isbn13: "978-1455586691",
      dimensions: "6.3 x 1.1 x 9.3 inches",
      weight: "14.4 ounces"
    },
    authorBio: "Cal Newport is an Associate Professor of Computer Science at Georgetown University and the author of seven books, including Deep Work, Digital Minimalism, and A World Without Email. He writes about the intersection of technology, culture, and work.",
    authorSub: "Georgetown Professor & Author",
    authorAvatar: "CN",
    excerpt: "In the spring of 1921, Carl Jung bought some land in the village of Bollingen. He decided to build a simple two-story stone house. He called it the Tower. Over time, it became his place of retreat, a sanctuary where he could focus on his deep psychological work without distraction...",
    reviews: [
      { name: "David M.", rating: 5, title: "Extremely relevant for knowledge workers", date: "1 week ago", content: "This book is a wake-up call in our hyper-connected world. The distinction between deep and shallow work is critical. Highly actionable tips on blocking schedule and quitting social media.", initial: "D", avatarColor: "var(--bronze)" },
      { name: "Priya S.", rating: 4, title: "Helped me reclaim my focus", date: "1 month ago", content: "A solid productivity framework. Some of it feels a bit rigid, but the core thesis that concentration is a muscle is absolutely correct and has helped my studies.", initial: "P", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "A masterclass on how to survive and thrive in an age of constant digital distraction. Newport's advice is indispensable.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 7,
    isbn: '9780451524935',
    title: '1984',
    author: 'George Orwell',
    genre: 'Fiction',
    price: 399,
    oldPrice: 499,
    badge: 'sale',
    stars: '★★★★★',
    image: 'assets/cover_1984.webp',
    takeaways: [
      "The definitive dystopian novel exploring state surveillance and thought control",
      "Features iconic concepts like Big Brother, Doublethink, and Newspeak",
      "A chillingly relevant cautionary tale about truth, power, and freedom"
    ],
    specs: {
      format: "Mass Market Paperback",
      pages: 328,
      publisher: "Signet Classic",
      pubDate: "January 1, 1950",
      language: "English",
      isbn10: "0451524934",
      isbn13: "978-0451524935",
      dimensions: "4.2 x 0.8 x 6.8 inches",
      weight: "6.4 ounces"
    },
    authorBio: "George Orwell (1903–1950) was the pen name of Eric Arthur Blair, an English novelist, essayist, journalist, and critic. He is best known for his allegorical novella Animal Farm and the dystopian novel Nineteen Eighty-Four.",
    authorSub: "Acclaimed Dystopian Novelist",
    authorAvatar: "GO",
    excerpt: "It was a bright cold day in April, and the clocks were striking thirteen. Winston Smith, his chin nuzzled into his breast in an effort to escape the vile wind, slipped quickly through the glass doors of Victory Mansions, though not quickly enough to prevent a swirl of gritty dust from entering along with him...",
    reviews: [
      { name: "Mark W.", rating: 5, title: "Terrifyingly brilliant", date: "3 days ago", content: "A book that everyone needs to read. It's frightening how prophetic Orwell was. The ending is devastating but perfect. Absolute genius.", initial: "M", avatarColor: "var(--bronze)" },
      { name: "Tanvi S.", rating: 5, title: "Masterpiece of political fiction", date: "2 weeks ago", content: "A chilling exploration of psychological control and the loss of individual freedom. It stays with you long after the final page.", initial: "T", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "Orwell's masterpiece remains the ultimate warning against totalitarianism and the manipulation of truth. Essential reading for every generation.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 8,
    isbn: '9780374533557',
    title: 'Thinking, Fast & Slow',
    author: 'D. Kahneman',
    genre: 'History & Science',
    price: 849,
    oldPrice: null,
    badge: 'new',
    stars: '★★★★☆',
    image: 'assets/cover_thinking_fast_slow.webp',
    takeaways: [
      "Understand the two systems that drive our decision-making and cognitive biases",
      "Learn why our intuition is often flawed and how to think more rationally",
      "Written by Daniel Kahneman, the Nobel laureate in Economic Sciences"
    ],
    specs: {
      format: "Paperback",
      pages: 499,
      publisher: "Farrar, Straus and Giroux",
      pubDate: "April 2, 2013",
      language: "English",
      isbn10: "0374533555",
      isbn13: "978-0374533557",
      dimensions: "5.4 x 1.0 x 8.3 inches",
      weight: "14.4 ounces"
    },
    authorBio: "Daniel Kahneman (1934–2024) was an Israeli-American psychologist and economist notable for his work on the psychology of judgment and decision-making, as well as behavioral economics, for which he was awarded the 2002 Nobel Memorial Prize in Economic Sciences.",
    authorSub: "Nobel Laureate in Economics",
    authorAvatar: "DK",
    excerpt: "Every author, I suppose, has in mind a setting in which readers of his or her work could benefit from reading it. Mine is the office watercooler, where opinions are shared and gossip is exchanged. I hope to enrich the vocabulary that people use when they talk about the judgments and choices of others...",
    reviews: [
      { name: "Nikhil A.", rating: 5, title: "Dense, brilliant book", date: "1 week ago", content: "A monumental work. It explains so many irrational behaviors that we exhibit daily. It takes time to digest, but it's well worth the effort.", initial: "N", avatarColor: "var(--bronze)" },
      { name: "Laura B.", rating: 4, title: "Fascinating behavioral psychology", date: "2 months ago", content: "It's a textbook-style read but written with incredible accessibility. It will make you question your own thoughts and choices in the best possible way.", initial: "L", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "A landmark book in social science and behavioral economics. Kahneman's insights into human error and decision-making will change how you think.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 9,
    isbn: '9780399588174',
    title: 'Educated',
    author: 'Tara Westover',
    genre: 'History & Science',
    price: 599,
    oldPrice: 699,
    badge: 'best',
    stars: '★★★★★',
    image: 'assets/cover_educated.webp',
    takeaways: [
      "A powerful testament to the transformative power of education",
      "Over 2 years on the New York Times Bestseller list",
      "A deeply moving exploration of family ties and self-discovery"
    ],
    specs: {
      format: "Paperback",
      pages: 352,
      publisher: "Random House",
      pubDate: "February 20, 2018",
      language: "English",
      isbn10: "0399588177",
      isbn13: "978-0399588174",
      dimensions: "5.5 x 0.8 x 8.2 inches",
      weight: "11.2 ounces"
    },
    authorBio: "Tara Westover is an American memoirist, essayist and historian. Her memoir Educated debuted at #1 on the New York Times bestseller list and was a finalist for several national awards.",
    authorSub: "Bestselling Memoirist & Historian",
    authorAvatar: "TW",
    excerpt: "My strongest memory is not a memory. It's something I imagined, then came to remember as if it had happened. The memory is of the wind. It was a cold wind, blowing through the pines...",
    reviews: [
      { name: "Divya N.", rating: 5, title: "Simply unforgettable", date: "1 week ago", content: "Tara's writing is lyrical and raw. The resilience she shows in the face of emotional abuse and isolation is inspiring. An absolute masterpiece.", initial: "D", avatarColor: "var(--bronze)" },
      { name: "Rahul S.", rating: 5, title: "Incredible transformation", date: "3 weeks ago", content: "A book that highlights how critical education is to expanding one's perspective on life. I finished it in one day.", initial: "R", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "Educated is a heart-wrenching, beautiful, and profoundly inspirational narrative of self-reinvention. We highly recommend it.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 10,
    isbn: '9780593135204',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    genre: 'Sci-Fi & Fantasy',
    price: 699,
    oldPrice: 799,
    badge: 'new',
    stars: '★★★★★',
    image: 'assets/cover_project_hail_mary.webp',
    takeaways: [
      "A gripping tale of scientific survival and unlikely friendship",
      "From the bestselling author of The Martian",
      "Soon to be a major motion picture starring Ryan Gosling"
    ],
    specs: {
      format: "Hardcover",
      pages: 476,
      publisher: "Ballantine Books",
      pubDate: "May 4, 2021",
      language: "English",
      isbn10: "0593135202",
      isbn13: "978-0593135204",
      dimensions: "6.2 x 1.4 x 9.3 inches",
      weight: "1.4 pounds"
    },
    authorBio: "Andy Weir is a former software engineer who became a full-time writer after the success of his debut novel, The Martian. He loves space travel, science history, and coding.",
    authorSub: "Bestselling Sci-Fi Novelist",
    authorAvatar: "AW",
    excerpt: "I wake up. I don't know who I am or where I am. I don't know what I'm supposed to be doing. I am in a bed. I have tubes in my arms. I feel weak. The room is white. The lights are bright...",
    reviews: [
      { name: "Hari M.", rating: 5, title: "Better than The Martian!", date: "2 days ago", content: "I didn't think Weir could top his first book, but this one is even more engaging. The science is solid and the relationship between the characters is heartwarming. Rocky is the best!", initial: "H", avatarColor: "var(--bronze)" },
      { name: "Sneha V.", rating: 5, title: "A science lover's dream", date: "2 weeks ago", content: "Exciting, smart, funny, and incredibly creative. I couldn't put this down. Weir is a master of solving space disasters with physics.", initial: "S", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "Project Hail Mary is an absolute triumph of sci-fi. A fast, funny, and deeply satisfying adventure.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 11,
    isbn: '9781250301697',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    genre: 'Fiction',
    price: 499,
    oldPrice: 599,
    badge: 'sale',
    stars: '★★★★☆',
    image: 'assets/cover_silent_patient.webp',
    takeaways: [
      "A shocking psychological thriller with a legendary plot twist",
      "Over 1 million copies sold and translated into 40+ languages",
      "Winner of the Goodreads Choice Award for Mystery & Thriller"
    ],
    specs: {
      format: "Paperback",
      pages: 336,
      publisher: "Celadon Books",
      pubDate: "February 5, 2019",
      language: "English",
      isbn10: "1250301696",
      isbn13: "978-1250301697",
      dimensions: "5.5 x 0.8 x 8.2 inches",
      weight: "10.4 ounces"
    },
    authorBio: "Alex Michaelides was born in Cyprus. He has an MA in English Literature from Cambridge University and an MFA in Screenwriting from the American Film Institute. The Silent Patient was his debut novel.",
    authorSub: "Bestselling Thriller Writer",
    authorAvatar: "AM",
    excerpt: "Alicia Berenson was thirty-three years old when she killed her husband. They had been married for seven years. They were both artists—she was a painter, and he was a fashion photographer. They lived in a large house in London...",
    reviews: [
      { name: "Vijay C.", rating: 4, title: "Incredible ending", date: "4 days ago", content: "The build-up is slow, but the final twist was something I never saw coming. It completely recontextualizes the whole story. Highly recommend.", initial: "V", avatarColor: "var(--bronze)" },
      { name: "Pooja D.", rating: 5, title: "Edge of my seat", date: "1 month ago", content: "A dark, atmospheric psychological mystery. The narrative style keeping diary entries alongside the therapist's view works incredibly well.", initial: "P", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "An excellent, tightly wound thriller that holds your attention from start to finish. The twist is truly legendary.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 12,
    isbn: '9780307352156',
    title: 'Quiet',
    author: 'Susan Cain',
    genre: 'Self-Help & Business',
    price: 549,
    oldPrice: null,
    badge: 'new',
    stars: '★★★★★',
    image: 'assets/cover_quiet.webp',
    takeaways: [
      "Explore the hidden power of introverts in a world that can't stop talking",
      "Backed by extensive psychological research and case studies",
      "A guide to understanding leadership, collaboration, and education styles"
    ],
    specs: {
      format: "Paperback",
      pages: 368,
      publisher: "Crown",
      pubDate: "January 29, 2013",
      language: "English",
      isbn10: "0307352153",
      isbn13: "978-0307352156",
      dimensions: "5.2 x 0.8 x 8.0 inches",
      weight: "11.2 ounces"
    },
    authorBio: "Susan Cain is an American writer and lecturer, and author of the 2012 non-fiction book Quiet: The Power of Introverts in a World That Can't Stop Talking, which argues that modern Western culture misunderstands and undervalues introverts.",
    authorSub: "Bestselling Author & Speaker",
    authorAvatar: "SC",
    excerpt: "The rise of the Extrovert Ideal has been documented by historians and psychologists. In the nineteenth century, we lived in what historians call a Culture of Character, where the ideal self was serious, disciplined, and honorable...",
    reviews: [
      { name: "Deepak S.", rating: 5, title: "A validation for all introverts", date: "5 days ago", content: "This book changed my view of myself. As an introvert working in a highly corporate environment, it taught me that my listening and detail skills are absolute superpowers.", initial: "D", avatarColor: "var(--bronze)" },
      { name: "Marta F.", rating: 5, title: "Insightful and liberating", date: "3 weeks ago", content: "Extremely well researched and written. It should be required reading for all managers and teachers who structure workplaces around extroverts.", initial: "M", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "Quiet is a groundbreaking book that redefines how we view introversion and extroversion. A masterpiece of psychology.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 13,
    isbn: '9780134685991',
    title: 'Clean Code',
    author: 'Robert C. Martin',
    genre: 'Software & Tech',
    price: 649,
    oldPrice: 799,
    badge: 'sale',
    stars: '★★★★★',
    image: 'assets/cover_clean_code.webp',
    takeaways: [
      "Master the art of readable, maintainable, and reusable code",
      "Learn solid principles and industry-standard refactoring techniques",
      "Essential reading for every professional software engineer"
    ],
    specs: {
      format: "Paperback",
      pages: 464,
      publisher: "Prentice Hall",
      pubDate: "August 1, 2008",
      language: "English",
      isbn10: "0134685997",
      isbn13: "978-0134685991",
      dimensions: "7.5 x 1.2 x 9.2 inches",
      weight: "2.1 pounds"
    },
    authorBio: "Robert C. Martin (Uncle Bob) has been a software professional since 1970 and is the founder of Uncle Bob Consulting. He is also a featured columnist for many software publications and has published hundreds of articles on software development.",
    authorSub: "Software Craftsmanship Leader",
    authorAvatar: "RM",
    excerpt: "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code. But it doesn't have to be that way.",
    reviews: [
      { name: "Arjun P.", rating: 5, title: "Bible for clean code", date: "1 week ago", content: "This book completely changed how I write code. The chapters on naming and functions alone are worth the price. A must-read for every developer.", initial: "A", avatarColor: "var(--bronze)" }
    ],
    editorialReview: {
      quote: "Clean Code is a definitive guide to writing code that is easy to understand, maintain, and extend.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 14,
    isbn: '9780201633610',
    title: 'Design Patterns',
    author: 'Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides',
    genre: 'Software & Tech',
    price: 899,
    oldPrice: 1099,
    badge: 'sale',
    stars: '★★★★★',
    image: 'assets/cover_design_patterns.webp',
    takeaways: [
      "Explore timeless solutions to common software design problems",
      "Learn creational, structural, and behavioral patterns",
      "Foundation knowledge for every senior developer"
    ],
    specs: {
      format: "Hardcover",
      pages: 416,
      publisher: "Addison-Wesley Professional",
      pubDate: "October 31, 1994",
      language: "English",
      isbn10: "0201633612",
      isbn13: "978-0201633610",
      dimensions: "7.6 x 1.2 x 9.3 inches",
      weight: "2.4 pounds"
    },
    authorBio: "The Gang of Four (GoF) are Erich Gamma, Richard Helm, Ralph Johnson, and John Vlissides. Their work revolutionized software engineering by documenting recurring design patterns in object-oriented programming.",
    authorSub: "Gang of Four",
    authorAvatar: "GoF",
    excerpt: "Designing object-oriented software is hard, and designing reusable object-oriented software is even harder. You must find related objects, factor them into classes at the right granularity, and define interfaces that balance flexibility and extensibility.",
    reviews: [
      { name: "Kavita R.", rating: 5, title: "The patterns bible", date: "2 weeks ago", content: "This is the book that started it all. Yes, it is old, but the patterns remain relevant. Every professional developer should have this on their shelf.", initial: "K", avatarColor: "var(--gold)" }
    ],
    editorialReview: {
      quote: "Design Patterns is the seminal work on software design patterns that influenced a generation of programmers.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 15,
    isbn: '9780596007126',
    title: 'Head First Java',
    author: 'Kathy Sierra, Bert Bates',
    genre: 'Software & Tech',
    price: 599,
    oldPrice: 749,
    badge: 'sale',
    stars: '★★★★☆',
    image: 'assets/cover_head_first_java.webp',
    takeaways: [
      "Learn Java fundamentals through a visually rich, brain-friendly format",
      "Master object-oriented programming, threads, and collections",
      "Perfect for beginners and experienced developers alike"
    ],
    specs: {
      format: "Paperback",
      pages: 720,
      publisher: "O'Reilly Media",
      pubDate: "February 19, 2005",
      language: "English",
      isbn10: "0596009208",
      isbn13: "978-0596009206",
      dimensions: "8.0 x 1.6 x 9.4 inches",
      weight: "2.6 pounds"
    },
    authorBio: "Kathy Sierra is a programming instructor and developer who has worked as a master trainer for Sun Microsystems. Bert Bates is a software developer and instructor who has been involved in the software industry for over 25 years.",
    authorSub: "Learning Experts",
    authorAvatar: "KS",
    excerpt: "Learning a complex new language, especially a programming language, is no easy task. This book is designed to get you up to speed with Java using a unique visual format that engages your mind and teaches you what you need to know.",
    reviews: [
      { name: "Rahul M.", rating: 4, title: "Great beginner book", date: "3 days ago", content: "The Head First series is perfect for visual learners. I went from knowing nothing about Java to building small applications in a few weeks.", initial: "R", avatarColor: "var(--bronze)" }
    ],
    editorialReview: {
      quote: "Head First Java combines humor, puzzles, and visuals to make learning Java fast, enjoyable, and effective.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 16,
    isbn: '9781617294945',
    title: 'Microservices Patterns',
    author: 'Chris Richardson',
    genre: 'Software & Tech',
    price: 799,
    oldPrice: 999,
    badge: 'sale',
    stars: '★★★★★',
    image: 'assets/cover_microservices.webp',
    takeaways: [
      "Design and deploy scalable microservice architectures",
      "Learn patterns for service communication, data management, and resilience",
      "Real-world case studies and implementation strategies"
    ],
    specs: {
      format: "Paperback",
      pages: 520,
      publisher: "Manning Publications",
      pubDate: "October 30, 2018",
      language: "English",
      isbn10: "1617294549",
      isbn13: "978-1617294545",
      dimensions: "7.4 x 1.3 x 9.2 inches",
      weight: "2.0 pounds"
    },
    authorBio: "Chris Richardson is a developer, consultant, and speaker who has been designing and implementing microservice architectures since 2012. He is the founder of the MicroProfile specification and the author of the popular microservices.io website.",
    authorSub: "Microservices Pioneer",
    authorAvatar: "CR",
    excerpt: "Microservices solves many problems in enterprise software development, but it also introduces new challenges. This book provides a comprehensive catalog of patterns for designing, building, and operating microservice systems.",
    reviews: [
      { name: "Neha J.", rating: 5, title: "The microservices handbook", date: "1 week ago", content: "Clear, thorough, and extremely practical. Richardson explains complex distributed system concepts in a way that is accessible. Highly recommended for backend developers.", initial: "N", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "Microservices Patterns is the definitive guide to managing the complexity of microservice-based systems.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 17,
    isbn: '9780139376058',
    title: 'The Pragmatic Programmer',
    author: 'David Thomas, Andrew Hunt',
    genre: 'Software & Tech',
    price: 699,
    oldPrice: 899,
    badge: 'sale',
    stars: '★★★★★',
    image: 'assets/cover_pragmatic.webp',
    takeaways: [
      "Timeless advice for becoming a better software developer",
      "Master personal responsibility, career growth, and architectural techniques",
      "A practical guide to writing flexible, adaptable, and robust code"
    ],
    specs: {
      format: "Hardcover",
      pages: 352,
      publisher: "Addison-Wesley Professional",
      pubDate: "October 30, 2019",
      language: "English",
      isbn10: "0135957052",
      isbn13: "978-0135957059",
      dimensions: "7.5 x 1.1 x 9.2 inches",
      weight: "1.9 pounds"
    },
    authorBio: "David Thomas and Andrew Hunt are founders of the Pragmatic Bookshelf. They have been programming, consulting, and training since the 1980s and are known for their practical, no-nonsense approach to software development.",
    authorSub: "Pragmatic Founders",
    authorAvatar: "DT",
    excerpt: "The Pragmatic Programmer is a timeless text that will help you become a better programmer. It cuts through the noise and focuses on what really matters: how to write better software, work better with people, and build a rewarding career.",
    reviews: [
      { name: "Sanjay K.", rating: 5, title: "Worth reading every year", date: "4 days ago", content: "I revisit this book annually. Each time I find new insights. The advice on career management and learning is just as valuable as the technical content.", initial: "S", avatarColor: "var(--gold)" }
    ],
    editorialReview: {
      quote: "The Pragmatic Programmer is the ultimate guide to mastering the craft of software development.",
      author: "The PageTurn Editorial Team"
    }
  },
  {
    id: 18,
    isbn: '9781491950357',
    title: 'Learning Python',
    author: 'Mark Lutz',
    genre: 'Software & Tech',
    price: 849,
    oldPrice: 1099,
    badge: 'sale',
    stars: '★★★★☆',
    image: 'assets/cover_learning_python.webp',
    takeaways: [
      "Comprehensive introduction to Python programming from basics to advanced topics",
      "Master data structures, functions, classes, and modules",
      "Ideal for beginners and those new to Python"
    ],
    specs: {
      format: "Paperback",
      pages: 1648,
      publisher: "O'Reilly Media",
      pubDate: "June 30, 2013",
      language: "English",
      isbn10: "1449355730",
      isbn13: "978-1449355739",
      dimensions: "7.0 x 2.2 x 9.1 inches",
      weight: "4.6 pounds"
    },
    authorBio: "Mark Lutz is a leading Python trainer and the author of the earlier editions of Learning Python, which is widely considered the definitive guide to Python programming. He has been writing about Python since 1995.",
    authorSub: "Python Veteran Author",
    authorAvatar: "ML",
    excerpt: "Google and YouTube use Python for their web and data processing infrastructure. Python powers the scientific computing revolution, the explosion in machine learning, and the rise of DevOps. This book is designed to get you up to speed quickly.",
    reviews: [
      { name: "Deepika V.", rating: 4, title: "Comprehensive Python guide", date: "1 week ago", content: "This book is huge but thorough. It covers everything from basic syntax to advanced metaprogramming. Great as a reference and a learning tool.", initial: "D", avatarColor: "var(--leather)" }
    ],
    editorialReview: {
      quote: "Learning Python is the most comprehensive and well-structured introduction to the Python language.",
      author: "The PageTurn Editorial Team"
    }
  }
];

let cart = [
  {id:2, qty:1},
  {id:3, qty:1},
];

// ── GENERATE CARD HELPERS (GLOBALLY SCOPED) ───────────────────────────────────
const BADGE_MAP = { best: 'Bestseller', new: 'New', sale: 'On Sale' };

const generateSimpleDealsCard = (b) => {
  return `
  <div class="premium-book-card" onclick="window.location.href='404.html'">
    <img class="premium-book-img" src="${b.image}" alt="${b.title}" style="height: 250px; width: 100%; object-fit: cover;">
    <div class="premium-book-body">
      <div class="premium-book-title" style="margin-bottom: 12px; font-weight: 700; height: 44px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${b.title}</div>
      <button class="premium-add-btn" onclick=\"event.stopPropagation(); window.location.href='404.html'\">ADD TO BAG</button>
    </div>
  </div>
  `;
};

const getBookBgStyle = (id) => {
  switch(id) {
    case 1: // The Midnight Library
      return 'background: radial-gradient(circle, #111a2e 0%, #0a0f1d 100%);';
    case 2: // Atomic Habits
      return 'background: radial-gradient(circle, #ffffff 0%, #f1f5f9 100%);';
    case 3: // Dune
      return 'background: radial-gradient(circle, #5f2b0f 0%, #1a0b04 100%);';
    case 4: // The Alchemist
      return 'background: radial-gradient(circle, #0e2042 0%, #071024 100%);';
    case 5: // Sapiens
      return 'background: radial-gradient(circle, #0e3025 0%, #071b14 100%);';
    case 6: // Deep Work
      return 'background: radial-gradient(circle, #251842 0%, #120b24 100%);';
    case 7: // 1984
      return 'background: radial-gradient(circle, #3d1c1c 0%, #1e0d0d 100%);';
    case 8: // Thinking, Fast & Slow
      return 'background: radial-gradient(circle, #1e293b 0%, #0f172a 100%);';
    case 9: // Educated
      return 'background: radial-gradient(circle, #1a2f4c 0%, #0a1626 100%);';
    case 10: // Project Hail Mary
      return 'background: radial-gradient(circle, #1c3d3d 0%, #0d1e1e 100%);';
    case 11: // The Silent Patient
      return 'background: radial-gradient(circle, #421c1c 0%, #210d0d 100%);';
    case 12: // Quiet
      return 'background: radial-gradient(circle, #1a332d 0%, #0d1b17 100%);';
    case 13: // Clean Code
      return 'background: radial-gradient(circle, #1c3021 0%, #0e1b10 100%);';
    case 14: // Design Patterns
      return 'background: radial-gradient(circle, #1f2937 0%, #111827 100%);';
    case 15: // Head First Java
      return 'background: radial-gradient(circle, #271c3c 0%, #130d21 100%);';
    case 16: // Microservices Patterns
      return 'background: radial-gradient(circle, #1e293b 0%, #0f172a 100%);';
    case 17: // The Pragmatic Programmer
      return 'background: radial-gradient(circle, #1f2937 0%, #111827 100%);';
    case 18: // Learning Python
      return 'background: radial-gradient(circle, #2c3e50 0%, #1a252f 100%);';
    default:
      return 'background: radial-gradient(circle, #1e293b 0%, #0f172a 100%);';
  }
};

const generateDealsCard = (b) => {
    let oldPriceHtml = '';
    let saveHtml = '';
    if(b.oldPrice) {
      const discount = Math.round(((b.oldPrice - b.price) / b.oldPrice) * 100);
      oldPriceHtml = `<span class="premium-book-oldprice">₹${b.oldPrice}</span>`;
      saveHtml = `<span class="premium-book-off">${discount}% OFF</span>`;
    }
    
    let tagColor = 'rgba(225, 29, 72, 0.15)'; let tagText = 'var(--primary)'; 
    if (b.genre === 'Fiction') { tagColor = 'rgba(225, 29, 72, 0.15)'; tagText = 'var(--primary)'; }
    else if (b.genre === 'Sci-Fi & Fantasy') { tagColor = 'rgba(225, 29, 72, 0.15)'; tagText = 'var(--primary)'; }
    else if (b.genre === 'Self-Help & Business') { tagColor = 'rgba(225, 29, 72, 0.15)'; tagText = 'var(--primary)'; }
    else if (b.genre === 'History & Science') { tagColor = 'rgba(225, 29, 72, 0.15)'; tagText = 'var(--primary)'; }
    
    return `
    <div class="premium-book-card deals-card">
      <div class="deals-img-wrap" style="${getBookBgStyle(b.id)}">
        <div class="deals-book-3d">
          <div class="book-spine-crease" style="position: absolute; top: 0; left: 0; bottom: 0; width: 10px; background: linear-gradient(90deg, rgba(0,0,0,0.2) 0%, rgba(255,255,255,0.08) 10%, rgba(0,0,0,0.05) 20%, transparent 100%); pointer-events: none; z-index: 10; border-radius: 2px 0 0 2px;"></div>
          <img src="${b.image}" alt="${b.title}" style="width: 100%; height: 100%; object-fit: cover; border-radius: 2px 6px 6px 2px;">
        </div>
      </div>
      <div class="premium-book-body">
        <span class="premium-tag" style="background:${tagColor}; color:${tagText};">${b.genre}</span>
        <div class="premium-book-title">${b.title}</div>
        <div class="premium-book-author">${b.author}</div>
        <div>
          ${oldPriceHtml}
          <span class="premium-book-price">₹${b.price}</span>
          ${saveHtml}
        </div>
        <button class="premium-add-btn" onclick=\"event.stopPropagation(); window.location.href='404.html'\">ADD TO BAG</button>
      </div>
    </div>
    `;
  }

  // ── POPULATE BOOK DETAILS ───────────────────────────────────────────────────────
  function populateBookDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const book = BOOKS_DATA.find(x => x.id === id) || BOOKS_DATA[0];
    if(!book) return;

    // Dynamic Rating Breakdown Text
    const ratingDetails = document.getElementById('ratingDetails');
  if (ratingDetails) {
    ratingDetails.textContent = `4.8 out of 5 based on ${book.id === 1 ? '12,403' : book.id === 2 ? '42,501' : '8,924'} ratings`;
  }

  // Reviews list populating
  const reviewsContainer = document.getElementById('dynamicReviews');
  if (reviewsContainer) {
    reviewsContainer.innerHTML = book.reviews.map(r => `
      <div class="review-card reveal">
        <div style="display: flex; justify-content: space-between; margin-bottom: 16px;">
          <div style="display: flex; align-items: center; gap: 16px;">
            <div style="width: 40px; height: 40px; border-radius: 50%; background: ${r.avatarColor}; display: flex; align-items: center; justify-content: center; font-weight: bold; color: white;">${r.initial}</div>
            <div>
              <div style="font-size: 15px; font-weight: 600; color: var(--cream);">${r.name}</div>
              <div style="font-size: 12px; color: var(--muted);">${r.date} • Verified Buyer</div>
            </div>
          </div>
          <div style="color: var(--gold); font-size: 14px;">${'★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)}</div>
        </div>
        <h4 style="font-size: 16px; color: var(--gold); margin-bottom: 12px;">${r.title}</h4>
        <p style="font-size: 15px; color: rgba(232,213,176,0.8); line-height: 1.7;">${r.content}</p>
      </div>
    `).join('');
  }

  // Sticky Action Panel Data
  const stickyThumb = document.getElementById('stickyThumb');
  if (stickyThumb) stickyThumb.src = book.image;

  const stickyTitle = document.getElementById('stickyTitle');
  if (stickyTitle) stickyTitle.textContent = book.title;

  const stickyAuthor = document.getElementById('stickyAuthor');
  if (stickyAuthor) stickyAuthor.textContent = book.author;

  const stickyPrice = document.getElementById('stickyPrice');
  if (stickyPrice) {
    stickyPrice.textContent = `₹${book.price}`;
  }

  const stickyBuyBtn = document.getElementById('stickyBuyBtn');
  if (stickyBuyBtn) {
    stickyBuyBtn.setAttribute('onclick', `addBook(${book.id})`);
  }

  // Dynamic Editorial Picks (Dynamic "You might also like" picks)
  const picksContainer = document.querySelector('.editorial-picks');
  if (picksContainer) {
    const otherBooks = BOOKS_DATA.filter(b => b.id !== book.id);
    const picks = otherBooks.sort(() => 0.5 - Math.random()).slice(0, 2);
    
    picksContainer.innerHTML = `
      <div style="font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--gold);margin-bottom:16px">You might also like</div>
      ` + picks.map(p => `
        <div class="pick" onclick="window.location.href='404.html'">
          <div class="pick-cover" style="background:var(--night)">
            <img src="${p.image}" style="width:100%;height:100%;object-fit:cover;border-radius:4px" alt="${p.title}">
          </div>
          <div>
            <div class="pick-title">${p.title}</div>
            <div class="pick-tag">${p.author}</div>
          </div>
          <div class="pick-price">₹${p.price}</div>
        </div>
      `).join('');
  }

  // Initialize Gallery Click Listeners if any thumbnail gallery is added
  setupThumbnailGallery(book);
}

// ── GALLERY CONTROLLER ────────────────────────────────────────────────────────
function setupThumbnailGallery(book) {
  const mainImg = document.querySelector('.bh-cover');
  const thumbs = document.querySelectorAll('.gallery-thumb');
  if (!thumbs.length || !mainImg) return;

  thumbs.forEach(t => {
    t.addEventListener('click', () => {
      thumbs.forEach(x => x.classList.remove('active'));
      t.classList.add('active');

      const imgType = t.getAttribute('data-img-type');
      if (imgType === 'front') {
        mainImg.src = book.image;
      } else if (imgType === 'back') {
        mainImg.src = `https://placehold.co/400x600/12241a/d4b36a?text=PageTurn%5CnBack%5CnCover`;
      } else if (imgType === 'quote') {
        mainImg.src = `https://placehold.co/400x600/0a1710/f2f5f3?text=%22${encodeURIComponent(book.takeaways[0])}%22`;
      }
    });
  });
}

// ── TABS CONTROLLER ───────────────────────────────────────────────────────────
function setupTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const panes = document.querySelectorAll('.tab-pane');
  if (!tabs.length || !panes.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tab');
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add('active');
    });
  });
}

// ── STICKY BAR VISIBILITY ─────────────────────────────────────────────────────
function setupStickyBuyBar() {
  const stickyBar = document.getElementById('stickyBuyBar');
  const heroActions = document.querySelector('.bh-actions');
  if (!stickyBar || !heroActions) return;

  window.addEventListener('scroll', () => {
    const triggerPos = heroActions.getBoundingClientRect().bottom + window.scrollY;
    if (window.scrollY > triggerPos) {
      stickyBar.classList.add('visible');
    } else {
      stickyBar.classList.remove('visible');
    }
  });
}

// ── INTERACTIVE CATALOG FILTER CONTROLLER ──────────────────────────────────────
let catalogCurrentPage = 1;
const catalogItemsPerPage = 6;

function initCatalogPage() {
  const sidebar = document.querySelector('.catalog-sidebar');
  if (!sidebar) return; // Only run on books.html

  // Bind change events to all filters
  document.querySelectorAll('.category-filter').forEach(cb => {
    cb.addEventListener('change', (e) => {
      if (e.target.value === 'all') {
        if (e.target.checked) {
          document.querySelectorAll('.category-filter').forEach(x => {
            if (x.value !== 'all') x.checked = false;
          });
        }
      } else {
        if (e.target.checked) {
          const allBtn = document.querySelector('.category-filter[value="all"]');
          if (allBtn) allBtn.checked = false;
        }
      }
      catalogCurrentPage = 1;
      renderCatalog();
    });
  });

  document.querySelectorAll('.price-filter').forEach(radio => {
    radio.addEventListener('change', () => {
      catalogCurrentPage = 1;
      renderCatalog();
    });
  });

  document.querySelectorAll('.rating-filter').forEach(cb => {
    cb.addEventListener('change', () => {
      catalogCurrentPage = 1;
      renderCatalog();
    });
  });

  const sortSelect = document.querySelector('.sort-dropdown');
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      renderCatalog();
    });
  }

  // Initial render
  renderCatalog();
}

function renderCatalog() {
  const grid = document.getElementById('booksGrid');
  if (!grid) return;

  // 1. Get filter values
  const activeCategories = Array.from(document.querySelectorAll('.category-filter:checked')).map(cb => cb.value);
  const selectedPriceRange = document.querySelector('.price-filter:checked')?.value || 'all';
  const activeRatings = Array.from(document.querySelectorAll('.rating-filter:checked')).map(cb => parseInt(cb.value));

  // 2. Filter books
  let filtered = [...BOOKS_DATA];

  // Category filter
  if (activeCategories.length > 0 && !activeCategories.includes('all')) {
    filtered = filtered.filter(b => {
      const bookGenre = b.genre;
      return activeCategories.some(cat => {
        if (cat === 'Fiction') return bookGenre === 'Fiction' || bookGenre === 'Classic';
        if (cat === 'Sci-Fi') return bookGenre === 'Sci-Fi' || bookGenre === 'Sci-Fi & Fantasy';
        if (cat === 'Self-Help') return bookGenre === 'Self-Help' || bookGenre === 'Self-Help & Business';
        if (cat === 'History') return bookGenre === 'History' || bookGenre === 'History & Science' || bookGenre === 'Psychology';
        return false;
      });
    });
  }

  // Price filter
  if (selectedPriceRange !== 'all') {
    filtered = filtered.filter(b => {
      if (selectedPriceRange === 'under500') return b.price < 500;
      if (selectedPriceRange === '500to1000') return b.price >= 500 && b.price <= 1000;
      if (selectedPriceRange === 'over1000') return b.price > 1000;
      return true;
    });
  }

  // Rating filter
  if (activeRatings.length > 0) {
    filtered = filtered.filter(b => {
      const starCount = b.stars.split('★').length - 1;
      return activeRatings.some(reqStars => {
        if (reqStars === 5) return starCount === 5;
        if (reqStars === 4) return starCount >= 4;
        return true;
      });
    });
  }

  // 3. Sort books
  const sortSelect = document.querySelector('.sort-dropdown');
  const sortVal = sortSelect ? sortSelect.value : '';
  if (sortVal.includes('High to Low')) {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortVal.includes('Low to High')) {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortVal.includes('Customer Rating')) {
    filtered.sort((a, b) => {
      const starsA = a.stars.split('★').length - 1;
      const starsB = b.stars.split('★').length - 1;
      return starsB - starsA;
    });
  } else if (sortVal.includes('Better Discount')) {
    filtered.sort((a, b) => {
      const discA = a.oldPrice ? ((a.oldPrice - a.price) / a.oldPrice) : 0;
      const discB = b.oldPrice ? ((b.oldPrice - b.price) / b.oldPrice) : 0;
      return discB - discA;
    });
  }

  // 4. Paginate books
  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / catalogItemsPerPage) || 1;
  if (catalogCurrentPage > totalPages) catalogCurrentPage = totalPages;

  const startIdx = (catalogCurrentPage - 1) * catalogItemsPerPage;
  const endIdx = startIdx + catalogItemsPerPage;
  const paginated = filtered.slice(startIdx, endIdx);

  // 5. Render using generateDealsCard (consistent 3D deals look)
  grid.innerHTML = paginated.length > 0 
    ? paginated.map(b => generateDealsCard(b)).join('')
    : `<div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: var(--text-muted); font-size:16px;">No books match your active filters. Try broadening your selection!</div>`;

  renderPagination(totalPages);
}

function renderPagination(totalPages) {
  const container = document.querySelector('.catalog-main div[style*="justify-content:center"]');
  if (!container) return;

  let btnsHtml = '';
  for (let i = 1; i <= totalPages; i++) {
    const isActive = i === catalogCurrentPage;
    btnsHtml += `
      <button onclick="changePage(${i})" style="width:40px; height:40px; border:1px solid ${isActive ? 'var(--primary)' : 'var(--border-light)'}; background:${isActive ? 'var(--primary)' : 'var(--bg-color)'}; color:${isActive ? 'white' : 'var(--text-main)'}; font-weight:700; cursor:pointer; border-radius:4px; transition: all 0.2s;">${i}</button>
    `;
  }
  if (catalogCurrentPage < totalPages) {
    btnsHtml += `
      <button onclick="changePage(${catalogCurrentPage + 1})" style="padding:0 24px; height:40px; border:1px solid var(--border-light); background:var(--bg-color); font-weight:700; cursor:pointer; border-radius:4px; transition: all 0.2s;">NEXT</button>
    `;
  }
  container.innerHTML = btnsHtml;
}

window.changePage = function(page) {
  catalogCurrentPage = page;
  renderCatalog();
  document.querySelector('.catalog-main').scrollIntoView({ behavior: 'smooth' });
};

// ── HOMEPAGE AND CART CONTROLLER ──────────────────────────────────────────────
window.renderBooks = function() {
  const dealsGrid = document.getElementById('dealsGrid');
  const booksGrid = document.getElementById('booksGrid');
  
  if (dealsGrid) {
    const deals = BOOKS_DATA.slice(0, 6);
    dealsGrid.innerHTML = deals.map(b => generateDealsCard(b)).join('');
  }
  
  if (booksGrid && !document.querySelector('.catalog-sidebar')) {
    const newArrivals = BOOKS_DATA.filter(b => b.badge === 'new' || b.badge === 'best').slice(0, 8);
    booksGrid.innerHTML = newArrivals.map(b => generateDealsCard(b)).join('');
  }

  const academicsGrid = document.getElementById('academicsGrid');
  if (academicsGrid) {
    const academicBooks = [
      { id: 101, title: 'Concepts of Physics', author: 'H.C. Verma', genre: 'Physics', price: 449, oldPrice: 599, stars: '★★★★★', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80', badge: 'best' },
      { id: 102, title: 'Organic Chemistry', author: 'Morrison & Boyd', genre: 'Chemistry', price: 549, oldPrice: 699, stars: '★★★★☆', image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=400&q=80', badge: 'sale' },
      { id: 103, title: 'Data Structures & Algorithms', author: 'Narasimha Karumanchi', genre: 'Computer Science', price: 399, oldPrice: 549, stars: '★★★★★', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400&q=80', badge: 'new' },
      { id: 104, title: 'Mathematics for JEE Advanced', author: 'Arihant Experts', genre: 'Mathematics', price: 649, oldPrice: 899, stars: '★★★★★', image: 'https://images.unsplash.com/photo-1635376723444-d27f9d95b3e7?w=400&q=80', badge: 'best' },
      { id: 105, title: 'Indian Economy', author: 'Ramesh Singh', genre: 'Commerce', price: 349, oldPrice: 499, stars: '★★★★☆', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80', badge: 'sale' },
      { id: 106, title: 'Microprocessor Architecture', author: 'B. Ram', genre: 'Engineering', price: 499, oldPrice: 699, stars: '★★★★☆', image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80', badge: 'new' },
      { id: 107, title: 'NCERT Biology Class 12', author: 'NCERT', genre: 'Science', price: 189, oldPrice: 249, stars: '★★★★★', image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=80', badge: 'best' },
      { id: 108, title: 'Indian Polity', author: 'M. Laxmikanth', genre: 'Humanities', price: 599, oldPrice: 799, stars: '★★★★★', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80', badge: 'sale' },
      { id: 109, title: 'History of Modern India', author: 'Bipan Chandra', genre: 'History', price: 299, oldPrice: 399, stars: '★★★★★', image: 'https://images.unsplash.com/photo-1461301214746-1e109215d6d3?w=400&q=80', badge: 'new' }
    ];
    
    // Store globally for filter
    window.academicBooksGlobal = academicBooks;

    academicsGrid.innerHTML = academicBooks.map(b => generateDealsCard(b)).join('');
  }
};

window.filterAcademicBooks = function(genre) {
  const tabs = document.querySelectorAll('.category-tabs .cat-tab');
  tabs.forEach(t => {
    if (t.innerText === genre || (genre === 'All' && t.innerText === 'All')) {
      t.classList.add('active');
    } else {
      t.classList.remove('active');
    }
  });

  const academicsGrid = document.getElementById('academicsGrid');
  if (!academicsGrid || !window.academicBooksGlobal) return;
  
  const filtered = genre === 'All' ? window.academicBooksGlobal : window.academicBooksGlobal.filter(b => b.genre.includes(genre) || (genre === 'Science' && (b.genre === 'Physics' || b.genre === 'Chemistry' || b.genre === 'Science')));
  
  if (filtered.length === 0) {
    academicsGrid.innerHTML = '<p style="color:white; text-align:center; width:100%; grid-column: 1 / -1;">No books found in this category.</p>';
  } else {
    academicsGrid.innerHTML = filtered.map(b => generateDealsCard(b)).join('');
  }
};

window.updateBadge = function() {
  const badgeEl = document.getElementById('cartBadge');
  if (!badgeEl) return;
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  badgeEl.textContent = totalQty;
};

window.openCart = function() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('overlay');
  if (drawer && overlay) {
    drawer.classList.add('open');
    overlay.classList.add('open');
    window.renderCart();
  }
};

window.closeCart = function() {
  const drawer = document.getElementById('cartDrawer');
  const overlay = document.getElementById('overlay');
  if (drawer && overlay) {
    drawer.classList.remove('open');
    overlay.classList.remove('open');
  }
};

window.addBook = function(id) {
  const book = BOOKS_DATA.find(x => x.id === id);
  if (!book) return;
  
  const existing = cart.find(x => x.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  
  window.updateBadge();
  window.showToast(`"${book.title}" added to bag! 🛍️`);
};

window.updateQty = function(id, delta) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(x => x.id !== id);
  }
  window.updateBadge();
  window.renderCart();
};

window.renderCart = function() {
  const body = document.getElementById('drawerBody');
  const totalEl = document.getElementById('drawerTotal');
  if (!body) return;
  
  if (cart.length === 0) {
    body.innerHTML = `<div style="text-align:center; padding:40px 0; color:var(--text-muted); font-size:14px;">Your bag is empty</div>`;
    if (totalEl) totalEl.textContent = '₹0';
    return;
  }
  
  let html = '';
  let total = 0;
  
  cart.forEach(item => {
    const book = BOOKS_DATA.find(x => x.id === item.id);
    if (!book) return;
    total += book.price * item.qty;
    html += `
      <div class="drawer-item">
        <img class="di-cover" src="${book.image}" alt="${book.title}" style="width:60px; height:85px; object-fit:cover; border-radius:4px;">
        <div class="di-info">
          <div class="di-brand" style="font-size: 14px; font-weight:700; color:var(--text-main); margin-bottom:4px;">${book.title}</div>
          <div class="di-title" style="font-size:12px; color:var(--text-muted); margin-bottom:8px;">${book.author}</div>
          <div class="di-price" style="font-size:14px; font-weight:700; margin-bottom:8px;">₹${book.price}</div>
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="window.updateQty(${item.id}, -1)">-</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="window.updateQty(${item.id}, 1)">+</button>
          </div>
        </div>
      </div>
    `;
  });
  
  body.innerHTML = html;
  if (totalEl) totalEl.textContent = `₹${total}`;
};

window.showToast = function(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
};

// ── INIT ───────────────────────────────────────────────────────────────────────
// ── REDESIGN CAROUSEL & UTILITIES ─────────────────────────────────────────────

const HERO_BOOKS = [
  {
    id: 1,
    title: "Discover Worlds<br><span class='gradient-text' style='background:linear-gradient(90deg, #818CF8, #C084FC); -webkit-background-clip:text; -webkit-text-fill-color:transparent;'>Beyond Imagination</span>",
    subtitle: "Matt Haig's beautiful exploration of regrets, choices, and what truly makes life worth living. Winner of the Goodreads Choice Award.",
    badge: "🌟 EDITOR's CHOICE 2026",
    bgColor: "#090d16",
    glowColor: "radial-gradient(circle, rgba(129, 140, 248, 0.22) 0%, transparent 70%)"
  },
  {
    id: 2,
    title: "Transform Your Life<br><span class='gradient-text' style='background:linear-gradient(90deg, #34D399, #60A5FA); -webkit-background-clip:text; -webkit-text-fill-color:transparent;'>One Habit at a Time</span>",
    subtitle: "James Clear's groundbreaking framework for overcoming bad behaviors and mastering tiny 1% daily changes for monumental results.",
    badge: "🔥 BESTSELLER OF THE YEAR",
    bgColor: "#05180f",
    glowColor: "radial-gradient(circle, rgba(52, 211, 153, 0.22) 0%, transparent 70%)"
  },
  {
    id: 3,
    title: "Enter the Desert Realm<br><span class='gradient-text' style='background:linear-gradient(90deg, #F59E0B, #EF4444); -webkit-background-clip:text; -webkit-text-fill-color:transparent;'>Of Arrakis</span>",
    subtitle: "Frank Herbert's legendary science fiction epic of politics, religion, ecology, and the boy who would become Muad'Dib.",
    badge: "✨ CLASSIC SCI-FI EPIC",
    bgColor: "#160b05",
    glowColor: "radial-gradient(circle, rgba(245, 158, 11, 0.18) 0%, transparent 70%)"
  }
];

let activeHeroIdx = 0;
let heroInterval = null;

function renderHeroCarousel() {
  const carousel = document.getElementById('heroCarousel');
  const dotsContainer = document.getElementById('carouselDots');
  if (!carousel || !dotsContainer) return;

  let html = '';
  let dotsHtml = '';

  HERO_BOOKS.forEach((hb, idx) => {
    const bookData = BOOKS_DATA.find(b => b.id === hb.id);
    if (!bookData) return;

    let className = 'carousel-card-3d';
    if (idx === activeHeroIdx) className += ' active';
    else if (idx === (activeHeroIdx - 1 + HERO_BOOKS.length) % HERO_BOOKS.length) className += ' left';
    else className += ' right';

    html += `
      <div class="${className}" onclick="switchHeroBook(${idx})">
        <div class="book-spine-crease"></div>
        <img src="${bookData.image}" alt="${bookData.title}">
        <div class="carousel-card-title">${bookData.title}</div>
      </div>
    `;

    dotsHtml += `
      <div class="carousel-dot ${idx === activeHeroIdx ? 'active' : ''}" onclick="switchHeroBook(${idx})"></div>
    `;
  });

  carousel.innerHTML = html;
  dotsContainer.innerHTML = dotsHtml;

  // Update hero text content smoothly
  const heroSec = document.getElementById('heroSection');
  const heroGlow = document.getElementById('heroGlow');
  const heroBadge = document.getElementById('heroBadge');
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroBtn = document.getElementById('heroPrimaryBtn');

  const activeBook = HERO_BOOKS[activeHeroIdx];

  if (heroSec) heroSec.style.backgroundColor = activeBook.bgColor;
  if (heroGlow) heroGlow.style.background = activeBook.glowColor;
  if (heroBadge) heroBadge.textContent = activeBook.badge;
  if (heroTitle) heroTitle.innerHTML = activeBook.title;
  if (heroSubtitle) heroSubtitle.textContent = activeBook.subtitle;
  if (heroBtn) heroBtn.href = `book.html?id=${activeBook.id}`;
}

window.switchHeroBook = function(idx) {
  activeHeroIdx = idx;
  renderHeroCarousel();
  // Reset the interval on click to avoid fast skips
  resetHeroTimer();
};

function resetHeroTimer() {
  if (heroInterval) clearInterval(heroInterval);
  heroInterval = setInterval(() => {
    activeHeroIdx = (activeHeroIdx + 1) % HERO_BOOKS.length;
    renderHeroCarousel();
  }, 6000);
}

function initHeroCarousel() {
  const carousel = document.getElementById('heroCarousel');
  if (!carousel) return;
  renderHeroCarousel();
  resetHeroTimer();
}

/* Coupon copying */
window.copyCouponCode = function(code) {
  navigator.clipboard.writeText(code).then(() => {
    window.showToast(`Coupon "${code}" copied to clipboard! 🎟️`);
  }).catch(err => {
    console.error('Failed to copy text: ', err);
  });
};

/* Countdown Timer */
function initCountdownTimer() {
  const hEl = document.getElementById('hoursVal');
  const mEl = document.getElementById('minutesVal');
  const sEl = document.getElementById('secondsVal');
  if (!hEl || !mEl || !sEl) return;

  let hours = 5;
  let minutes = 42;
  let seconds = 19;

  setInterval(() => {
    seconds--;
    if (seconds < 0) {
      seconds = 59;
      minutes--;
      if (minutes < 0) {
        minutes = 59;
        hours--;
        if (hours < 0) {
          hours = 23;
        }
      }
    }
    hEl.textContent = hours.toString().padStart(2, '0');
    mEl.textContent = minutes.toString().padStart(2, '0');
    sEl.textContent = seconds.toString().padStart(2, '0');
  }, 1000);
}

/* Collapsible Preview */
window.toggleExcerpt = function() {
  const el = document.getElementById('excerptCollapse');
  const btn = document.getElementById('excerptBtn');
  if (!el || !btn) return;
  if (el.classList.contains('open')) {
    el.classList.remove('open');
    btn.textContent = 'READ PREVIEW';
  } else {
    el.classList.add('open');
    btn.textContent = 'HIDE PREVIEW';
  }
};

/* Sliding Testimonials */
let currentReviewIndex = 0;
window.nextReview = function() {
  const track = document.getElementById('reviewsTrack');
  if (!track) return;
  const cards = track.querySelectorAll('.review-card');
  if (!cards.length) return;
  const cardWidth = cards[0].offsetWidth + 24; // Width + gap
  const maxIndex = cards.length - Math.round(track.offsetWidth / cardWidth);
  if (currentReviewIndex < maxIndex) {
    currentReviewIndex++;
  } else {
    currentReviewIndex = 0;
  }
  track.style.transform = `translateX(-${currentReviewIndex * cardWidth}px)`;
};

window.prevReview = function() {
  const track = document.getElementById('reviewsTrack');
  if (!track) return;
  const cards = track.querySelectorAll('.review-card');
  if (!cards.length) return;
  const cardWidth = cards[0].offsetWidth + 24; // Width + gap
  if (currentReviewIndex > 0) {
    currentReviewIndex--;
  } else {
    const maxIndex = cards.length - Math.round(track.offsetWidth / cardWidth);
    currentReviewIndex = maxIndex;
  }
  track.style.transform = `translateX(-${currentReviewIndex * cardWidth}px)`;
};

/* Newsletter Subscription */
window.subscribeNewsletter = function() {
  const emailInput = document.getElementById('newsletterEmail');
  const email = emailInput ? emailInput.value.trim() : '';
  if (!email || !email.includes('@')) {
    window.showToast("Please enter a valid email address! ✉️");
    return;
  }
  window.showToast("Thank you for subscribing! Your 10% discount coupon code has been sent. 📩");
  if (emailInput) emailInput.value = '';
};

// ── INIT ───────────────────────────────────────────────────────────────────────
function init() {
  if (window.__pageTurnInitialized) return;
  window.__pageTurnInitialized = true;

  renderBooks();
  updateBadge();
  populateBookDetails();
  setupTabs();
  setupStickyBuyBar();
  initCatalogPage();

  // New Initializers
  initHeroCarousel();
  initCountdownTimer();
  syncHeaderSession();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// ── SCROLL REVEAL (RESTORED) ────────────────────────────────────────────────────────
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if(reveals.length === 0) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  
  reveals.forEach(r => observer.observe(r));
}

// ── GLOBAL SESSION HEADER SYNC ────────────────────────────────────────────────────────


window.globalLogout = function(e) {
  if (e) e.preventDefault();
  sessionStorage.removeItem('pageTurnSession');
  window.location.reload();
};

// Mobile Menu Logic
function toggleMobileMenu() {
  const nav = document.querySelector('.main-nav');
  let overlay = document.querySelector('.nav-overlay');
  const btn = document.querySelector('.mobile-menu-btn');
  
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    overlay.onclick = toggleMobileMenu;
    document.body.appendChild(overlay);
  }
  
  if (nav.classList.contains('open')) {
    nav.classList.remove('open');
    overlay.classList.remove('open');
    document.body.classList.remove('menu-open');
    if (btn) btn.innerHTML = '☰';
    setTimeout(() => { if(!nav.classList.contains('open')) overlay.style.display = 'none'; }, 300);
  } else {
    overlay.style.display = 'block';
    setTimeout(() => {
      nav.classList.add('open');
      overlay.classList.add('open');
      document.body.classList.add('menu-open');
      if (btn) btn.innerHTML = '✕';
    }, 10);
  }
}

// Close menu when clicking any link
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.main-nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const nav = document.querySelector('.main-nav');
      if (nav && nav.classList.contains('open')) {
        toggleMobileMenu();
      }
    });
  });
});

// Failsafe mobile menu button listener
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  if (menuBtn) {
    // Remove the inline onclick and attach a proper listener to ensure it fires
    menuBtn.removeAttribute('onclick');
    menuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleMobileMenu();
    });
  }
});

// ── GLOBAL SESSION HEADER SYNC ────────────────────────────────────────────────────────
function syncHeaderSession() {
  const sessionRaw = sessionStorage.getItem('pageTurnSession');
  if (!sessionRaw) return;
  try {
    const session = JSON.parse(sessionRaw);
    if (session && session.isAuthenticated && session.user) {
      const nameFirst = session.user.name.split(' ')[0];
      
      // Update desktop header
      const actionIcons = document.querySelector('.action-icons');
      if (actionIcons) {
        actionIcons.style.gap = '16px';
        actionIcons.innerHTML = `
          <span style="font-size: 14px; font-weight: 600; color: var(--text-main);">Hi, ${nameFirst}</span>
          <a href="dashboard.html" class="btn-primary" style="padding: 8px 16px; font-size: 13px; font-weight: 700; border-radius: 8px; text-decoration: none; display: inline-block;">Dashboard</a>
          <a href="#" onclick="globalLogout(event)" style="font-size: 13px; color: var(--text-muted); text-decoration: none; transition: color 0.2s;" onmouseover="this.style.color='var(--primary)'" onmouseout="this.style.color='var(--text-muted)'">Log Out</a>
        `;
      }
      
      // Update mobile header
      const mobileActionIcons = document.querySelector('.mobile-action-icons');
      if (mobileActionIcons) {
        mobileActionIcons.style.flexDirection = 'column';
        mobileActionIcons.style.gap = '12px';
        mobileActionIcons.innerHTML = `
          <span style="font-size: 18px; font-weight: 600; color: var(--text-main); text-align: center;">Hi, ${nameFirst}</span>
          <a href="dashboard.html" class="btn-primary" style="width: 100%; text-align: center; padding: 12px; font-size: 16px; font-weight: 700; border-radius: 8px; text-decoration: none;">Dashboard</a>
          <a href="#" onclick="globalLogout(event)" class="btn-ghost" style="width: 100%; text-align: center; padding: 12px; font-size: 16px; border-radius: 8px; text-decoration: none;">Log Out</a>
        `;
      }
    }
  } catch(e) {
    console.error("Error syncing header session:", e);
  }
}
