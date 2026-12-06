const SAMPLE_WORDS = parseWords(`
White, black, red, purple, brown, blue, green, silver, gold, pink, purple, orange, yellow, wood, glass, metal, rock, stone, silk, cotton, washing machine, fridge, sofa, table, chair, curtains, window, house, chimney, door, floor, carpet, roof, lawn, driveway, sidewalk, hose, sink, toilet, shower, bedroom, mirror, faucet, oven, stove, microwave, tv, dvd, vcr, xbox, playstation, direcTV, remote control, pillow, blanket, dresser, toothpaste, brush, soap, shampoo, toothbrush, razor, medicine, pills, comb, cologne, perfume, hairspray, q-tip, glasses, contact lens, shoe, sock, boot, skirt, pants, shorts, t-shirt, dress, hat, sunglasses, ring, necklace, bracelet, watch, clock, jacket, helmet, goggles, wallet, purse, books, fireplace, lamp, picture, artwork, record player, vinyl, vase, flowers, plant, garden, candle, bar, liquor, beer, whiskey, tequila, vodka, gin, wine, toaster, garbage, fork, knife, spoon, spatula, pot, pan, coffee, milk, mustard, ketchup, mayo, water, butter, eggs, soda, coke, La croix, toast, cereal, salt, pepper, cupboard, toolbox, hammer, saw, screwdriver, nail, ruler, glue, tape, rice, beans, fish, tuna, breasts, penis, nose, mouth, eyes, ears, hair, neck, arm, hand, foot, fingers, toes, butt, underwear, bra, broom, vacuum, towel, detergent, flashlight, sleeping bag, tent, batteries, lighter, matches, mail, button, motorcycle, car, bus, boat, airplane, bike, baby, child, adult, mom, dad, diaper, fire, tornado, earthquake, hurricane, space, stars, sun, moon, planet, comet, asteroid, dinosaur, cow, pig, dog, cat, mouse, bear, chicken, turkey, horse, farm, tractor, train, ship, game, sword, gun, lightsaber, Santa, elf, Christmas, sleigh, toys, cookies, ice cream, dessert, dinner, lunch, breakfast, bacon, potato, tomato, apple, banana, lemon, carrot, peas, sugar, flour, cinnamon, California, Texas, New York, Washington, Oregon, Florida, Boston, Los Angeles, Hollywood, San Francisco, Detroit, Chicago, Canada, America, Mexico, Brazil, Ireland, London, Paris, France, Russia, China, Japan, China, Rome, Italy, Australia, New Zealand, Alaska, Hawaii, mountain, hills, waterfall, river, lake, ocean, desk, computer, iPhone, iPad, keyboard, suitcase, headphones, guitar, drums, flute, piano, cloud, sky, rain, hail, snow, snowman, sewer, clown, lion, tiger, popcorn, trapeze, circus, tree, bush, thorn, rose, eagle, bat, football, basketball, soccer, tennis, baseball, cricket, swimming pool, hot tub, slide, swing set, fountain, street, traffic light, boxing, wrestling, gloves, mustache, beard, wig, powder, make-up, lipstick, hospital, school, store, market, gas station, tank, jet, war, soldier, president, congress, senator, politician, villain, hero, princess, prince, king, queen, chess, poker, blackjack, casino, roulette, award, police officer, fireman, paramedic, medic, doctor, nurse, disease, band-aid, lotion, condom, tampon, blood, urine, tears, eyelashes, skin, lips, teeth, tongue, cowboy, dracula, Indian, robot, zombie, werewolf, vampire, Frankenstein, skeleton, pumpkin, jack-o-lantern, halloween, easter, basket, bunny, rabbit, magic, plate, bowl, superman, batman, aquaman, Wonder Woman, Spiderman, iron man, dragon, monster, snake, eel, frog, lizard, spider, mosquito, bumble bee, wasp, beetle, slug, caterpillar, butterfly, ant, mud, cramp, muscle, ink, pencil, tin man, scarecrow, oz, Darth Vader, chipmunk, Mickey Mouse, Donald Duck, Pluto, bugs bunny, snoopy, Garfield, smurf, surfboard, skateboard, snowboard, popeye, little mermaid, Aladdin, margarita, rainbow, Bambi, Snow White, cinderella, sleeping beauty, dumbo, trump, Obama, bill Clinton, Hillary Clinton, George Washington, Lincoln, JFK, Elvis, Michael Jackson, M&Ms, peanut butter, jelly, Michael Jordan, Marilyn Monroe, missile, rocket, shark, whale, octopus, fish, starfish, seahorse, giraffe, elephant, alligator, worm, unicorn, honey, pork, beef, pasta, burrito, taco, Africa, India, hulk, bible, Jesus, god, cross, jeep, cabin, scooter, Disneyland, legos, volcano, golf, club, Miami, Dallas, mummy, strawberry, cherry, shield, lifeguard, money, jewelry, pizza, mcdonalds, Taco Bell, pitbull, transformer, steam, web, marshmallow, key, tire, theater, Yahtzee, dice, merry go round, opera, comic book, lock, cage, paper, van, actor, director, island, scarf, square, circle, triangle, rectangle, madonna, Lady Gaga, teddy bear, friends, Pixar, alien, spaceship, blimp, zoo, rope, gym, library, lottery, subway, Beethoven, CD, dream, nightmare, balloon, parachute, needle, army, navy, freckle, pretzel, castle, torch, wheel, juice, steroid, joker, fairy, valentine, brain, heart, stomach, throat, hobbit, Milky Way, skull, Indiana jones, ark, bridge, haunted house, pulp, laboratory, office, cavity, dentist, parade, wolverine, Godzilla, King Kong, Sherlock Holmes, tom cruise, will smith, twilight, Elmo, Forrest Gump, terminator, toy story, rocky, Seinfeld, Bart Simpson, Ferrari, Volkswagen, speaker, credit card, fertilizer, bomb, scissors, ruler, jump rope, vacation, barbie, GI Joe, chocolate, weed, astronaut, Tokyo, San Diego, Seattle, St Patricks Day, Star Wars, Kanye West, Pinocchio, Peter Pan, Robin Hood, Tarzan, Winnie the Pooh, Mary Poppins, Harry Potter, James Bond, Yoda, pyramid, Yosemite, Scooby Doo, Smokey the Bear, Champagne, Manhattan, Martini, Bloody Mary, mimosa, sausage, toothpick, paperclip, surgery, yacht, bench, ornament, leather, telephone pole, screen, dart, donut, corn flakes, cheerios, criminal, Saturday Night Live, scuba diver, drugs, cocaine, olympics, super bowl, the oscars, big bird, Cookie Monster, a witch, tarantula, donkey, corvette, BMW, Netflix, Amazon, alphabet, google, facebook, instagram, snapchat, Coca Cola, Starbucks, Nike, Oreos, Ikea, Target, Jeans, slippers, stockings, Red Bull, MTV, HBO, Skittles, twitter, Pokemon, Justin Timberlake, beyonce, drake, dora the explorer, jetski, fingernail, thermometer, quarterback, oil, gasoline, scab, poop, statue of liberty, Rice Krispies, bikini, cake, frosting, peanut, deodorant, grave, coffin, fireworks, cartoon, clay, play dough, crayon, wax, sex, party, concert, festival, stalker, Humpty Dumpty, Game of Thrones, Stranger Things, poison, kindergarten, Pepsi, cork, bottle, graffiti, monopoly, scrabble, suit, birthday, funeral, wedding, graduation, cheez-its, cannibal, hunter, nickelodeon, jail, handcuffs, trophy, aquarium, chalk, map, jukebox, bowling pin, backpack, Kleenex, Picasso, zeus, weekend, holiday, calendar, compass, telescope, pirate, will ferrel, jimmy Fallon, jimmy Kimmel, Walmart, smuggler, Shakespeare, spy, britney spears, cupid, reindeer, Bigfoot, swamp, picnic, cap'n crunch, fruit loops, muppet, taxi, uber, airbnb, journal, crumbs, Moses, church, devil, demon, pocahontas, beauty and the beast, universal studios, recliner, licorice, kardashian, brad Pitt, tom hanks, Taylor Swift, Justin Bieber, Robert downey JR, Miley cryus, Eminem, tiger woods, Denzel Washington, Leonardo DiCaprio, Jennifer Lawrence, Jim Carrey, acid, grease, wings, quiz, mask, brick, sneeze, snail, milkshake, Kleenex, black panther, 49ers, The Lakers, microscope, lava, wheat, E.T., jack in the box, zit, lice, dandruff, cupcake, emoji, cushion, splinter, matrix, sand, sauna, asia, hoop, puddle, sheriff, ellen, cap'n crunch, gremlin, american idol, TikTok, Selfie, Tiger King, Corona Virus, Machine Gun, BuzzFeed, Hulu, Spanx, Coach, survivor, Coconut, plastic surgery, Hillary Clinton, Fishing, Salmon, Ursula, Jafar, Ape, Fart, Seaweed, Sushi, Clint Eastwood, Puppy, Vomit, Bicep, Bud Light, Grandpa, TMZ, Trader Joe's, Spaghetti, Italy, Moby Dick, Captain America, Reef, Joint, Chemistry, Treasure, Soap, Martian, polaroid, hangover, stock market, pop tarts, Mac & cheese, breakfast club, pee wee Herman, uncle buck, home alone, Eddie Murphy, Moby dick, jaws, gummy bears, ferris Bueller, Wyatt Earp, snakes on a plane, Hugh Jackman, John wick, Rambo, silence of the lambs, Shrek, Humpty Dumpty, little miss muffet, Edward scissorhands, pocahontas, ace Ventura, The Godfather, pennywise, quarter, nickel, penny, dollar, Stevie wonder, deaf, blind, Noah's ark, fish tank, shark tank, Charlie Brown, boogie man, explosion, Covid, vaccine, quarantine, garden gnome, bait, picasso, Olive Garden, red lobster, squid, goldilocks, Hansel & Gretel, frosty the snowman, chris rock, Ted Lasso, Elon Musk, NASA, silly putty, slinky, legos, wordle, coupon, checkbook, bitcoin, crypto, android, film, chapel, Nic Cage, home depot, antenna, tee pee, saddle, saloon, holster, forklift, Muhammad Ali, Al Capone, Frank SInatra, David Bowie, Steve Jobs, Steven Spielberg, Meryl Streep, Princess Diana, Lebron James, Quentin Tarantino, Jurassic Park, Mac Miller, Ted Lasso, Succession, The Last of Us, Mario Brothers, The Grove, Temple, religion, prostitute, The Bear, Jay-Z, Harry Styles, the Eiffel Tower, Great Wall of China, Thai Food, Gucci, Adidas, Calvin Klein, Levis, Prada, Timothee Chalamet, Adam Sandler, Scarlett Johansson, Emma Stone, Margot Robbie, Zendaya, Euphoria, parasite, Avatar, Jamie Lee Curtis, Magic Mike, air conditioner, tom holland, Jada Pinkett Smith, Serena Williams, Mariah Carey, Whitney Houston, Chris Rock, Dave Chappelle, Elton John, Bruno Mars, The Weeknd, Ariana Grande, Pete Davidson, Fleetwood Mac, U2, Coldplay, Malibu, ramen, spice, Tim waltz, kamala Harris, gandalf, oppenheimer, anime, Santa Monica, met gala
`);

