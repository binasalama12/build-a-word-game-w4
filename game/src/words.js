// words.js — the Anvil lexicon, curated by hand for The Letter Anvil.
// Two hoards of plain, common English: a five-letter hoard that every
// LONG FORGE puzzle is built from, and a four-letter family hoard kept
// for the record (the Anvil only strikes five-letter iron). Every puzzle
// pair in puzzles.js was proved reachable over FIVE with a breadth-first
// search during authoring; see the wallet report for the distances.

const FIVE_TEXT = `
about actor adore after agree album alive alley alloy
aloud altar alter ample angry anvil apart apron arise
armor arrow ashen atlas attic audio avert award bacon
baker balls banjo bates beard begin bells belly berry
bevel bigot birth blame blaze bleak bleat blend blink
blond blown blush boast boost bowed bowls braid brand
bread break brews bride bring broad brood broth brush
build buyer cacao calls canal cares carts cater cates
cease cells chain chair champ charm cheap cheat cheek
chest child chirp chord churn civil clash clean cleat
cleft cliff cling clock cloth clump coats cocoa coins
comic cores corns could court cover cowls crane crate
crazy creek crest crews crone crops crowd crown crows
cruel crypt curse daily dales dates decor defer delta
dense deter dirty dizzy docks dogma domes doubt dowel
drain drape dress drink drips drone drops drown dukes
dwarf eagle earls earth elbow elite empty enemy enjoy
equal erect essay every excel expel faint false fault
fells fetch field fight flame flash flick flirt flood
flour flung focal forts frame freak frisk froth funky
fuzzy gales galls gates gauze giant glaze glide globe
glove goads goats gouge grade grant grasp gravy greed
grief groom grout gruel guess guild habit handy haste
haven heart hinge hocks honor horse hound hover humor
ideal index inner ivory jelly jewel joins jowls keeps
kings knife koala ladle lamps lapse lates learn least
leech level limit liter lobby lodge loose loyal lunch
lyric mafia malls manor maple match meant mercy merry
metro mills minor miser moats mocks molar moose motor
mount mouth mower munch myrrh naval niche ninth noble
nomad nudge occur often onset orbit other ounce oxide
palls paper paste pause pearl peril phase piano pilot
pivot plain plant plaza plead point porch pound prate
pride prior prone proud psalm pupil quack quart queen
queer quest quiet quill quite radar rally range ratio
ready refer reign relay relic repel ridge rigid rival
river roach roads roars rocks roofs roost rouse rower
royal rural salad sates saute scare scent scope scout
screw seize serve shade shall share shave sheep shell
shiny shire shirt shoot shore shout shrub silly skate
skull slash sleek slice slime slope slung slush smart
smell smirk smith smoke snake sneak sniff snore soars
soggy solve south space spare speak spear speed spice
spine spire split spook sport sprig squid stage stake
stall stare state steam steer stiff stink stone stoop
store story straw strip stuck stump suave surge swear
sweet swift swipe swoon sword swore synod taboo talls
tarot taunt teeth tense their thick thing thorn threw
thump tight title token tombs tooth torch torso tough
tower track train trash trend vault wales walls wheat
`;

export const FIVE = [...new Set(FIVE_TEXT.split(/\s+/).filter((w) => /^[a-z]{5}$/.test(w)))].sort();
export const FIVE_SET = new Set(FIVE);

