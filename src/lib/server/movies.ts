export type Movie = {
	id: string;
	title: string;
	year: number;
	/** Worst description first, most helpful last. */
	descriptions: [string, string, string];
};

export const movies: Movie[] = [
	{
		id: 'titanic',
		title: 'Titanic',
		year: 1997,
		descriptions: [
			'Teenager leaves her fiancé for a man she met three days ago. Refuses to share furniture.',
			'Rich girl meets poor boy on a ship. Boat meets ice. Door is big enough for two. Allegedly.',
			'Jack and Rose. Draw me like one of your French girls. King of the world.'
		]
	},
	{
		id: 'jaws',
		title: 'Jaws',
		year: 1975,
		descriptions: [
			'Rare, endangered sea creature is hunted down by a small-town police chief.',
			'Beach town has a fish problem. Mayor says the beaches stay open.',
			"You're gonna need a bigger boat."
		]
	},
	{
		id: 'the-lion-king',
		title: 'The Lion King',
		year: 1994,
		descriptions: [
			'Prince skips his father’s funeral to live with two slackers on an all-insect diet.',
			'Young cat runs away after a family tragedy, befriends a pig and a meerkat.',
			'Simba. Hakuna Matata. Circle of life.'
		]
	},
	{
		id: 'finding-nemo',
		title: 'Finding Nemo',
		year: 2003,
		descriptions: [
			'Single dad crosses an ocean to pick up his son from a dentist’s office.',
			'Clownfish crosses the ocean with a blue fish who has short-term memory loss.',
			'Just keep swimming. Dentist office aquarium.'
		]
	},
	{
		id: 'the-matrix',
		title: 'The Matrix',
		year: 1999,
		descriptions: [
			'Office worker accepts pills from a stranger in a long coat. Wakes up and learns kung fu.',
			'Hacker named Neo is told the world is a simulation. Choose red or blue.',
			'Morpheus. Bullet time. There is no spoon.'
		]
	},
	{
		id: 'home-alone',
		title: 'Home Alone',
		year: 1990,
		descriptions: [
			'Eight-year-old injures two men with household items. Parents face no consequences.',
			'Family forgets a kid when flying to Paris. Two thieves target his house.',
			'Kevin McCallister. Paint cans. Aftershave scream.'
		]
	},
	{
		id: 'forrest-gump',
		title: 'Forrest Gump',
		year: 1994,
		descriptions: [
			'Man tells his whole life story to strangers at a bus stop. Most of them leave.',
			'Slow-witted man accidentally takes part in every major event of American history.',
			'Life is like a box of chocolates. Run, Forrest, run.'
		]
	},
	{
		id: 'jurassic-park',
		title: 'Jurassic Park',
		year: 1993,
		descriptions: [
			'Grandpa shows the grandkids his new workplace. The IT guy picked a bad day to quit.',
			'Billionaire clones extinct animals for an island attraction. Power goes out.',
			'Life finds a way. Hold on to your butts. T. rex in the rain.'
		]
	},
	{
		id: 'star-wars',
		title: 'Star Wars',
		year: 1977,
		descriptions: [
			'Orphaned farm boy joins a militant group and blows up a government facility. Gets a medal.',
			'Rebels steal plans for a moon-sized weapon. Empire is displeased.',
			'Luke, Leia, Han. I am your father (in the sequel). May the Force be with you.'
		]
	},
	{
		id: 'shrek',
		title: 'Shrek',
		year: 2001,
		descriptions: [
			'Homeowner rescues a woman from a tower just to get some squatters off his land.',
			'Grumpy swamp dweller rescues a princess for a short lord. Donkey tags along.',
			'Ogres are like onions. Somebody once told me.'
		]
	},
	{
		id: 'toy-story',
		title: 'Toy Story',
		year: 1995,
		descriptions: [
			'New hire thinks he works for a different company. Senior employee pushes him out a window.',
			'A cowboy doll and a space ranger action figure get lost on the way to a moving truck.',
			'Woody. Buzz Lightyear. You got a friend in me.'
		]
	},
	{
		id: 'the-godfather',
		title: 'The Godfather',
		year: 1972,
		descriptions: [
			'Guests ask for favors at a wedding. Dad later dies in his tomato garden.',
			'Youngest son tries to stay out of the family business. He does not succeed.',
			'Vito Corleone. An offer you cannot refuse.'
		]
	},
	{
		id: 'harry-potter',
		title: "Harry Potter and the Sorcerer's Stone",
		year: 2001,
		descriptions: [
			'Boy is picked up from his relatives by a very large stranger. Wins a sports game by almost swallowing the ball.',
			'Orphan finds out he is a wizard, goes to a boarding school with moving staircases.',
			'Hogwarts. Hermione. Voldemort. Platform nine and three quarters.'
		]
	},
	{
		id: 'lord-of-the-rings',
		title: 'The Lord of the Rings: The Fellowship of the Ring',
		year: 2001,
		descriptions: [
			'Strangers start a very long walk to return a piece of jewelry. They do not finish.',
			'A group of nine sets out to destroy a ring in a volcano. A wizard falls off a bridge.',
			'Frodo, Gandalf, Aragorn. One does not simply walk into Mordor.'
		]
	},
	{
		id: 'back-to-the-future',
		title: 'Back to the Future',
		year: 1985,
		descriptions: [
			'Teenager spends a week trying very hard not to date his mother.',
			'A teen travels to 1955 in a time machine and accidentally interferes with his parents meeting.',
			'DeLorean. 88 miles per hour. Great Scott.'
		]
	},
	{
		id: 'frozen',
		title: 'Frozen',
		year: 2013,
		descriptions: [
			'Woman gets engaged to a man she met that afternoon. Her sister has a very bad reaction.',
			'A queen with ice powers flees her kingdom. Her sister and a snowman follow.',
			'Let it go. Do you want to build a snowman. Elsa and Anna.'
		]
	},
	{
		id: 'the-lion-witch',
		title: 'The Lion, the Witch and the Wardrobe',
		year: 2005,
		descriptions: [
			'Four evacuated kids climb into a stranger’s furniture. One of them sells out his family for candy.',
			'Four siblings find a snowy world through a closet. An animal gives its life.',
			'Narnia. Aslan. Always winter, never Christmas.'
		]
	},
	{
		id: 'psycho',
		title: 'Psycho',
		year: 1960,
		descriptions: [
			'Secretary steals from her boss and goes on a road trip. Leaves the trip early.',
			'Thief hides at a roadside motel run by a man who lives with his mother.',
			'Norman Bates. Screeching violins. Shower scene.'
		]
	},
	{
		id: 'the-silence-of-the-lambs',
		title: 'The Silence of the Lambs',
		year: 1991,
		descriptions: [
			'Trainee asks an older man for career advice. He is very interested in her childhood.',
			'FBI trainee gets help from an imprisoned psychiatrist to catch another killer.',
			'Hannibal Lecter. Clarice Starling. Fava beans and a nice Chianti.'
		]
	},
	{
		id: 'fight-club',
		title: 'Fight Club',
		year: 1999,
		descriptions: [
			'Man cannot sleep. Quits his job, moves in with a soap salesman. Neighbors complain.',
			'Office worker and a soap salesman start an underground boxing league. Plot twist.',
			'Tyler Durden. First rule: you do not talk about it.'
		]
	},
	{
		id: 'inception',
		title: 'Inception',
		year: 2010,
		descriptions: [
			'Businessmen nap on a long flight. An architecture student does a lot of unpaid overtime.',
			'Thieves enter dreams within dreams to plant an idea in a businessman.',
			'Cobb. BRAAAM. We need to go deeper.'
		]
	},
	{
		id: 'the-dark-knight',
		title: 'The Dark Knight',
		year: 2008,
		descriptions: [
			'Billionaire with a night hobby loses his ex to a man who keeps telling different stories about his scars.',
			'Gotham vigilante faces a chaotic criminal who wants to watch the city burn.',
			'Batman versus Joker. Why so serious.'
		]
	},
	{
		id: 'e-t',
		title: 'E.T. the Extra-Terrestrial',
		year: 1982,
		descriptions: [
			'Kids hide an undocumented visitor from the government. Mom never notices.',
			'Alien stranded on Earth hides in a boy’s closet among stuffed animals.',
			'E.T. phone home. Bicycles flying across the moon.'
		]
	},
	{
		id: 'ghostbusters',
		title: 'Ghostbusters',
		year: 1984,
		descriptions: [
			'Fired professors start a cleaning business. Environmental inspector is not impressed.',
			'Scientists lose their university jobs and start a ghost removal business in New York.',
			'Who you gonna call. Slimer. Stay Puft Marshmallow Man.'
		]
	},
	{
		id: 'the-wizard-of-oz',
		title: 'The Wizard of Oz',
		year: 1939,
		descriptions: [
			'Girl lands somewhere strange, kills the first person she meets, then teams up with three strangers to kill again.',
			'A tornado takes a girl and her dog to a colorful land. She follows a yellow path.',
			'Dorothy. Toto. There is no place like home.'
		]
	},
	{
		id: 'up',
		title: 'Up',
		year: 2009,
		descriptions: [
			'Widower refuses to sell his house, then leaves the country with somebody else’s child.',
			'Old widower flies to South America with a Wilderness Explorer in a floating house.',
			'Carl, Russell, and Dug the dog. Squirrel!'
		]
	},
	{
		id: 'gladiator',
		title: 'Gladiator',
		year: 2000,
		descriptions: [
			'Middle manager is passed over for promotion, loses everything, becomes a professional athlete.',
			'Roman general becomes a slave and fights in the arena to avenge his family.',
			'Are you not entertained. Maximus. Strength and honor.'
		]
	},
	{
		id: 'pulp-fiction',
		title: 'Pulp Fiction',
		year: 1994,
		descriptions: [
			'Two coworkers argue about foot massages, then have a very bad day with their car upholstery.',
			'Hitmen, a boxer, and a mob boss wife in intertwined stories. Royale with cheese.',
			'Vincent Vega and Jules. Tarantino. Dance contest at Jack Rabbit Slim’s.'
		]
	},
	{
		id: 'the-truman-show',
		title: 'The Truman Show',
		year: 1998,
		descriptions: [
			'Man wants to travel to Fiji. Everybody he knows keeps changing the subject.',
			'Insurance salesman realizes his whole life is a TV show broadcast to the world.',
			'Good morning, and in case I don’t see ya: good afternoon, good evening, and good night.'
		]
	},
	{
		id: 'coco',
		title: 'Coco',
		year: 2017,
		descriptions: [
			'Boy steals a guitar from a dead man and gets grounded by his whole family, including the dead ones.',
			'A Mexican boy ends up in the Land of the Dead on Day of the Dead.',
			'Remember me. Miguel. Marigold bridge.'
		]
	},
	{
		id: 'shawshank',
		title: 'The Shawshank Redemption',
		year: 1994,
		descriptions: [
			'Banker gets into tax consulting and spends twenty years redecorating his room. Leaves through the plumbing.',
			'Innocent man in prison does the guards’ taxes and digs a tunnel with a tiny hammer.',
			'Andy Dufresne and Red. Rita Hayworth poster. Get busy living.'
		]
	},
	{
		id: 'die-hard',
		title: 'Die Hard',
		year: 1988,
		descriptions: [
			'Man visits his wife’s office Christmas party. Forgets to bring shoes.',
			'New York cop fights a gang of thieves alone in a Los Angeles skyscraper.',
			'John McClane. Nakatomi Plaza. Yippee-ki-yay.'
		]
	},
	{
		id: 'ratatouille',
		title: 'Ratatouille',
		year: 2007,
		descriptions: [
			'Restaurant has a serious pest problem. Food critic loves it.',
			'A rat who dreams of cooking controls a clumsy kitchen boy by pulling his hair.',
			'Remy. Paris. Anyone can cook.'
		]
	},
	{
		id: 'the-sixth-sense',
		title: 'The Sixth Sense',
		year: 1999,
		descriptions: [
			'Therapist takes on a new young patient. His wife is giving him the silent treatment.',
			'A troubled boy confides in a child psychologist that he sees ghosts.',
			'I see dead people. Bruce Willis. Twist ending.'
		]
	},
	{
		id: 'groundhog-day',
		title: 'Groundhog Day',
		year: 1993,
		descriptions: [
			'Weatherman goes on a one-day work trip. It takes much longer than planned.',
			'Cynical TV weatherman relives the same day in a small town over and over.',
			'Bill Murray. Punxsutawney Phil. I Got You Babe.'
		]
	},
	{
		id: 'cast-away',
		title: 'Cast Away',
		year: 2000,
		descriptions: [
			'Delivery man is very late with a package. His new best friend is sports equipment.',
			'Courier is stranded on a deserted island after a plane crash for four years.',
			'Tom Hanks. Wilson! Making fire.'
		]
	},
	{
		id: 'the-terminator',
		title: 'The Terminator',
		year: 1984,
		descriptions: [
			'Two men travel a very long way to meet the same waitress. One of them is persistent.',
			'A cyborg is sent back in time to kill the mother of a future rebel leader.',
			'Arnold Schwarzenegger. I’ll be back. Skynet.'
		]
	},
	{
		id: 'alien',
		title: 'Alien',
		year: 1979,
		descriptions: [
			'Truckers stop to answer a call for help. One of them gets indigestion at dinner.',
			'A creature hunts the crew of a mining spaceship one by one. The cat is fine.',
			'Ripley. Chestburster. In space no one can hear you scream.'
		]
	},
	{
		id: 'raiders',
		title: 'Indiana Jones and the Raiders of the Lost Ark',
		year: 1981,
		descriptions: [
			'Professor skips a semester to pick up a box. The government puts it in storage.',
			'Archaeologist races Nazis across the world to find the Ark of the Covenant.',
			'Indy. Whip and fedora. Rolling boulder. Why did it have to be snakes.'
		]
	},
	{
		id: 'mrs-doubtfire',
		title: 'Mrs. Doubtfire',
		year: 1993,
		descriptions: [
			'Unemployed dad finds new work in childcare. His ex-wife does not recognize the applicant.',
			'Actor disguises himself as an elderly British housekeeper to see his own children.',
			'Robin Williams. Hellooo! Face in the cake.'
		]
	},
	{
		id: 'monsters-inc',
		title: 'Monsters, Inc.',
		year: 2001,
		descriptions: [
			'Energy company has a workplace safety incident involving a toddler.',
			'Two monsters who scare kids to power their city must return a little girl home.',
			'Sully, Mike and Boo. Kitty! Closet doors.'
		]
	},
	{
		id: 'wall-e',
		title: 'WALL-E',
		year: 2008,
		descriptions: [
			'Janitor works alone for 700 years, then falls for a coworker who shoots at things.',
			'Trash-compacting robot follows a sleek probe into space and finds very lazy humans.',
			'EVE. Pixar robot. Hello, Dolly.'
		]
	},
	{
		id: 'the-shining',
		title: 'The Shining',
		year: 1980,
		descriptions: [
			'Writer takes a quiet seasonal job to finish his book. Productivity is poor.',
			'Family looks after an empty mountain hotel all winter. Father slowly loses his mind.',
			'Here’s Johnny! Twins in the hallway. All work and no play.'
		]
	},
	{
		id: 'ferris-bueller',
		title: 'Ferris Bueller’s Day Off',
		year: 1986,
		descriptions: [
			'Teenager calls in sick. Ends up singing on a parade float.',
			'High schooler skips school with two friends in Chicago and ruins a Ferrari.',
			'Bueller? Bueller? Twist and Shout. Save Ferris.'
		]
	},
	{
		id: 'beauty-and-the-beast',
		title: 'Beauty and the Beast',
		year: 1991,
		descriptions: [
			'Woman swaps places with her dad in a hostage situation. Develops feelings for the kidnapper.',
			'Bookish girl falls for a cursed prince in a castle full of talking furniture.',
			'Belle. Be our guest. Enchanted rose.'
		]
	},
	{
		id: 'aladdin',
		title: 'Aladdin',
		year: 1992,
		descriptions: [
			'Street thief pretends to be rich to impress a woman. His best friend is blue.',
			'A poor young man finds a magic lamp and tries to win a princess.',
			'Genie. Jasmine. A whole new world.'
		]
	},
	{
		id: 'mulan',
		title: 'Mulan',
		year: 1998,
		descriptions: [
			'Young woman takes her dad’s place at work. Gives herself a haircut with a sword.',
			'A girl disguises herself as a man to fight in the army instead of her father.',
			'Mushu. I’ll make a man out of you. Reflection.'
		]
	},
	{
		id: 'top-gun',
		title: 'Top Gun',
		year: 1986,
		descriptions: [
			'Two coworkers compete at a training course. Volleyball is involved.',
			'Hotshot Navy pilot attends an elite flight school and loses his wingman.',
			'Maverick and Goose. I feel the need for speed.'
		]
	},
	{
		id: 'rocky',
		title: 'Rocky',
		year: 1976,
		descriptions: [
			'Debt collector prepares for a big appointment by punching meat. Loses anyway.',
			'Small-time Philadelphia boxer gets a shot at the heavyweight champion.',
			'Adrian! Running up the museum steps. Gonna Fly Now.'
		]
	},
	{
		id: 'pirates',
		title: 'Pirates of the Caribbean: The Curse of the Black Pearl',
		year: 2003,
		descriptions: [
			'Blacksmith and a drunk steal a boat together. Everybody wants one particular coin.',
			'Eccentric pirate helps a blacksmith rescue the governor’s daughter from cursed sailors.',
			'Captain Jack Sparrow. Why is the rum gone.'
		]
	},
	{
		id: 'men-in-black',
		title: 'Men in Black',
		year: 1997,
		descriptions: [
			'New government hire gives up his name and identity. The dress code is very strict.',
			'Secret agents police aliens living on Earth and erase witnesses’ memories.',
			'Will Smith and Tommy Lee Jones. The neuralyzer flash.'
		]
	},
	{
		id: 'the-incredibles',
		title: 'The Incredibles',
		year: 2004,
		descriptions: [
			'Insurance clerk has a midlife crisis, takes a secret side job and gets back in shape.',
			'A family of retired superheroes is forced back into action by a former fan.',
			'No capes! Edna Mode. Mr. Incredible.'
		]
	},
	{
		id: 'get-out',
		title: 'Get Out',
		year: 2017,
		descriptions: [
			'Young man meets his girlfriend’s parents. They like him. They like him a lot.',
			'A photographer visits his girlfriend’s family estate. Hypnosis with a teacup.',
			'Jordan Peele. The Sunken Place.'
		]
	},
	{
		id: 'parasite',
		title: 'Parasite',
		year: 2019,
		descriptions: [
			'Family of four all find jobs at the same house. Lots of hiring by referral.',
			'A poor Korean family cons its way into working for a rich household. The basement has a secret.',
			'Bong Joon-ho. Jessica, only child, Illinois, Chicago. Ram-don.'
		]
	},
	{
		id: 'the-princess-bride',
		title: 'The Princess Bride',
		year: 1987,
		descriptions: [
			'Grandpa reads a book to a sick kid. Kid complains about the kissing.',
			'A farm boy turned pirate rescues a princess with help from a giant and a swordsman.',
			'Inconceivable! As you wish. My name is Inigo Montoya.'
		]
	},
	{
		id: 'interstellar',
		title: 'Interstellar',
		year: 2014,
		descriptions: [
			'Dad misses most of his daughter’s childhood because of a work trip. Blames the bookshelf.',
			'Astronauts travel through a wormhole looking for a new home as Earth dies of dust.',
			'Matthew McConaughey. Murph. Huge waves on a water planet.'
		]
	},
	{
		id: 'the-social-network',
		title: 'The Social Network',
		year: 2010,
		descriptions: [
			'Student builds a website after a breakup. Loses friends, gains lawsuits.',
			'Harvard student founds a social media site and is sued by his best friend and twins.',
			'Mark Zuckerberg. Facebook. The Winklevoss twins.'
		]
	},
	{
		id: 'spirited-away',
		title: 'Spirited Away',
		year: 2001,
		descriptions: [
			'Girl takes a job at a bathhouse to pay off her parents’ restaurant bill.',
			'Girl is trapped in a spirit world after her parents turn into pigs.',
			'Chihiro. No-Face. Studio Ghibli.'
		]
	},
	{
		id: 'mad-max-fury-road',
		title: 'Mad Max: Fury Road',
		year: 2015,
		descriptions: [
			'Group drives two hours to a place, decides it is bad, and drives back.',
			'Drifter helps a warrior free five wives from a tyrant in a desert car chase.',
			'Furiosa. Immortan Joe. Flame-throwing guitar. Witness me.'
		]
	},
	{
		id: 'twilight',
		title: 'Twilight',
		year: 2008,
		descriptions: [
			'Teenager moves to a rainy town. Her new boyfriend is 104 and watches her sleep.',
			'A girl falls in love with a vampire at her high school.',
			'Bella and Edward. Sparkling in the sun.'
		]
	}
];