// Seasonal associations curated from the existing database; never add outside words.
const CHRISTMAS_WORDS = new Set(parseWords(`
White, red, green, silver, gold, chimney, fireplace, candle, fire, snow, snowman,
hail, ice cream, mountain, gloves, scarf, sweater, coat, jacket, hat, boot, sock,
stockings, slippers, blanket, mittens, snowboard, Santa, elf, Christmas, sleigh,
reindeer, frosty the snowman, ornament, tree, toys, cookies, dessert, dinner,
turkey, ham, pork, potato, carrot, peas, sugar, flour, cinnamon, chocolate,
candy, licorice, marshmallow, gummy bears, cake, frosting, donut, peanut,
peanut butter, pie, apple, orange, coffee, milk, butter, eggs, wine, Champagne,
honey, gingerbread, popcorn, pretzel, sausage, bread, plate, bowl, fork, spoon,
family, mom, dad, baby, child, grandpa, party, holiday, vacation, calendar,
church, chapel, Jesus, god, cross, bible, religion, Temple, angel, star,
stars, magic, home alone, Charlie Brown, The Polar Express, Mariah Carey,
Elvis, Frank SInatra, Bing Crosby, Harry Potter, Edward scissorhands,
legos, barbie, GI Joe, teddy bear, slinky, silly putty, play dough, crayon,
monopoly, scrabble, Yahtzee, dice, puzzle, train, bells, music, choir,
wrapping paper, paper, ribbon, tape, scissors, bow, basket, gift, present,
mail, postcard, shopping, Target, Walmart, Macy's, Macy, The Grove, New York,
New Year's Eve, midnight, clock, winter, December, New Year
`).map(word => word.toLocaleLowerCase()));

function availableGameWords() {
  return state.christmasWordsOnly
    ? state.words.filter(word => CHRISTMAS_WORDS.has(word.toLocaleLowerCase()))
    : state.words;
}

const TEAM_LABELS = {
  red: "Red",
  blue: "Blue"
};

const SUPABASE_URL = "https://aagpivdjxecaejuilhaf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhZ3BpdmRqeGVjYWVqdWlsaGFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxNjU1MDUsImV4cCI6MjA5NDc0MTUwNX0.lkx1UhkuKOz367Ns6Rpuczl2aqbC1eRc6dikvK1hx2Q";
const supabaseClient = window.supabase?.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const state = {
  words: [...SAMPLE_WORDS],
  sessionAddedWords: [],
  christmasWordsOnly: false,
  christmasMode: false,
  boardSize: 5,
  assassinCount: 1,
  cards: [],
  gameStartedAt: 0,
  gameWonAt: 0,
  currentTeam: null,
  startingTeam: null,
  nextStartingTeam: null,
  pendingGuessCount: null,
  selectedGuessCount: null,
  awaitingClueCount: false,
  bonusEnabled: false,
  settingsLocked: false,
  currentClueText: "",
  revealPreviousClues: false,
  takeAShot: false,
  shotsPerTeam: 1,
  shotCardIds: { red: [], blue: [] },
  clueHistory: { red: [], blue: [] },
  turnStarted: false,
  wrongGuessThisTurn: false,
  lastRevealedCardId: null,
  revealHistory: [],
  assassinBlinking: false,
  assassinRevealVisible: false,
  selectedAssassinCardId: null,
  clueLimit: 0,
  guessesThisTurn: 0,
  correctGuessesThisTurn: 0,
  missedClues: { red: 0, blue: 0 },
  gameOver: false,
  gameOverReason: null,
  winnerTeam: null,
  assassinLoserTeam: null,
  gameWinRecorded: false,
  sessionWarningVisible: false,
  newGameWarningVisible: false,
  sessionWins: {
    red: 0,
    blue: 0
  },
  clueTurns: {
    red: 0,
    blue: 0
  },
  statusText: "Good luck word nerds",
  spymasterMode: false,
  swapMode: false,
  wordsSwapped: false
};

const DEFAULT_STATE = JSON.parse(JSON.stringify(state));
let gameRoomId = "";
let saveTimer = null;
let isApplyingRemoteState = false;
let roomChannel = null;
let lastKnownRemoteUpdatedAt = "";
let assassinAnimationVersion = 0;
let gameFullscreen = false;
const lastRenderedRemaining = { red: null, blue: null };
const scoreChangeAnimations = { red: null, blue: null };
let pendingBlackWordId = "";
let countWarningCardId = "";
let addingSessionWords = false;

const els = {
  board: document.querySelector("#board"),
  snowfall: document.querySelector("#snowfall"),
  appTitle: document.querySelector("#appTitle"),
  christmasBanner: document.querySelector("#christmasBanner"),
  gameStatus: document.querySelector("#gameStatus"),
  gameLayout: document.querySelector(".game-layout"),
  scoreStrip: document.querySelector(".score-strip"),
  panel: document.querySelector(".panel"),
  boardWrap: document.querySelector(".board-wrap"),
  setupCard: document.querySelector(".setup-card"),
  clueCard: document.querySelector(".clue-card"),
  wordsCard: document.querySelector(".words-card"),
  redScoreCard: document.querySelector("#redScoreCard"),
  redResult: document.querySelector("#redResult"),
  blueScoreCard: document.querySelector("#blueScoreCard"),
  blueResult: document.querySelector("#blueResult"),
  redScoreLabel: document.querySelector("#redScoreLabel"),
  blueScoreLabel: document.querySelector("#blueScoreLabel"),
  redGuessBadge: document.querySelector("#redGuessBadge"),
  blueGuessBadge: document.querySelector("#blueGuessBadge"),
  submittedClue: document.querySelector("#submittedClue"),
  endTurnBtn: document.querySelector("#endTurnBtn"),
  assassinReveal: document.querySelector("#assassinReveal"),
  assassinRevealWord: document.querySelector("#assassinRevealWord"),
  assassinRevealWinner: document.querySelector("#assassinRevealWinner"),
  redClue: document.querySelector("#redClue"),
  redClueHistory: document.querySelector("#redClueHistory"),
  blueClueHistory: document.querySelector("#blueClueHistory"),
  revealPreviousClues: document.querySelector("#revealPreviousClues"),
  soundEffectsToggle: document.querySelector("#soundEffectsToggle"),
  takeAShot: document.querySelector("#takeAShot"),
  shotsPerTeam: document.querySelector("#shotsPerTeam"),
  blueClue: document.querySelector("#blueClue"),
  redMissedClues: document.querySelector("#redMissedClues"),
  blueMissedClues: document.querySelector("#blueMissedClues"),
  redOverallWins: document.querySelector("#redOverallWins"),
  blueOverallWins: document.querySelector("#blueOverallWins"),
  gameOverBanner: document.querySelector("#gameOverBanner"),
  gameOverTitle: document.querySelector("#gameOverTitle"),
  gameOverDetail: document.querySelector("#gameOverDetail"),
  redRemaining: document.querySelector("#redRemaining"),
  blueRemaining: document.querySelector("#blueRemaining"),
  wordUpload: document.querySelector("#wordUpload"),
  addWordsBtn: document.querySelector("#addWordsBtn"),
  addWordsForm: document.querySelector("#addWordsForm"),
  addWordsInput: document.querySelector("#addWordsInput"),
  addWordsStatus: document.querySelector("#addWordsStatus"),
  cancelAddWordsBtn: document.querySelector("#cancelAddWordsBtn"),
  boardSizeSelect: document.querySelector("#boardSizeSelect"),
  assassinCountLabel: document.querySelector("#assassinCountLabel"),
  assassinCountSelect: document.querySelector("#assassinCountSelect"),
  christmasModeBtn: document.querySelector("#christmasModeBtn"),
  newGameBtn: document.querySelector("#newGameBtn"),
  newSessionBtn: document.querySelector("#newSessionBtn"),
  sessionWarning: document.querySelector("#sessionWarning"),
  confirmNewSessionBtn: document.querySelector("#confirmNewSessionBtn"),
  cancelNewSessionBtn: document.querySelector("#cancelNewSessionBtn"),
  newGameWarning: document.querySelector("#newGameWarning"),
  confirmNewGameBtn: document.querySelector("#confirmNewGameBtn"),
  cancelNewGameBtn: document.querySelector("#cancelNewGameBtn"),
  boardModeBtn: document.querySelector("#boardModeBtn"),
  fullscreenBtn: document.querySelector("#fullscreenBtn"),
  exitFullscreenBtn: document.querySelector("#exitFullscreenBtn"),
  swapWordsBtn: document.querySelector("#swapWordsBtn"),
  clueTextForm: document.querySelector("#clueTextForm"),
  clueTextInput: document.querySelector("#clueTextInput"),
  clueTextSubmit: document.querySelector("#clueTextForm button[type='submit']"),
  guessButtons: document.querySelector("#guessButtons"),
  newWordsBtn: document.querySelector("#newWordsBtn"),
  christmasWordsBtn: document.querySelector("#christmasWordsBtn"),
  gameRoomLabel: document.querySelector("#gameRoomLabel"),
  gameRoomInput: document.querySelector("#gameRoomInput"),
  joinRoomForm: document.querySelector("#joinRoomForm"),
  copyRoomLinkBtn: document.querySelector("#copyRoomLinkBtn"),
  newRoomBtn: document.querySelector("#newRoomBtn"),
  boxOfficeReturnLink: document.querySelector("#boxOfficeReturnLink")
};