const FOUR_TEXT = `
able acid aged aide airy also area army atom aunt auto away axis baby back
bake bald ball band bank bare bark barn base bash bask bath bats beam bean
bear beat beef been beer bell belt bend bent best bets bias bike bill bind
bird bite blew blog blow blue blur boat body boil bold bolt bomb bond bone
book boom boon boot bore born boss both bout bowl bulk bull bump bunk buoy
burn bury bush busy butt buzz cafe cage cake calf call calm came camp cane
cape card care carp cart case cash cask cast cats cave cell cent chap chat
chef chew chin chip chop cite city clad clam clan clap claw clay clip club
clue coal coat code coil coin cold colt comb come cone cook cool cope copy
cord core cork corn cost cozy crab crew crib crop crow cube cuff cult curb
cure curl cute dabs dale dame damp dare dark darn dart dash data date dawn
days daze dead deaf deal dean dear debt deck deed deem deep deer deft deny
desk dial dice died diet dime dine ding dire dirt dish disk dive dock does
dogs doll dome done doom door dose dots dove down doze drag draw drew drip
drop drum dual duck dude dues dull duly dump dune dusk dust duty each earl
earn ears ease east easy eats echo edge edit eels eggs else emit ends epic
eras even ever evil exam exit eyes face fact fade fail fair fake fall fame
fans fare farm fast fate fawn fear feat feed feel feet fell felt fern fest
feud file fill film find fine fins fire firm fish fist fits five fizz flag
flat flaw flea fled flee flew flex flip flit flog flop flow flue foam foil
fold folk fond font food fool foot ford fore fork form fort foul four fowl
free fret frog from fuel full fund funk furl furs fuse fuss gain gala gale
gall game gang gap gape gaps gape gard garb garl gasp gate gave gaze gear
gems gene gent germ gets gift gild gill gilt gird girl gist give glad glam
gland glare glass gleam glide gloat globe gloom glory glove glow glue goal
goat goes gold golf gone good gore gown grab gram grant grape graph grasp
grass grave gray graze grid grief grin grip grit groan groat groom gross
ground group grout grow growl grub grunt guard guess guest guide guild guilt
guitar gulf gull gulp gum gun gust gusto gut guy gym habit hack hail hair
half hall halo halt halve hand hang happen happy harbor hard harm harness
harp harsh harvest haste hatch hate haul haven havoc hawk haze hazel head
heal heap hear heart heat heaven heavy heel held hell hello helm help hemp
hen herb herd here hero herring hide high hike hill hint hip hire hiss hit
hive hoard hoax hobby hockey hoe hog hoist hold hole hollow holy home hone
honey honor hood hoof hook hoop hope horn horse hose host hotel hound hour
house hovel hover howl hub huge hull human humble humor hump hunch hunt
hurdle hurl hurry hurt husband hush husk hut hymn ice icon idea idle idol
ignore ill image imitate immune impact imply import impose improve inch
include income indeed index indoor infant infect infer inform inhale injury
inland inlet inner input insect insert inside insist inspect inspire install
instant insult intact intake intend intense intent intern interpret interval
interview into invade invent invest invite invoke involve iron island isolate
issue item itself ivory jacket jail jam jar jazz jeans jelly jerk jest jet
jewel jig jilt jingle jinx job jockey jog join joint joke jolly jolt journal
journey joy judge juice july jump june jungle junior junk jury just jut keen
keep keg kennel kept kernel kettle key kick kid kidney kill kiln kind king
kingdom kiss kit kite kitten knee kneel knew knife knight knit knock knot
know known koala label labor lace lack ladder ladle lady lag lagoon laid
lake lamb lame lamp lance land lane language lank lantern lap lapse large
lark lash lass last late laugh lava lavish law lawn lawsuit layer lazy lead
leaf league leak lean leap learn lease leash least leather leave lecture
ledge leech leek leer left leg legal legend legion leisure lemon lend length
lens lent leopard less lesson let letter level lever liar liberal liberty
library license lick lid lie life lift light like limb limit limp line linen
liner linger link lion lip liquid list listen liter little live lively liver
living lizard load loaf loan lobby lobster local lock lodge loft logic lonely
long look loom loop loose loot lord lose loss lot loud lounge love low lower
loyal lucid luck luggage lull lumber lump lunar lunch lunge lung lure lurid
lush lust lute luxury lyric machine madam madly mafia magic magnet maid mail
main maintain major make male mall malt mammal man manage mane mango manner
manor mansion many map maple mar marble march mare margin marine mark market
marriage married marrow marsh martial marvel mask mass master match mate
math matter mature maximum may mayor maze meadow meal mean meant measure
meat medal media medical medium meek meet mellow melody melt member memory
menace mend mental mention mentor menu merchant mercy mere merge merit merry
mesh mess metal meter method metro mice micro middle might mild mile military
milk mill mime mimic mince mind mine mineral mingle mini minor mint minus
miracle mirror mirth misery miser miss mist mite mitt mix mixed mixture moan
moat mob mobile mock mode model modern modest modify module moist molar mold
mole moment monarch money monitor monk monkey month mood moon moor moose mop
moral more morning morsel mortal most motel moth mother motion motor motto
mound mount mourn mouse mouth move movie mow much mud muffin mug mulch mule
multiply mumble munch mural murder murmur muscle museum mushroom music must
mustard mutable mute mutual muzzle myself mystery myth nail naked name nap
narrow nasty nation native nature naval nave near neat nebula neck need
needle negative neglect neighbor neither nerve nest net neutral never new
news next nib nice niche nick niece night nimble nine ninth noble nod noise
nomad none noodle noon nor norm north nose notable note nothing notice notion
noun novel november now nozzle nuance nuclear nude nudge nuisance null numb
nurse nut oak oath obese obey object oblige obscure observe obtain obvious
occasion occupy occur ocean octave odd ode odor off offer office often oil
old olive olympic omit once one onion online only onset onto onyx open opera
opinion oppose optic option oral orange orbit orchard order ordinary organ
origin ornament orphan other otter ought ounce our out outcome outer outfit
outlaw outlet outline output outrage outright outside oval oven over owe owl
own owner oxide ozone pace pack pact pad paddle page paid pail pain paint
pair palace pale palm pan panel panic pant paper parade parcel pardon parent
park parlor parrot part party pass past paste pastor patch path patience
patient patrol patron pause pave paw pawn pay peace peach peak peanut pear
pearl peasant peck pedal peddle peek peel peep peer peg pen penalty pencil
pending pension people pepper per perfect perform perfume perhaps peril
period perk permanent permit person perturb pest pet petal petite petty phase
phone photo phrase piano pick picnic picture pie piece pierce piety pig
pigeon pile pill pilot pin pinch pine ping pink pint pipe pirate pistol pit
pitch pity pivot pizza place plain plan plane planet plank plant plasma
plaster plastic plate play plaza plea plead pleasant please pledge plenty
plot plow ploy plug plum plump plunge plural plus plush ply pocket poem poet
point poise poison polar pole police policy polish polite poll pond pool poor
pop pope popular pore pork port pose position positive possess post pot
potato potent pound pour pout powder power praise prance prank pray preach
precise predict prefer prefix pregnant premise premium prepare presence
present press pressure prestige pretend pretty prevent previous price pride
priest prime prince print prior prison private prize probe problem proceed
process proclaim produce product profile profit program progress project
promise prompt prone proof proper prose prosper protect proud prove provide
prune pry psalm public puddle puff pull pulp pulse pump punch punish pupil
purchase pure purge purity purple purpose purse pursue push put puzzle
pyramid python quack quail quaint quake qualify quality quantity quarrel
quart quarter quash quay queen queer quell quench query quest queue quick
quiet quill quilt quit quite quota quote rabbit race rack radar radio raft
rage raid rail rain raise rake rally ram ramp ranch random range rank ransom
rap rapid rare rash rasp rate rather ratio rattle rave raven raw ray reach
react read ready real realm reap rear reason rebel recall receive recent
recess recipe recite reckon record recover recycle red redeem reduce reed
reef reel refer refine reflect reform refrain refresh refuge refuse regard
region register regret regular reign rein reject rejoice relate relax relay
release relevant relief rely remain remark remedy remember remind remote
remove render renew rent repair repeat repel repent replace reply report
repose represent republic request require rescue research resemble reserve
resident resist resort resource respect respond rest restore restrict result
resume retain retire return reunion reveal revenue reverse review revise
revive revoke reward rhubarb rhyme rhythm rib ribbon rice rich rid ride
ridge rifle right rigid rigor rim rind ring rinse riot ripe rise risk rival
river rivet roach road roam roar roast robe robin robust rock rocket rod
rogue role roll roof rookie room roost root rope rose rosy rot rotate rough
round route rove row royal rub rude rug ruin rule rumble rumor run rune rung
rural rush rust rustle rut ruthless rye sable sack sacred sad saddle safe
sage sail saint salad salary sale salon salt salute same sample sand sane
sang sank sap sash sat satin sauce save savor saw say scale scam scan scar
scare scarf scatter scene scent schedule scheme scholar school science
scissor scold scoop scope score scorn scout scowl scrap scrape scratch scream
screen screw scribble script scrub sculpture sea seal search season seat
secede second secret section sector secure seed seek seem seep seer segment
seize seldom select sell seminar send senior sense sentence separate sequence
serene serial series serious serve session set settle seven severe sew sex
shack shade shadow shaft shake shall shame shampoo shape share shark sharp
shatter shave shawl shear shed sheep sheet shelf shell shelter sheriff shield
shift shine shingle shiny ship shire shirk shirt shiver shock shoe shoot shop
shore short shot should shoulder shout shove shovel show shower shred shrewd
shriek shrill shrimp shrine shrink shroud shrub shrug shuffle shun shut shy
sick side sigh sight sign signal silence silk silly silver similar simple
sin since sing single sink sip sir sire sister sit site six sixth size skate
sketch ski skill skim skin skip skirt skull sky slab slack slam slant slap
slash slate slave slay sled sleek sleep sleet slender slice slick slide
slight slim slime sling slink slip slit slogan slope slot sloth slow slug
slum slump slung slunk slurp slush sly smack small smart smash smear smell
smelt smile smirk smite smith smoke smooth smother smudge smug smuggle snack
snag snail snake snap snare snarl snatch sneak sneer sneeze snicker snide
sniff snip snipe snitch snoop snooze snore snorkel snort snout snow snug soak
soap soar sob sober soccer social sock soda sofa soft soggy soil solar sold
sole solid solo solve some son song soon soot soothe sorrow sort soul sound
soup sour source south sow space spade spain spam span spare spark sparrow
spawn speak spear special species speck speech speed spell spend sphere spice
spider spiel spill spin spine spiral spirit spit spite splash spleen splendid
split spoil spoke sponge spook spool spoon sport spot spout sprain sprawl
spray spread sprig spring sprint sprout spruce sprung spry spud spun spur spy
squad squall square squash squat squeak squeal squeeze squid squint squire
squirm squirt stab stable stack stadium staff stage stain stair stake stale
stalk stall stamp stand staple star stare stark start state static station
statue status stay steady steak steal steam steel steep steer stem step
stereo stern stew stick stiff still sting stink stint stir stitch stock
stomach stone stood stool stoop stop store storm story stove stow straight
strain strand strap straw stray streak stream street stress stretch strew
strict stride strife strike string strip strive stroke stroll strong struggle
strum strut stub stuck student studio study stuff stumble stump stun stunt
sturdy style suave subdue subject sublime submit substance suburb subway such
suck sudden suffer sugar suggest suit sum summary summer summit sun sunder
sung sunk sunset super supper supple supply support suppose supreme sure
surface surge surplus surprise surround survey survive suspect sustain swab
swagger swallow swamp swan swap swarm swat sway swear sweat sweep sweet swell
swept swift swim swindle swine swing swipe swirl swish switch swivel swollen
swoon swoop sword swore sworn swung symbol symptom synod syrup system tab
table tablet taboo tack tackle tactic tadpole tag tail tailor taint take tale
talent talk tall tame tan tang tango tank tap tape tar target tarnish tarot
tart task taste tatty taunt taut tavern tax taxi tea teach teak teal team
tear tease tech tedious teem teen teeter teeth tell temper temple tempt ten
tenant tend tense tension tent term terrace terrain terrible terror test text
than thank that thaw theater theft their theme then theory therapy there
thermal thick thief thigh thin thing think third thirst thorn thorough those
though thought thrash thread threat three thresh threw thrill thrive throat
throne throng throw thrust thud thumb thump thunder thus thwart thyme tick
ticket tide tidy tie tier tiger tight tile till tilt timber time timid tin
tinge tint tiny tip tire tissue title toast tobacco today toddle toe toffee
together toil token told toll tomato tomb tone tongue tonic tool tooth top
topic torch tore torment torn torso tortoise toss total touch tough tour tout
tow towel tower town toxic toy trace track trade trail train trait tramp
transfer transform transit translate transmit trap trash travel tray tread
treasure treat tree trek tremble trench trend trial tribe trick trigger trim
trio trip trite triumph troop trot trouble trout trove truce truck true truly
trump trunk trust truth try tub tube tuck tuesday tuft tug tuition tumble
tuna tune tunic tunnel turban turbine turbo turbulence turf turk turn turtle
tusk tutor tweak tweed tweet twice twig twilight twin twine twinkle twirl
twist twitch twitter two type typical ugly ulcer
`;

export const FOUR = [...new Set(FOUR_TEXT.split(/\s+/).filter((w) => /^[a-z]{4}$/.test(w)))].sort();
export const FOUR_SET = new Set(FOUR);

export const LETTER_VALUES = {};
for (let i = 0; i < 26; i++) LETTER_VALUES[String.fromCharCode(65 + i)] = i + 1;

export function letterValue(ch) {
  return LETTER_VALUES[ch.toUpperCase()] || 0;
}

export function isWord(word) {
  const w = String(word).toLowerCase();
  return w.length === 5 ? FIVE_SET.has(w) : FOUR_SET.has(w);
}

export function countDiff(a, b) {
  let d = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++;
  return d;
}
