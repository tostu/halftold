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
	}
];