function generateGameRoomId() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
}

function cleanGameRoomId(value) {
  return String(value || "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 12);
}

function gameRoomStorageKey(roomId = gameRoomId) {
  return "pendy-codenames:" + roomId;
}

function gameRoomSupabaseId(roomId = gameRoomId) {
  return "codenames-" + roomId.toLowerCase();
}

function gameRoomLink(roomId = gameRoomId) {
  const url = new URL(window.location.href);
  url.searchParams.set("game", roomId);
  return url.toString();
}

function setGameRoomUrl(roomId) {
  const url = new URL(window.location.href);
  url.searchParams.set("game", roomId);
  window.history.replaceState(null, "", url);
}

function getInitialGameRoomId() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = cleanGameRoomId(params.get("game"));
  if (fromUrl) return fromUrl;

  const created = generateGameRoomId();
  setGameRoomUrl(created);
  return created;
}

function resetStateToDefaults() {
  closeAddWords();
  pendingBlackWordId = "";
  countWarningCardId = "";
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, JSON.parse(JSON.stringify(DEFAULT_STATE)));
  els.clueTextInput.value = "";
  els.clueTextInput.classList.remove("is-submitted");
  document.body.classList.toggle("christmas-mode", state.christmasMode);
}

function serializableGameState() {
  const sharedState = JSON.parse(JSON.stringify(state));
  delete sharedState.spymasterMode;
  delete sharedState.swapMode;
  delete sharedState.sessionWarningVisible;
  delete sharedState.newGameWarningVisible;
  return sharedState;
}

function applyGameState(savedState) {
  if (!savedState || typeof savedState !== "object") return;

  const localViewState = {
    spymasterMode: state.spymasterMode,
    swapMode: state.swapMode,
    sessionWarningVisible: state.sessionWarningVisible,
    newGameWarningVisible: state.newGameWarningVisible
  };
  resetStateToDefaults();
  Object.assign(state, { ...JSON.parse(JSON.stringify(DEFAULT_STATE)), ...savedState });
  Object.assign(state, localViewState);
  if (!Array.isArray(state.words) || !state.words.length) state.words = [...SAMPLE_WORDS];
  if (!Array.isArray(state.sessionAddedWords)) state.sessionAddedWords = [];
  state.shotsPerTeam = Math.max(1, Math.min(4, Math.floor(Number(savedState.shotsPerTeam) || 1)));
  state.shotCardIds = Object.fromEntries(["red", "blue"].map(team => {
    const ids = savedState.shotCardIds?.[team];
    return [team, [...new Set(Array.isArray(ids) ? ids : ids ? [ids] : [])].slice(0, state.shotsPerTeam)];
  }));
  if (!state.sessionWins) state.sessionWins = { red: 0, blue: 0 };
  if (!state.clueTurns) state.clueTurns = { red: 0, blue: 0 };
  state.missedClues = { red: 0, blue: 0, ...savedState.missedClues };
  state.clueHistory = {
    red: Array.isArray(savedState.clueHistory?.red) ? savedState.clueHistory.red : [],
    blue: Array.isArray(savedState.clueHistory?.blue) ? savedState.clueHistory.blue : []
  };
  if (savedState.correctGuessesThisTurn === undefined) {
    const recentSelections = (state.revealHistory || []).slice(-state.guessesThisTurn);
    state.correctGuessesThisTurn = state.guessesThisTurn > 0 ? recentSelections.filter(({ cardId }) =>
      state.cards.some(card => card.id === cardId && card.revealed && card.role === state.currentTeam && card.revealedBy === state.currentTeam)
    ).length : 0;
  }
  if (state.pendingGuessCount !== null) {
    state.selectedGuessCount = state.pendingGuessCount;
    state.pendingGuessCount = null;
  }
  state.turnStarted = Boolean(state.turnStarted || state.clueLimit > 0 || state.guessesThisTurn > 0);
  els.clueTextInput.value = state.currentClueText || "";
  els.clueTextInput.classList.toggle("is-submitted", Boolean(state.currentClueText));
}

function loadLocalGameState() {
  try {
    const saved = JSON.parse(localStorage.getItem(gameRoomStorageKey()));
    if (saved) applyGameState(saved);
  } catch (error) {
    console.warn("Could not load local Codenames game", error);
  }
}

function saveLocalGameState() {
  try {
    localStorage.setItem(gameRoomStorageKey(), JSON.stringify(serializableGameState()));
  } catch (error) {
    console.warn("Could not save local Codenames game", error);
  }
}

async function saveRemoteGameState() {
  if (!supabaseClient || !gameRoomId) return;

  try {
    const updatedAt = new Date().toISOString();
    lastKnownRemoteUpdatedAt = updatedAt;
    const { error } = await supabaseClient.from("contest_state").upsert({
      id: gameRoomSupabaseId(),
      state: serializableGameState(),
      updated_at: updatedAt,
    });
    if (error) throw error;
  } catch (error) {
    console.warn("Could not sync Codenames game", error);
  }
}

function scheduleGameSave() {
  if (isApplyingRemoteState || !gameRoomId) return;

  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => {
    saveLocalGameState();
    saveRemoteGameState();
  }, 250);
}

function saveGameStateNow() {
  if (isApplyingRemoteState || !gameRoomId) return;

  window.clearTimeout(saveTimer);
  saveLocalGameState();
  saveRemoteGameState();
}

async function loadRemoteGameState() {
  if (!supabaseClient || !gameRoomId) return false;

  try {
    const { data, error } = await supabaseClient
      .from("contest_state")
      .select("state, updated_at")
      .eq("id", gameRoomSupabaseId())
      .maybeSingle();
    if (error || !data?.state) return false;
    if (data.updated_at) lastKnownRemoteUpdatedAt = data.updated_at;

    isApplyingRemoteState = true;
    applyGameState(data.state);
    saveLocalGameState();
    render();
    isApplyingRemoteState = false;
    return true;
  } catch (error) {
    isApplyingRemoteState = false;
    console.warn("Could not load remote Codenames game", error);
    return false;
  }
}

function subscribeToGameRoom() {
  if (!supabaseClient || !gameRoomId) return;

  if (roomChannel) {
    supabaseClient.removeChannel(roomChannel);
    roomChannel = null;
  }

  roomChannel = supabaseClient
    .channel("codenames-room-" + gameRoomId)
    .on(
      "postgres_changes",
      { event: "*", schema: "public", table: "contest_state", filter: "id=eq." + gameRoomSupabaseId() },
      (payload) => {
        if (!payload.new?.state) return;
        const incomingUpdatedAt = payload.new.updated_at || "";
        if (incomingUpdatedAt && lastKnownRemoteUpdatedAt && incomingUpdatedAt <= lastKnownRemoteUpdatedAt) return;
        if (incomingUpdatedAt) lastKnownRemoteUpdatedAt = incomingUpdatedAt;
        isApplyingRemoteState = true;
        applyGameState(payload.new.state);
        saveLocalGameState();
        render();
        isApplyingRemoteState = false;
      }
    )
    .subscribe();
}

function renderGameRoom() {
  if (els.gameRoomLabel) els.gameRoomLabel.textContent = gameRoomId || "------";
  if (els.gameRoomInput && document.activeElement !== els.gameRoomInput) els.gameRoomInput.value = gameRoomId || "";
}

async function switchGameRoom(roomId) {
  const nextRoomId = cleanGameRoomId(roomId) || generateGameRoomId();
  window.clearTimeout(saveTimer);
  if (roomChannel && supabaseClient) {
    supabaseClient.removeChannel(roomChannel);
    roomChannel = null;
  }

  gameRoomId = nextRoomId;
  setGameRoomUrl(gameRoomId);

  isApplyingRemoteState = true;
  resetStateToDefaults();
  loadLocalGameState();
  render();
  isApplyingRemoteState = false;

  await loadRemoteGameState();
  subscribeToGameRoom();
  scheduleGameSave();
}

async function copyGameRoomLink() {
  const link = gameRoomLink();
  try {
    await navigator.clipboard.writeText(link);
    setStatus("Copied game link for " + gameRoomId + ".");
  } catch {
    setStatus("Game link: " + link);
  }
  render();
}

function parseWords(text, fileName = "") {
  let rawWords = [];
  const trimmed = text.trim();

  if (fileName.endsWith(".json")) {
    const parsed = JSON.parse(trimmed);
    rawWords = Array.isArray(parsed) ? parsed : Object.values(parsed).flat();
  } else {
    rawWords = trimmed.split(/[\n,;\t]+/);
  }

  const seen = new Set();
  return rawWords
    .map((word) => String(word).trim())
    .filter(Boolean)
    .filter((word) => {
      const key = word.toLocaleLowerCase();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getRoleCounts(boardSize, startingTeam, assassinCount) {
  const totalCards = boardSize * boardSize;
  const baseNonAssassinCards = totalCards - 1;
  const estimatedTeamWords = Math.round(baseNonAssassinCards * (17 / 24));
  const teamWords = estimatedTeamWords % 2 === 0 ? estimatedTeamWords - 1 : estimatedTeamWords;
  const startingWords = Math.ceil(teamWords / 2);
  const otherWords = Math.floor(teamWords / 2);
  const neutralWords = totalCards - assassinCount - teamWords;

  return {
    [startingTeam]: startingWords,
    [startingTeam === "red" ? "blue" : "red"]: otherWords,
    neutral: neutralWords,
    assassin: assassinCount
  };
}

function buildRoles(startingTeam, boardSize, assassinCount) {
  const counts = getRoleCounts(boardSize, startingTeam, assassinCount);
  const otherTeam = startingTeam === "red" ? "blue" : "red";
  return shuffle([
    ...Array(counts[startingTeam]).fill(startingTeam),
    ...Array(counts[otherTeam]).fill(otherTeam),
    ...Array(counts.neutral).fill("neutral"),
    ...Array(counts.assassin).fill("assassin")
  ]);
}

function isChristmasMode() {
  return Boolean(state.christmasMode);
}

function teamLabel(team) {
  if (team === "blue" && isChristmasMode()) return "Green";
  return TEAM_LABELS[team];
}

function localizeText(text) {
  if (text === "Good luck word nerds") {
    return isChristmasMode() ? "Good luck word elves" : text;
  }
  if (isChristmasMode() && text.includes("selected the black word and ruined the fun for everyone!")) {
    return text
      .replace(/\bBlue\b/g, "Green")
      .replace(/\bblue\b/g, "green")
      .replace("selected the black word and ruined the fun for everyone!", "selected the naughty word and ruined Christmas!");
  }
  if (!isChristmasMode()) return text;
  return text
    .replace(/\bBlue\b/g, "Green")
    .replace(/\bblue\b/g, "green")
    .replace(/\bBlack words\b/g, "Naughty words")
    .replace(/\bblack words\b/g, "naughty words")
    .replace(/\bBlack word\b/g, "Naughty word")
    .replace(/\bblack word\b/g, "naughty word");
}

function assignShotCards(reset = false) {
  if (reset) state.shotCardIds = { red: [], blue: [] };
  if (!state.takeAShot) return;
  for (const team of ["red", "blue"]) {
    const teamCards = state.cards.filter(card => card.role === team);
    const previous = state.shotCardIds[team];
    const ids = [...new Set(Array.isArray(previous) ? previous : previous ? [previous] : [])]
      .filter(id => teamCards.some(card => card.id === id)).slice(0, state.shotsPerTeam);
    while (ids.length < Math.min(state.shotsPerTeam, teamCards.length)) {
      const available = teamCards.filter(card => !ids.includes(card.id));
      const unrevealed = available.filter(card => !card.revealed);
      const candidates = unrevealed.length ? unrevealed : available;
      ids.push(candidates[Math.floor(Math.random() * candidates.length)].id);
    }
    state.shotCardIds[team] = ids;
  }
}

function newGame({ preserveWordPool = false } = {}) {
  closeAddWords();
  if (!preserveWordPool) state.christmasWordsOnly = false;
  pendingBlackWordId = "";
  countWarningCardId = "";
  const totalCards = state.boardSize * state.boardSize;
  const wordPool = availableGameWords();
  if (wordPool.length < totalCards) {
    setStatus(`Need at least ${totalCards} unique words for a ${state.boardSize}x${state.boardSize} grid. This word pool has ${wordPool.length}.`);
    return;
  }

  state.gameStartedAt = Date.now();
  state.gameWonAt = 0;
  state.startingTeam = state.nextStartingTeam || (Math.random() > 0.5 ? "red" : "blue");
  state.nextStartingTeam = state.startingTeam === "red" ? "blue" : "red";
  state.currentTeam = state.startingTeam;
  state.pendingGuessCount = null;
  state.selectedGuessCount = null;
  state.awaitingClueCount = true;
  state.bonusEnabled = false;
  state.currentClueText = "";
  state.turnStarted = false;
  state.wrongGuessThisTurn = false;
  els.clueTextInput.value = "";
  els.clueTextInput.classList.remove("is-submitted");
  state.lastRevealedCardId = null;
  state.revealHistory = [];
  state.assassinBlinking = false;
  state.assassinRevealVisible = false;
  state.selectedAssassinCardId = null;
  state.settingsLocked = false;
  state.clueLimit = 0;
  state.guessesThisTurn = 0;
  state.correctGuessesThisTurn = 0;
  state.gameOver = false;
  state.gameOverReason = null;
  state.winnerTeam = null;
  state.assassinLoserTeam = null;
  state.gameWinRecorded = false;
  state.sessionWarningVisible = false;
  state.newGameWarningVisible = false;
  state.missedClues = { red: 0, blue: 0 };
  state.clueHistory = { red: [], blue: [] };
  state.clueTurns.red = 0;
  state.clueTurns.blue = 0;
  state.spymasterMode = true;
  state.swapMode = false;
  state.wordsSwapped = false;

  const selectedWords = shuffle(wordPool).slice(0, totalCards);
  const roles = buildRoles(state.startingTeam, state.boardSize, state.assassinCount);
  state.cards = selectedWords.map((word, index) => ({
    id: crypto.randomUUID(),
    word,
    role: roles[index],
    revealed: false,
    revealedBy: null
  }));

  assignShotCards(true);

  setStatus(`${TEAM_LABELS[state.startingTeam]} starts and has ${getRoleCounts(state.boardSize, state.startingTeam, state.assassinCount)[state.startingTeam]} words.`);
  render();
}

function newWords() {
  const wasSpymasterMode = state.spymasterMode;
  newGame({ preserveWordPool: true });
  state.spymasterMode = wasSpymasterMode;
  render();
}

function newGamePreservingMode() {
  const wasSpymasterMode = state.spymasterMode;
  newGame();
  state.spymasterMode = wasSpymasterMode;
  render();
}

function setStatus(message) {
  state.statusText = message;
  els.gameStatus.textContent = localizeText(message);
}

function remaining(team) {
  return state.cards.filter((card) => card.role === team && !card.revealed).length;
}

function submitClueText(event) {
  event.preventDefault();
  if (state.gameOver || !state.cards.length || state.pendingGuessCount !== null || (state.turnStarted && state.clueLimit > 0)) return;

  state.revealHistory = [];
  const clue = els.clueTextInput.value.trim();
  state.currentClueText = clue;
  els.clueTextInput.value = clue;
  els.clueTextInput.classList.toggle("is-submitted", Boolean(clue));

  if (state.selectedGuessCount !== null) {
    setGuessCount(state.selectedGuessCount);
    return;
  }

  startUnnumberedTurn();
  setStatus(`${teamLabel(state.currentTeam)} may guess. Use End turn when finished.`);
  render();
}

function startUnnumberedTurn() {
  if (state.turnStarted) return;
  state.turnStarted = true;
  state.wrongGuessThisTurn = false;
  state.settingsLocked = true;
  state.swapMode = false;
  state.guessesThisTurn = 0;
  state.correctGuessesThisTurn = 0;
  state.clueTurns[state.currentTeam] += 1;
}

function selectGuessCount(count) {
  if (state.gameOver || !state.cards.length || state.pendingGuessCount !== null || (state.turnStarted && state.clueLimit > 0)) return;

  if (!Number.isInteger(count) || count < 1 || count > 9) {
    setStatus("Select a number from 1 to 9.");
    return;
  }

  state.revealHistory = [];
  state.selectedGuessCount = state.selectedGuessCount === count ? null : count;
  setStatus(state.selectedGuessCount === null
    ? "Number skipped. Submit a clue or switch to guessing mode."
    : "Submit clue for " + count + " guess" + (count === 1 ? "" : "es") + ".");
  render();
}

function setGuessCount(count) {
  if (!Number.isInteger(count) || count < 1 || count > 9) return;
  state.awaitingClueCount = false;

  const wasStarted = state.turnStarted;
  countWarningCardId = "";
  const totalGuesses = count;
  state.settingsLocked = true;
  state.swapMode = false;
  state.clueLimit = totalGuesses;
  state.turnStarted = true;
  state.wrongGuessThisTurn = false;
  state.selectedGuessCount = totalGuesses <= 9 ? totalGuesses : null;
  state.bonusEnabled = false;
  if (!wasStarted) {
    state.guessesThisTurn = 0;
    state.correctGuessesThisTurn = 0;
  }
  state.pendingGuessCount = null;
  if (!wasStarted) state.clueTurns[state.currentTeam] += 1;
  setStatus(`${TEAM_LABELS[state.currentTeam]} should guess ${totalGuesses}.`);
  render();
}

function switchTurn(message) {
  if (state.gameOver || !state.currentTeam) return;
  if (state.turnStarted && state.currentClueText.trim()) {
    state.clueHistory[state.currentTeam].push({
      clue: state.currentClueText.trim(), number: state.clueLimit > 0 ? state.clueLimit : null
    });
  }
  if (state.turnStarted && state.clueLimit > 0) {
    state.missedClues[state.currentTeam] += Math.max(0, state.clueLimit - state.correctGuessesThisTurn);
  }
  state.currentTeam = state.currentTeam === "red" ? "blue" : "red";
  state.pendingGuessCount = null;
  state.selectedGuessCount = null;
  state.awaitingClueCount = true;
  state.bonusEnabled = false;
  state.currentClueText = "";
  state.turnStarted = false;
  state.wrongGuessThisTurn = false;
  els.clueTextInput.value = "";
  els.clueTextInput.classList.remove("is-submitted");
  state.clueLimit = 0;
  state.guessesThisTurn = 0;
  state.correctGuessesThisTurn = 0;
  setStatus(message || `${TEAM_LABELS[state.currentTeam]} team's turn.`);
  render();
}

function toggleSwapMode() {
  if (!state.cards.length || state.settingsLocked || state.gameOver) return;

  state.swapMode = !state.swapMode;
  setStatus(state.swapMode ? "Select board words to swap." : "Swap words off.");
  render();
}

function swapCardWord(cardId) {
  if (!state.swapMode || state.settingsLocked || state.gameOver) return;

  const card = state.cards.find((candidate) => candidate.id === cardId);
  if (!card) return;

  const currentWords = new Set(state.cards.map((candidate) => candidate.word.toLocaleLowerCase()));
  const replacements = availableGameWords().filter((word) => !currentWords.has(word.toLocaleLowerCase()));
  if (!replacements.length) {
    setStatus("No unused words left in the database.");
    state.swapMode = false;
    render();
    return;
  }

  card.word = shuffle(replacements)[0];
  state.wordsSwapped = true;
  setStatus(`Swapped in "${card.word}".`);
  render();
}

const selectionUndoKeys = [
  "currentTeam", "pendingGuessCount", "selectedGuessCount", "awaitingClueCount", "bonusEnabled",
  "settingsLocked", "currentClueText", "turnStarted", "wrongGuessThisTurn", "lastRevealedCardId",
  "assassinBlinking", "assassinRevealVisible", "selectedAssassinCardId",
  "clueLimit", "guessesThisTurn", "correctGuessesThisTurn", "missedClues", "gameOver", "gameOverReason", "winnerTeam",
  "assassinLoserTeam", "gameWinRecorded", "gameWonAt", "sessionWins", "clueTurns", "statusText"
];

function unselectCard(card) {
  const history = state.revealHistory || [];
  const previous = history[history.length - 1];
  const selectingTeam = card.revealedBy;
  const wasLatest = state.lastRevealedCardId === card.id;
  if (state.selectedAssassinCardId === card.id) assassinAnimationVersion += 1;
  card.revealed = false;
  card.revealedBy = null;

  if (previous?.cardId === card.id && wasLatest) {
    Object.assign(state, JSON.parse(JSON.stringify(previous.before)));
    state.revealHistory = history.slice(0, -1);
  } else {
    // An older selection can still be corrected without undoing later words.
    // Discard snapshots that no longer describe the corrected board.
    const original = history.find((entry) => entry.cardId === card.id)?.before;
    const sameTurn = original
      && original.currentTeam === state.currentTeam
      && Number(original.clueTurns?.[state.currentTeam] || 0) + (original.turnStarted ? 0 : 1) === state.clueTurns[state.currentTeam];
    if ((sameTurn || (wasLatest && selectingTeam === state.currentTeam)) && state.guessesThisTurn > 0) {
      state.guessesThisTurn -= 1;
      if (card.role === selectingTeam) state.correctGuessesThisTurn = Math.max(0, state.correctGuessesThisTurn - 1);
    }
    const undoingWin = state.gameOver && (
      (state.gameOverReason === "assassin" && state.selectedAssassinCardId === card.id)
      || (state.gameOverReason === "all-words" && remaining(state.winnerTeam) > 0)
    );
    if (undoingWin) {
      if (state.gameWinRecorded && state.winnerTeam) {
        state.sessionWins[state.winnerTeam] = Math.max(0, state.sessionWins[state.winnerTeam] - 1);
      }
      state.gameOver = false;
      state.gameOverReason = null;
      state.winnerTeam = null;
      state.assassinLoserTeam = null;
      state.gameWinRecorded = false;
      state.gameWonAt = 0;
      state.selectedAssassinCardId = null;
      state.assassinRevealVisible = false;
      state.assassinBlinking = false;
    }
    if (sameTurn) {
      state.wrongGuessThisTurn = history.some(entry => {
        const selected = state.cards.find(candidate => candidate.id === entry.cardId);
        const turnNumber = Number(entry.before.clueTurns?.[state.currentTeam] || 0) + (entry.before.turnStarted ? 0 : 1);
        return entry.before.currentTeam === state.currentTeam && turnNumber === state.clueTurns[state.currentTeam]
          && selected?.revealed && selected.role !== state.currentTeam && selected.role !== "assassin";
      });
    }
    // Support selections made by older versions, before undo snapshots existed.
    if (wasLatest && selectingTeam && (undoingWin || card.role !== selectingTeam)) {
      state.currentTeam = selectingTeam;
      state.pendingGuessCount = null;
      state.selectedGuessCount = null;
      state.bonusEnabled = false;
      state.clueLimit = 0;
      state.guessesThisTurn = 0;
      state.correctGuessesThisTurn = 0;
      state.currentClueText = "";
      state.turnStarted = true;
  state.wrongGuessThisTurn = false;
    }
    state.revealHistory = [];
    if (wasLatest) state.lastRevealedCardId = null;
  }
  els.clueTextInput.value = state.currentClueText || "";
  setStatus(`Unselected "${card.word}". ${teamLabel(state.currentTeam)} is up.`);
  render();
}

function cancelBlackWordConfirmation() {
  const cardId = pendingBlackWordId;
  pendingBlackWordId = "";
  renderBoard();
  const cardButton = Array.from(els.board.querySelectorAll("[data-card-id]"))
    .find((element) => element.dataset.cardId === cardId);
  cardButton?.focus({ preventScroll: true });
}

function revealCard(cardId) {
  const card = state.cards.find((candidate) => candidate.id === cardId);
  if (!card) return;
  if (pendingBlackWordId && pendingBlackWordId !== cardId) pendingBlackWordId = "";
  if (card.revealed) {
    unselectCard(card);
    return;
  }
  if (state.swapMode) {
    swapCardWord(cardId);
    return;
  }

  if (state.gameOver || state.pendingGuessCount !== null) return;
  if (state.spymasterMode && state.clueLimit <= 0) {
    countWarningCardId = countWarningCardId === cardId ? "" : cardId;
    renderBoard();
    return;
  }
  countWarningCardId = "";
  if (state.spymasterMode && card.role === "assassin") {
    if (pendingBlackWordId !== cardId) {
      pendingBlackWordId = cardId;
      renderBoard();
      els.board.querySelector(".black-word-cancel")?.focus({ preventScroll: true });
      return;
    }
  }
  pendingBlackWordId = "";

  const before = JSON.parse(JSON.stringify(Object.fromEntries(selectionUndoKeys.map((key) => [key, state[key]]))));
  state.revealHistory = [...(state.revealHistory || []), { cardId, before }];
  if (!state.turnStarted) startUnnumberedTurn();
  card.revealed = true;
  card.revealedBy = state.currentTeam;
  state.lastRevealedCardId = card.id;
  state.guessesThisTurn += 1;
  if (card.role === state.currentTeam) state.correctGuessesThisTurn += 1;
  else state.wrongGuessThisTurn = true;

  if (card.role === "assassin") {
    assassinAnimationVersion += 1;
    const winner = state.currentTeam === "red" ? "blue" : "red";
    state.assassinLoserTeam = state.currentTeam;
    state.winnerTeam = winner;
    state.selectedAssassinCardId = card.id;
    state.assassinRevealVisible = true;
    state.assassinBlinking = false;
    state.gameOverReason = "assassin";
    state.gameOver = true;
    recordSessionWin(winner);
    setStatus(`${TEAM_LABELS[state.assassinLoserTeam]} selected the black word and ruined the fun for everyone! ${TEAM_LABELS[winner]} wins.`);
  } else if (remaining("red") === 0 || remaining("blue") === 0) {
    const winner = remaining("red") === 0 ? "red" : "blue";
    state.winnerTeam = winner;
    state.gameOverReason = "all-words";
    state.gameOver = true;
    recordSessionWin(winner);
    setStatus(`${TEAM_LABELS[winner]} team wins.`);
  } else if (card.role !== state.currentTeam) {
    setStatus(`${teamLabel(state.currentTeam)} hit ${roleName(card.role)}. Use End turn to switch teams.`);
  } else if (state.clueLimit > 0 && state.guessesThisTurn >= state.clueLimit) {
    setStatus(`${TEAM_LABELS[state.currentTeam]} used all available guesses. Use End turn to switch teams.`);
  } else {
    const guessesLeft = state.clueLimit > 0 ? state.clueLimit - state.guessesThisTurn : "set a clue to limit";
    setStatus(`Correct. ${TEAM_LABELS[state.currentTeam]} may keep guessing.`);
  }

  render();
}

function roleName(role) {
  if (role === "red") return "a red word";
  if (role === "blue") return isChristmasMode() ? "a green word" : "a blue word";
  if (role === "neutral") return "an innocent bystander";
  return "the assassin";
}

function wordScale(word) {
  const compactLength = word.replace(/\s+/g, "").length;
  if (compactLength >= 18) return 0.68;
  if (compactLength >= 14) return 0.8;
  if (compactLength >= 11) return 0.92;
  if (compactLength >= 9) return 0.98;
  return 1;
}

function fitCardLabels() {
  const entries = Array.from(els.board.querySelectorAll(".word-card")).flatMap(card => {
    const label = card.firstElementChild;
    if (!label || !label.textContent) return [];
    const style = getComputedStyle(card);
    const paddingX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
    const paddingY = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
    const actions = card.querySelector(".black-word-actions");
    const shot = card.querySelector(".shot-glass");
    const extraHeight = (actions?.offsetHeight || 0) + (actions ? 8 : 0);
    const width = Math.max(1, card.clientWidth - paddingX - 12);
    const height = Math.max(1, card.clientHeight - paddingY - extraHeight - 12);
    label.style.maxWidth = `${width}px`;
    label.style.width = `${width}px`;
    return [{ card, label, shot, width, height }];
  });
  if (!entries.length) return;
  // One size for the entire board: every word and every wrapped line must fit.
  const applySize = size => {
    entries.forEach(({ card, label }) => {
      label.style.fontSize = `${size}px`;
      card.style.setProperty("--card-word-font", `${size}px`);
    });
    entries.forEach(({ label, shot }) => {
      label.style.translate = shot ? `0 -${(shot.offsetHeight + 6) / 2}px` : "";
      if (shot) shot.style.top = `calc(50% + ${(label.offsetHeight + 6) / 2}px)`;
    });

  };
  let low = 1;
  let high = Math.max(1, Math.min(...entries.map(({ height }) => height / 1.05)));
  for (let step = 0; step < 12; step += 1) {
    const mid = (low + high) / 2;
    applySize(mid);
    const allFit = entries.every(({ label, shot, width, height }) =>
      label.scrollWidth <= width + 0.5 && label.scrollHeight <= height - (shot ? shot.offsetHeight + 6 : 0) + 0.5);
    if (allFit) low = mid;
    else high = mid;
  }
  applySize(low);
}

let screenFitFrame = null;
function scheduleScreenFit() {
  if (screenFitFrame !== null) return;
  screenFitFrame = window.requestAnimationFrame(() => {
    screenFitFrame = null;
    const shell = document.querySelector(".app-shell");
    const viewport = window.visualViewport;
    const width = viewport?.width || window.innerWidth;
    const height = viewport?.height || window.innerHeight;
    const winnerBarHeight = els.gameOverBanner.hidden ? 0 : els.gameOverBanner.offsetHeight + 12;
    const contentHeight = Math.max(1, height - winnerBarHeight);
    // Keep a useful layout width, then fit the complete layout into the viewport.
    const layoutWidth = Math.max(640, width - 16);
    shell.style.setProperty("--layout-width", `${layoutWidth}px`);
    // Measure the layout from stable base lettering before fitting the new card sizes.
    els.board.querySelectorAll(".word-card > span:first-child").forEach(label => {
      label.style.fontSize = "1rem";
      label.style.width = "";
      label.style.maxWidth = "";
    });
    shell.classList.remove("wide-board");
    if (width >= 1000 && height >= 500 && state.cards.length) {
      const boardHeight = els.board.offsetHeight;
      const overhead = state.spymasterMode
        ? shell.offsetHeight - els.gameLayout.offsetHeight + els.boardWrap.offsetHeight - boardHeight
        : shell.offsetHeight - boardHeight;
      const rowGap = parseFloat(getComputedStyle(els.board).rowGap) || 0;
      const minimumBoardHeight = state.boardSize * 56 + (state.boardSize - 1) * rowGap;
      const availableHeight = Math.max(minimumBoardHeight, contentHeight - 12 - overhead);
      shell.style.setProperty("--fit-board-height", `${availableHeight}px`);
      shell.classList.add("wide-board");
    }
    fitCardLabels();
    fitScoreResults();
    const naturalHeight = shell.offsetHeight;
    const scale = Math.min(1, (width - 8) / layoutWidth, (contentHeight - 8) / Math.max(1, naturalHeight));
    shell.style.setProperty("--screen-scale", String(Math.max(0.01, scale)));
    fitAssassinRevealText();
  });
}
window.addEventListener("resize", scheduleScreenFit);
window.visualViewport?.addEventListener("resize", scheduleScreenFit);

function stopSnowfall() {
  els.snowfall.hidden = true;
  els.snowfall.replaceChildren();
}

function renderSnowfall() {
  if (!isChristmasMode() || window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) {
    stopSnowfall();
    return;
  }
  if (!els.snowfall.hidden) return;
  const flakes = document.createDocumentFragment();
  for (let index = 0; index < 55; index += 1) {
    const flake = document.createElement("span");
    const crystal = index % 3 === 0;
    flake.className = crystal ? "snowflake snowflake-crystal" : "snowflake";
    flake.style.setProperty("--snow-x", `${Math.random() * 100}%`);
    flake.style.setProperty("--snow-size", `${crystal ? 14 + Math.random() * 14 : 3 + Math.random() * 6}px`);
    flake.style.setProperty("--snow-duration", `${5 + Math.random() * 6}s`);
    flake.style.setProperty("--snow-delay", `${-Math.random() * 11}s`);
    flake.style.setProperty("--snow-drift", `${-60 + Math.random() * 120}px`);
    flake.style.setProperty("--snow-opacity", String(0.45 + Math.random() * 0.5));
    flakes.append(flake);
  }
  els.snowfall.replaceChildren(flakes);
  els.snowfall.hidden = false;
}

function render() {
  renderGameRoom();
  renderMode();
  renderGridSize();
  renderBoard();
  renderPanel();
  renderGameOverBanner();
  renderAssassinReveal();
  renderSnowfall();
  window.CodenamesAudio?.sync(state);
  scheduleGameSave();
  scheduleScreenFit();
}

function renderGridSize() {
  els.board.style.setProperty("--grid-size", state.boardSize);
  els.boardSizeSelect.value = String(state.boardSize);
  els.assassinCountSelect.value = String(state.assassinCount);
}

function renderMode() {
  scheduleScreenFit();
  const scoreParent = state.spymasterMode ? els.boardWrap : els.panel;
  if (els.scoreStrip.parentElement !== scoreParent) {
    if (state.spymasterMode) scoreParent.append(els.scoreStrip);
    else scoreParent.prepend(els.scoreStrip);
  }
  if (!state.spymasterMode) { pendingBlackWordId = ""; countWarningCardId = ""; }
  if (!state.cards.length) gameFullscreen = false;
  document.body.classList.toggle("game-fullscreen", gameFullscreen);
  document.body.classList.toggle("guessing-fullscreen", gameFullscreen && !state.spymasterMode);
  document.body.classList.toggle("spymaster-fullscreen", gameFullscreen && state.spymasterMode);
  document.body.classList.toggle("guessing-mode", !state.spymasterMode);
  document.body.classList.toggle("spymaster-mode", state.spymasterMode);
  document.body.classList.toggle("game-finished", state.gameOver);
  els.fullscreenBtn.hidden = !state.cards.length;
  els.fullscreenBtn.setAttribute("aria-pressed", String(gameFullscreen));
  els.exitFullscreenBtn.hidden = !gameFullscreen;
  const enabled = isChristmasMode();
  document.body.classList.toggle("christmas-mode", enabled);
  els.christmasBanner.hidden = !enabled || state.spymasterMode;
  els.newGameBtn.hidden = !state.spymasterMode;
  els.newSessionBtn.hidden = !state.spymasterMode;
  els.christmasModeBtn.hidden = !state.spymasterMode;
  els.christmasModeBtn.classList.toggle("is-active", enabled);
  els.christmasModeBtn.setAttribute("aria-pressed", String(enabled));
  els.christmasModeBtn.textContent = enabled ? "Christmas mode on" : "Christmas mode off";
  els.appTitle.textContent = enabled ? "A Very Codenames Christmas" : "Pendy Codenames";
  els.assassinCountLabel.textContent = enabled ? "Naughty words" : "Black words";
  els.assassinCountSelect.setAttribute("aria-label", enabled ? "Naughty word count" : "Black word count");
  els.boardModeBtn.textContent = getBoardModeButtonText();
  document.title = els.appTitle.textContent;
  els.gameStatus.textContent = localizeText(state.statusText);
  els.gameStatus.hidden = !state.spymasterMode;
  els.boxOfficeReturnLink.hidden = !state.spymasterMode;
}

function getBoardModeButtonText() {
  if (isChristmasMode()) {
    return state.spymasterMode ? "Show Wish List mode" : "Show Santa mode";
  }

  return state.spymasterMode ? "Show guessing mode" : "Show spymaster mode";
}

function renderBoard() {
  els.board.innerHTML = "";

  if (!state.cards.length) {
    const empty = document.createElement("div");
    empty.className = "empty-board";
    empty.textContent = `${isChristmasMode() ? "Ho Ho Ho! " : ""}Start a game to deal ${state.boardSize * state.boardSize} cards.`;
    els.board.append(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  state.cards.forEach((card) => {
    const confirmingBlackWord = state.spymasterMode && pendingBlackWordId === card.id;
    const needsCount = state.spymasterMode && countWarningCardId === card.id && state.clueLimit <= 0;
    const button = document.createElement(confirmingBlackWord ? "div" : "button");
    button.dataset.cardId = card.id;
    const isWinningWord = state.gameOver && state.gameOverReason !== "assassin" && card.role === state.winnerTeam;
    const showRoleColor = card.revealed || state.gameOver || state.spymasterMode;
    const isShotWord = state.takeAShot && ["red", "blue"].includes(card.role) && state.shotCardIds[card.role]?.includes(card.id);
    const showShotGlass = isShotWord && (state.spymasterMode || card.revealed);
    const wasUnchosen = (state.gameOver || state.spymasterMode) && !card.revealed;
    button.type = "button";
    button.className = [
      "word-card",
      needsCount ? "count-reminder" : "",
      confirmingBlackWord ? "confirm-black-word" : "",
      showRoleColor ? `revealed ${card.role}` : "",
      wasUnchosen ? "unchosen" : "",
      card.revealed ? "selected-word" : "",
      state.swapMode ? "swap-selectable" : "",
      card.id === state.lastRevealedCardId ? "just-revealed" : "",
      isWinningWord ? `winner-blink winner-${card.role}` : ""
    ].filter(Boolean).join(" ");
    const wordText = document.createElement("span");
    wordText.textContent = needsCount ? "Submit a clue count" : card.word;
    button.append(wordText);
    if (showShotGlass) {
      const shot = document.createElement("img");
      shot.className = "shot-glass";
      shot.src = "assets/shot-glass.svg";
      shot.alt = "";
      shot.setAttribute("aria-hidden", "true");
      button.append(shot);
    }

    if (confirmingBlackWord) {
      button.setAttribute("role", "group");
      const actions = document.createElement("div");
      actions.className = "black-word-actions";
      const confirm = document.createElement("button");
      confirm.type = "button";
      confirm.className = "black-word-confirm";
      confirm.textContent = "End game";
      confirm.addEventListener("click", () => revealCard(card.id));
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.className = "black-word-cancel";
      cancel.textContent = "Cancel";
      cancel.addEventListener("click", cancelBlackWordConfirmation);
      actions.append(confirm, cancel);
      button.append(actions);
    }

    button.style.setProperty("--word-scale", confirmingBlackWord ? 1 : wordScale(card.word));
    button.disabled = state.swapMode && !state.settingsLocked && !state.gameOver
      ? false
      : !card.revealed && (state.gameOver || state.pendingGuessCount !== null);
    if (!confirmingBlackWord) button.setAttribute("aria-pressed", String(Boolean(card.revealed)));
    button.setAttribute("aria-label", confirmingBlackWord
      ? `End game confirmation for ${card.word}`
      : `${card.word}${showRoleColor ? `, ${roleName(card.role)}` : ""}${card.revealed ? ", selected, click to unselect" : ""}${showShotGlass ? ", take a shot" : ""}`);
    if (!confirmingBlackWord) button.addEventListener("click", () => revealCard(card.id));
    fragment.append(button);
  });

  els.board.append(fragment);
  scheduleScreenFit();
}

function renderPanel() {
  const compactGuessingMode = Boolean(state.cards.length && state.settingsLocked && !state.spymasterMode && !state.gameOver);
  for (const team of ["red", "blue"]) {
    const count = remaining(team);
    const number = els[`${team}Remaining`];
    const changed = lastRenderedRemaining[team] !== null && lastRenderedRemaining[team] !== count;
    number.textContent = count;
    lastRenderedRemaining[team] = state.cards.length ? count : null;
    if (changed && !state.spymasterMode && !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      scoreChangeAnimations[team]?.cancel();
      scoreChangeAnimations[team] = number.animate([
        { transform: "scale(1)", background: "transparent" },
        { transform: "scale(1.18)", background: "rgba(255, 255, 255, 0.4)", offset: 0.35 },
        { transform: "scale(1)", background: "transparent" }
      ], { duration: 700, easing: "ease-out" });
    }
  }
  renderScoreCards();
  const submittedParts = [];
  if (state.turnStarted && state.currentClueText) submittedParts.push(`CLUE: ${state.currentClueText.toLocaleUpperCase()}`);
  els.submittedClue.hidden = true;
  els.submittedClue.textContent = submittedParts.join(" · ");
  els.endTurnBtn.hidden = !state.spymasterMode || !state.cards.length || state.gameOver;
  els.endTurnBtn.disabled = state.pendingGuessCount !== null;
  const needsEndTurn = state.turnStarted && !state.gameOver && (
    state.wrongGuessThisTurn || (state.clueLimit > 0 && state.guessesThisTurn >= state.clueLimit)
  );
  els.endTurnBtn.classList.toggle("end-turn-reminder", needsEndTurn);
  els.gameLayout.classList.toggle("compact-guessing", compactGuessingMode);
  const firstTeam = state.spymasterMode ? state.startingTeam : "red";
  els.redScoreCard.style.order = firstTeam === "blue" ? "2" : "1";
  els.blueScoreCard.style.order = firstTeam === "blue" ? "1" : "2";
  els.redScoreCard.classList.toggle("assassin-loser", state.assassinLoserTeam === "red");
  els.blueScoreCard.classList.toggle("assassin-loser", state.assassinLoserTeam === "blue");

  els.boardModeBtn.disabled = false;
  els.boardModeBtn.textContent = getBoardModeButtonText();
  els.swapWordsBtn.hidden = !state.spymasterMode || !state.cards.length || state.settingsLocked || state.gameOver;
  els.swapWordsBtn.classList.toggle("is-active", state.swapMode);
  els.swapWordsBtn.setAttribute("aria-pressed", String(state.swapMode));
  els.swapWordsBtn.textContent = state.swapMode ? "Swapping words" : "Swap words";
  els.sessionWarning.hidden = !state.sessionWarningVisible;
  els.newGameWarning.hidden = !state.newGameWarningVisible;
  els.setupCard.hidden = !state.spymasterMode;
  els.revealPreviousClues.checked = state.revealPreviousClues;
  els.soundEffectsToggle.checked = window.CodenamesAudio?.isEnabled() ?? true;
  els.takeAShot.checked = state.takeAShot;
  els.shotsPerTeam.value = String(state.shotsPerTeam);
  els.clueCard.hidden = !state.spymasterMode;
  const clueNumberSelected = state.pendingGuessCount !== null || (state.turnStarted && state.clueLimit > 0);
  els.clueTextInput.disabled = state.gameOver || !state.cards.length || clueNumberSelected;
  els.clueTextSubmit.disabled = els.clueTextInput.disabled;
  const remindClueCount = state.spymasterMode && state.awaitingClueCount && !state.gameOver
    && state.selectedGuessCount === null && state.clueLimit === 0;
  const remindSubmit = state.spymasterMode && !state.gameOver && state.selectedGuessCount !== null
    && state.clueLimit === 0;
  els.clueTextSubmit.classList.toggle("submit-count-reminder", remindSubmit);
  els.guessButtons.classList.toggle("number-count-reminder", remindClueCount);
  els.clueTextInput.classList.toggle("is-submitted", Boolean(state.currentClueText && els.clueTextInput.value.trim() === state.currentClueText));
  els.wordsCard.hidden = !state.spymasterMode || state.settingsLocked;
  els.christmasWordsBtn.hidden = !state.spymasterMode || !isChristmasMode();
  els.christmasWordsBtn.disabled = state.settingsLocked || state.gameOver;
  els.christmasWordsBtn.setAttribute("aria-pressed", String(state.christmasWordsOnly));
  els.christmasWordsBtn.classList.toggle("is-active", state.christmasWordsOnly);
  els.christmasWordsBtn.textContent = state.christmasWordsOnly ? "Christmas words on" : "Christmas words";
  els.boardSizeSelect.disabled = state.settingsLocked;
  els.assassinCountSelect.disabled = state.settingsLocked;
  els.guessButtons.hidden = !state.spymasterMode || state.pendingGuessCount !== null || (state.turnStarted && state.clueLimit > 0);
  els.newWordsBtn.disabled = state.gameOver || !state.cards.length || state.settingsLocked;
  els.wordUpload.disabled = state.gameOver || state.settingsLocked;
  els.addWordsBtn.disabled = state.gameOver || state.settingsLocked;
  els.addWordsBtn.setAttribute("aria-expanded", String(addingSessionWords));
  els.addWordsForm.hidden = !addingSessionWords || !state.spymasterMode || state.settingsLocked || state.gameOver;

  els.guessButtons.querySelectorAll("button").forEach((button, index) => {
    button.style.setProperty("--number-reminder-delay", `${index * 0.16}s`);
    const count = Number(button.dataset.count);
    const selected = count === state.pendingGuessCount || count === state.selectedGuessCount;
    button.disabled = state.gameOver || !state.cards.length || !state.spymasterMode || state.pendingGuessCount !== null || (state.turnStarted && state.clueLimit > 0);
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
}

function renderScoreCards() {
  const labels = {
    red: "Red",
    blue: teamLabel("blue")
  };

  els.redScoreLabel.textContent = labelForScoreCard("red", labels.red);
  els.blueScoreLabel.textContent = labelForScoreCard("blue", labels.blue);
  els.redOverallWins.textContent = `Overall wins: ${state.sessionWins.red}`;
  els.blueOverallWins.textContent = `Overall wins: ${state.sessionWins.blue}`;
  els.redMissedClues.textContent = `Missed clues: ${state.missedClues.red}`;
  els.blueMissedClues.textContent = `Missed clues: ${state.missedClues.blue}`;
  els.redScoreCard.disabled = true;
  els.blueScoreCard.disabled = true;
  els.redScoreCard.classList.toggle("active-turn", state.currentTeam === "red" && !state.gameOver);
  els.blueScoreCard.classList.toggle("active-turn", state.currentTeam === "blue" && !state.gameOver);
  const needsSubmittedCount = state.spymasterMode && !state.gameOver && state.cards.length > 0 && state.clueLimit === 0;
  els.redScoreCard.classList.toggle("score-count-reminder", Boolean(needsSubmittedCount && state.currentTeam === "red"));
  els.blueScoreCard.classList.toggle("score-count-reminder", Boolean(needsSubmittedCount && state.currentTeam === "blue"));

  for (const team of ["red", "blue"]) {
    const winner = state.gameOver && state.winnerTeam === team;
    const loser = state.gameOver && Boolean(state.winnerTeam) && state.winnerTeam !== team;
    const coal = loser && state.gameOverReason === "assassin";
    const card = els[`${team}ScoreCard`];
    const result = els[`${team}Result`];
    card.classList.toggle("game-result", Boolean(winner || loser));
    card.classList.toggle("game-winner", Boolean(winner));
    card.classList.toggle("game-coal", Boolean(coal));
    result.hidden = !winner && !loser;
    result.textContent = winner ? `${teamLabel(team).toLocaleUpperCase()} WINS` : coal ? "A LUMP OF COAL\nIN THE STOCKING" : loser ? "BAH HUMBUG" : "";
    const history = els[`${team}ClueHistory`];
    const previousClues = state.clueHistory[team];
    history.hidden = !state.revealPreviousClues || previousClues.length === 0;
    history.textContent = previousClues.map(entry =>
      `${entry.clue.toLocaleUpperCase()} · ${entry.number ?? "—"}`).join("  /  ");
    const clue = els[`${team}Clue`];
    clue.hidden = state.currentTeam !== team || !state.turnStarted || !state.currentClueText;
    clue.textContent = state.currentClueText ? state.currentClueText.toLocaleUpperCase() : "";
  }
  const guessesLeft = state.wrongGuessThisTurn ? 0 : state.clueLimit > 0 ? Math.max(state.clueLimit - state.guessesThisTurn, 0) : null;
  updateGuessBadge(els.redGuessBadge, state.currentTeam === "red", guessesLeft);
  updateGuessBadge(els.blueGuessBadge, state.currentTeam === "blue", guessesLeft);
}

function labelForScoreCard(team, label) {
  if (!state.cards.length) return label;
  if (state.gameOver) return state.winnerTeam === team ? `${label} wins` : label;
  if (state.currentTeam === team) return `${label}'s turn`;
  return label;
}

function updateGuessBadge(badge, isActive, guessesLeft) {
  badge.hidden = !isActive || guessesLeft === null;
  if (badge.hidden) return;
  badge.textContent = `${guessesLeft} guess${guessesLeft === 1 ? "" : "es"} remaining`;
}

function recordSessionWin(winner) {
  if (state.gameWinRecorded || !winner) return;
  state.gameWonAt = Date.now();
  state.sessionWins[winner] += 1;
  state.gameWinRecorded = true;
}

function requestNewGame() {
  if (state.cards.length && (state.settingsLocked || state.wordsSwapped) && !state.gameOver) {
    state.newGameWarningVisible = true;
    state.sessionWarningVisible = false;
    state.swapMode = false;
    render();
    return;
  }

  newGame();
}

function confirmNewGame() {
  state.newGameWarningVisible = false;
  newGame();
}

function cancelNewGame() {
  state.newGameWarningVisible = false;
  render();
}

function newSession() {
  state.sessionWarningVisible = true;
  state.newGameWarningVisible = false;
  render();
}

function confirmNewSession() {
  const additions = new Set(state.sessionAddedWords.map(sessionWordKey));
  state.words = state.words.filter(word => !additions.has(sessionWordKey(word)));
  state.sessionAddedWords = [];
  closeAddWords();
  state.revealHistory = [];
  state.sessionWins = { red: 0, blue: 0 };
  state.sessionWarningVisible = false;
  setStatus("New session started.");
  render();
  saveGameStateNow();
}

function cancelNewSession() {
  state.sessionWarningVisible = false;
  render();
}

function renderGameOverBanner() {
  els.gameOverBanner.hidden = true;
  if (!state.gameOver) return;

  els.gameOverTitle.className = state.winnerTeam || "";
  els.gameOverTitle.textContent = `${teamLabel(state.winnerTeam)} wins`;
  if (state.gameOverReason === "assassin") {
    els.gameOverDetail.textContent = localizeText(`${TEAM_LABELS[state.assassinLoserTeam]} selected the black word and ruined the fun for everyone!`);
  } else {
    els.gameOverDetail.textContent = `${teamLabel(state.winnerTeam)} uncovered every team word.`;
  }
}

const BLACK_FINALE_DURATION = 4800;
let blackFinaleTimer = null;
let blackFinaleKey = "";

function blackFinaleActive() {
  return state.gameOver && state.gameOverReason === "assassin" && state.gameWonAt > 0
    && Date.now() - state.gameWonAt < BLACK_FINALE_DURATION;
}

function fitScoreResults() {
  for (const team of ["red", "blue"]) {
    const label = els[`${team}Result`];
    if (label.hidden) continue;
    let low = 1;
    let high = label.clientHeight;
    for (let step = 0; step < 12; step += 1) {
      const mid = (low + high) / 2;
      label.style.fontSize = `${mid}px`;
      if (label.scrollWidth <= label.clientWidth && label.scrollHeight <= label.clientHeight) low = mid;
      else high = mid;
    }
    label.style.fontSize = `${low}px`;
  }
}

function fitAssassinRevealText() {
  if (els.assassinReveal.hidden) return;
  const overlayStyle = getComputedStyle(els.assassinReveal);
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const height = (els.assassinReveal.clientHeight - parseFloat(overlayStyle.paddingTop)
    - parseFloat(overlayStyle.paddingBottom) - (reducedMotion ? parseFloat(overlayStyle.rowGap) : 0)) / (reducedMotion ? 2 : 1);
  for (const label of [els.assassinRevealWord, els.assassinRevealWinner]) {
    let low = 1;
    let high = Math.max(1, height / 1.05);
    for (let step = 0; step < 13; step += 1) {
      const mid = (low + high) / 2;
      label.style.fontSize = `${mid}px`;
      if (label.scrollWidth <= label.clientWidth && label.scrollHeight <= height) low = mid;
      else high = mid;
    }
    label.style.fontSize = `${low}px`;
  }
}

function renderAssassinReveal() {
  const selectedCard = state.cards.find(card => card.id === state.selectedAssassinCardId);
  const visible = blackFinaleActive() && Boolean(selectedCard);
  els.assassinReveal.hidden = !visible;
  els.assassinReveal.className = `assassin-reveal ${state.winnerTeam || ""}`.trim();
  els.assassinRevealWord.textContent = selectedCard ? selectedCard.word.toLocaleUpperCase() : "";
  els.assassinRevealWinner.textContent = state.winnerTeam ? `${teamLabel(state.winnerTeam).toLocaleUpperCase()} TEAM WINS` : "";
  if (!visible) {
    window.clearTimeout(blackFinaleTimer);
    blackFinaleTimer = null;
    blackFinaleKey = "";
    return;
  }
  fitAssassinRevealText();
  const key = `${state.selectedAssassinCardId}:${state.gameWonAt}`;
  if (key !== blackFinaleKey) {
    window.clearTimeout(blackFinaleTimer);
    blackFinaleKey = key;
    blackFinaleTimer = window.setTimeout(() => {
      if (blackFinaleKey !== key) return;
      blackFinaleKey = "";
      state.assassinRevealVisible = false;
      state.assassinBlinking = false;
      render();
    }, Math.max(1, BLACK_FINALE_DURATION - (Date.now() - state.gameWonAt)));
  }
}

function sessionWordKey(word) {
  return word.trim().replace(/\s+/g, " ").toLocaleLowerCase();
}

function closeAddWords() {
  addingSessionWords = false;
  els.addWordsInput.value = "";
  els.addWordsStatus.textContent = "";
}

els.addWordsBtn.addEventListener("click", () => {
  if (!state.spymasterMode || state.settingsLocked || state.gameOver) return;
  addingSessionWords = !addingSessionWords;
  render();
  if (addingSessionWords) els.addWordsInput.focus({ preventScroll: true });
});
els.cancelAddWordsBtn.addEventListener("click", () => {
  closeAddWords();
  render();
});
els.addWordsForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!state.spymasterMode || state.settingsLocked || state.gameOver) return;
  const entered = parseWords(els.addWordsInput.value);
  if (!entered.length) {
    els.addWordsStatus.textContent = "Enter at least one word or phrase.";
    return;
  }
  const existing = new Set(state.words.map(sessionWordKey));
  const additions = [];
  for (const value of entered) {
    const word = value.replace(/\s+/g, " ");
    const key = sessionWordKey(word);
    if (existing.has(key)) continue;
    existing.add(key);
    additions.push(word);
  }
  state.words.push(...additions);
  state.sessionAddedWords.push(...additions);
  els.addWordsInput.value = "";
  els.addWordsStatus.textContent = additions.length
    ? `Added ${additions.length} new word${additions.length === 1 ? "" : "s"}. Available for new deals and swaps this session.`
    : "All entered words are already in the database. No words added.";
  render();
  saveGameStateNow();
});

els.wordUpload.addEventListener("change", async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  try {
    const words = parseWords(await file.text(), file.name.toLowerCase());
    const totalCards = state.boardSize * state.boardSize;
    if (words.length < totalCards) {
      setStatus(`"${file.name}" has ${words.length} unique words. Add at least ${totalCards} for this grid.`);
      return;
    }
    state.words = words;
    state.sessionAddedWords = [];
    setStatus(`Loaded ${words.length} words from ${file.name}.`);
    newGame();
  } catch (error) {
    setStatus(`Could not read that word database: ${error.message}`);
  } finally {
    event.target.value = "";
  }
});

els.boardSizeSelect.addEventListener("change", (event) => {
  state.boardSize = Number(event.target.value);
  if (state.cards.length) {
    newGamePreservingMode();
  } else {
    setStatus(`Grid size set to ${state.boardSize}x${state.boardSize}.`);
    render();
  }
});

els.assassinCountSelect.addEventListener("change", (event) => {
  state.assassinCount = Number(event.target.value);
  if (state.cards.length) {
    newGamePreservingMode();
  } else {
    setStatus(`Black word count set to ${state.assassinCount}.`);
    render();
  }
});

els.takeAShot.addEventListener("change", () => {
  if (!state.spymasterMode) return;
  state.takeAShot = els.takeAShot.checked;
  assignShotCards();
  render();
  saveGameStateNow();
});
els.shotsPerTeam.addEventListener("change", () => {
  if (!state.spymasterMode) return;
  state.shotsPerTeam = Math.max(1, Math.min(4, Math.floor(Number(els.shotsPerTeam.value) || 1)));
  assignShotCards();
  render();
  saveGameStateNow();
});
els.soundEffectsToggle.addEventListener("change", () => {
  window.CodenamesAudio?.setEnabled(els.soundEffectsToggle.checked);
});
els.revealPreviousClues.addEventListener("change", () => {
  state.revealPreviousClues = els.revealPreviousClues.checked;
  render();
  saveGameStateNow();
});
els.christmasModeBtn.addEventListener("click", () => {
  state.christmasMode = !state.christmasMode;
  render();
  saveGameStateNow();
});
els.newGameBtn.addEventListener("click", requestNewGame);
els.newSessionBtn.addEventListener("click", newSession);
els.confirmNewGameBtn.addEventListener("click", confirmNewGame);
els.cancelNewGameBtn.addEventListener("click", cancelNewGame);
els.confirmNewSessionBtn.addEventListener("click", confirmNewSession);
els.cancelNewSessionBtn.addEventListener("click", cancelNewSession);
els.newWordsBtn.addEventListener("click", newWords);
els.christmasWordsBtn.addEventListener("click", () => {
  if (!state.spymasterMode || !isChristmasMode() || state.settingsLocked || state.gameOver) return;
  const previous = state.christmasWordsOnly;
  state.christmasWordsOnly = !previous;
  const count = availableGameWords().length;
  if (count < state.boardSize * state.boardSize) {
    state.christmasWordsOnly = previous;
    setStatus(`Only ${count} seasonal words are available in this database. Choose a smaller grid.`);
    render();
    return;
  }
  newWords();
  setStatus(state.christmasWordsOnly ? `Using ${count} Christmas, holiday and winter words.` : "Using the full word database.");
  render();
});
els.swapWordsBtn.addEventListener("click", toggleSwapMode);
els.clueTextForm.addEventListener("submit", submitClueText);
els.endTurnBtn.addEventListener("click", () => {
  if (state.gameOver || !state.cards.length || state.pendingGuessCount !== null) return;
  const nextTeam = state.currentTeam === "red" ? "blue" : "red";
  state.revealHistory = [];
  switchTurn(`${teamLabel(state.currentTeam)} ended their turn. ${teamLabel(nextTeam)} is up.`);
});
els.clueTextInput.addEventListener("input", () => {
  els.clueTextInput.classList.toggle("is-submitted", Boolean(state.currentClueText && els.clueTextInput.value.trim() === state.currentClueText));
});
els.guessButtons.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-count]");
  if (!button) return;
  selectGuessCount(Number(button.dataset.count));
});
function setGameFullscreen(enabled) {
  gameFullscreen = Boolean(enabled && state.cards.length);
  renderMode();
  if (gameFullscreen) {
    window.scrollTo({ top: 0, behavior: "instant" });
    els.exitFullscreenBtn.focus({ preventScroll: true });
  } else {
    els.fullscreenBtn.focus({ preventScroll: true });
  }
}

els.fullscreenBtn.addEventListener("click", () => setGameFullscreen(!gameFullscreen));
els.exitFullscreenBtn.addEventListener("click", () => setGameFullscreen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && pendingBlackWordId) {
    cancelBlackWordConfirmation();
    return;
  }
  if (event.key === "Escape" && gameFullscreen) setGameFullscreen(false);
});

els.boardModeBtn.addEventListener("click", () => {
  state.spymasterMode = !state.spymasterMode;
  render();
});
els.joinRoomForm.addEventListener("submit", (event) => {
  event.preventDefault();
  switchGameRoom(els.gameRoomInput.value);
});
els.copyRoomLinkBtn.addEventListener("click", copyGameRoomLink);
els.newRoomBtn.addEventListener("click", () => switchGameRoom(generateGameRoomId()));

document.body.classList.add("fit-screen");
const screenFitObserver = new ResizeObserver(scheduleScreenFit);
screenFitObserver.observe(document.querySelector(".app-shell"));
document.fonts?.ready.then(scheduleScreenFit);
switchGameRoom(getInitialGameRoomId());
scheduleScreenFit();
