// Vocabulary sets: word pairs, ready-made phrases, slang, close meanings and words for jobs.
// Word pairs: pair | wrong first words | example
K.pairSets = [
["make", `make a decision | do / give | I need to make a decision today.
make a mistake | do / take | Don't be afraid to make a mistake.
make friends | do / get | It's easy to make friends here.
make a phone call | do / put | I have to make a phone call.
make an effort | do / give | Please make an effort to come.
make a noise | do / say | Don't make a noise, the baby is asleep.
make a promise | do / say | Don't make a promise if you can't keep it.
make money | do / build | He wants to make money online.
make the bed | build / put | I make the bed every morning.
make a plan | do / take | Let's make a plan for Sunday.`],
["do", `do homework | make / play | I do homework after dinner.
do the dishes | put / play | Can you do the dishes tonight?
do the laundry | make / put | I do the laundry on Sundays.
do someone a favour | make / give | Could you do me a favour? | do me a favour
do business | make / take | We do business with many shops.
do your best | make / take | Just do your best.
do exercise | make / take | I do exercise three times a week.
do the shopping | make / go | Who will do the shopping?`],
["take", `take a photo | click / make | Can you take a photo of us?
take a break | make / do | Let's take a break.
take a shower | do / make | I take a shower before work.
take a seat | make / do | Please take a seat.
take medicine | eat / drink | Take medicine after food.
take notes | do / catch | I take notes in every class.
take care | make / do | Take care of yourself.
take part | make / do | I want to take part in the race.
take time | make / do | Good things take time.
take a chance | make / do | Sometimes you must take a chance.`],
["have and give", `have breakfast | do / give | We have breakfast at eight.
have a good time | make / do | I hope you have a good time.
have a look | do / make | Can I have a look?
have fun | make / do | Have fun at the party!
have a problem | make / do | We have a problem with the car.
give a speech | tell / do | I have to give a speech tomorrow.
give advice | do / say | She likes to give advice.
give an example | tell / do | Could you give an example?`],
["keep, pay, catch and others", `keep a secret | hold / save | Can you keep a secret?
keep quiet | hold / put | Please keep quiet in the library.
keep in touch | hold / put | Let's keep in touch.
pay attention | do / make | Please pay attention.
pay a bill | give / do | I have to pay a bill today.
catch a bus | hold / pull | I have to catch a bus at six.
catch a cold | hold / pull | You'll catch a cold in this rain.
save time | keep / store | The new road will save time.
break a promise | cut / open | Never break a promise.
tell the truth | say / talk | Please tell the truth.
tell a story | say / speak | Grandma will tell a story.
ask a question | do / make | May I ask a question?`],
["describing words", `heavy rain | strong / big | There was heavy rain last night.
heavy traffic | strong / fat | We got stuck in heavy traffic.
strong tea | heavy / hard | I like strong tea.
strong wind | thick / fat | A strong wind is blowing.
fast food | quick / rapid | Don't eat too much fast food.
a quick meal | fast / rapid | We had a quick meal and left.
a high price | tall / long | They asked a high price for it.
a tall building | long / deep | It's a tall building with ten floors.
a big mistake | heavy / strong | That was a big mistake.
a bad headache | wrong / poor | I have a bad headache.
a deep sleep | low / tall | He was in a deep sleep.
a deep breath | low / tall | Take a deep breath.
a close friend | near / tight | Meera is a close friend.
a loud noise | heavy / tall | I heard a loud noise.
a serious illness | strong / heavy | She had a serious illness.
broken English | cracked / torn | He speaks broken English, but people understand him.`]
].map(([en, t]) => ({ en, list: t.split("\n").map(l => { const [term, wrong, ex, key] = l.split(" | "); return { term, wrong: wrong.split(" / "), ex, key }; }) }));

// Sets: phrase or word | meaning or use | example
const setList = t => t.split("\n").map(l => { const [term, mean, ex] = l.split(" | "); return { term, mean, ex }; });
K.sets = [
{ id: "ready", en: "Ready-made phrases", about: "As far as I know, To be honest, It depends", tip: "Learn each phrase as one piece. While you say it, your mind gets time to build the rest.", list: setList(`As far as I know | you are not completely sure | As far as I know, the office is open today.
To be honest | to say what you really think | To be honest, I didn't like the film.
In my opinion | to give your view | In my opinion, we should wait.
It depends | the answer can change | It depends on the weather.
If I'm not mistaken | you think you are right | If I'm not mistaken, we met last year.
To tell you the truth | to admit something | To tell you the truth, I forgot.
On the other hand | to show the other side | It's cheap. On the other hand, it's old.
By the way | to add a new topic | By the way, did you call Mum?
As I was saying | to go back to your point | As I was saying, we need more time.
What I mean is | to explain again | What I mean is, we can't do it today.
The thing is | to introduce a problem | The thing is, I don't have enough money.
At the end of the day | to say what matters most | At the end of the day, it's your life.
In that case | because of that | In that case, let's go tomorrow.
Just in case | to be safe | Take a jacket, just in case.
As soon as possible | very quickly | Please reply as soon as possible.
Sooner or later | it will happen one day | Sooner or later, he will find out.
More or less | almost; about | The work is more or less finished.
So far, so good | everything is fine until now | How's the job? So far, so good.
It's not worth it | the result is too small for the effort | Don't argue with him. It's not worth it.
I'm looking forward to it | you are happy about a coming thing | The trip is on Friday. I'm looking forward to it.
It slipped my mind | you forgot | Sorry, it slipped my mind.
I couldn't help it | you were not able to stop yourself | I laughed. I couldn't help it.
Take your time | don't hurry | Take your time, there's no rush.
Never mind | it isn't important | Never mind, I'll do it myself.
That reminds me | something makes you remember | That reminds me, I need to buy milk.
It's up to you | you decide | Tea or coffee? It's up to you.
I see your point | you understand the other view | I see your point, but I don't agree.
Let me put it this way | to say it more clearly | Let me put it this way: we have two days.
In the long run | after a long time | In the long run, walking is good for you.
From my point of view | the way you see it | From my point of view, the plan is good.
For the time being | only for now | I'm staying with my uncle for the time being.
Long story short | to skip the details | Long story short, we missed the train.
You have a point | the other person is partly right | You have a point, it is late.
I'm not sure, but | to give a careful answer | I'm not sure, but I think it's closed.
Correct me if I'm wrong | to check a fact politely | Correct me if I'm wrong, but it starts at six.
Speaking of | to move to a linked topic | Speaking of food, are you hungry?`) },
{ id: "slang", en: "Slang and very casual words", about: "chill, broke, no big deal, my bad", tip: "Learn these to understand films and friends. Don't use them in interviews, in offices or with elders.", list: setList(`cool | good; OK | Your new bike is cool.
awesome | very good | The concert was awesome.
chill | to relax | Let's chill at home tonight.
hang out | to spend time together | Do you want to hang out on Sunday?
broke | with no money | I can't come, I'm broke.
my bad | sorry, my mistake | My bad, I forgot to call.
no big deal | it isn't important | You're ten minutes late. No big deal.
no worries | it's OK; you're welcome | Thanks! No worries.
what's up? | how are you; what is happening | Hey, what's up?
gotcha | I understand | At six at the gate? Gotcha.
dude | a friendly word for a man or friend | Dude, where are you?
guys | everybody in a group | Hi guys, sorry I'm late.
kids | children | The kids are playing outside.
buck | a dollar; money | It costs ten bucks. One buck is a dollar.
grab a bite | to eat something quickly | Let's grab a bite before the film.
crash | to sleep because you are very tired | I'm so tired, I'm going to crash.
binge | to do too much of something, like watching a show | We binge a new show every weekend.
hit the road | to leave; to start a journey | It's late. Let's hit the road.
freak out | to become very scared or upset | Don't freak out, but there's a spider.
hooked | liking something so much that you can't stop | I watched one episode and I was hooked.
a rip-off | something that costs too much | Fifty rupees for water? What a rip-off!
lame | boring or weak | That was a lame excuse.
fishy | strange; probably not honest | This message looks fishy.
screw up | to make a bad mistake | Sorry, I didn't want to screw up your plan.
ghost | to suddenly stop answering someone | We talked for a week, and then he decided to ghost me.
sick | very good, said by young people | That jump was sick!
legit | real; honest | Is this website legit?
FOMO | the fear of missing something fun | I went to the party because of FOMO.
LOL | laughing, used in messages | LOL, that's so funny.
BRB | be right back, used in messages | BRB, someone is at the door.
ASAP | as soon as possible | Call me ASAP.
yeah | yes | Yeah, I'm coming.
nope | no | Nope, I haven't seen it.
yummy | very tasty | These momos are yummy.
bossy | always telling others what to do | My sister is so bossy.
couch potato | a lazy person who watches a lot of TV | On Sundays, I'm a couch potato.`) }
];

// Close meanings: word > others with a note and an example
K.close = `big > large | a little more formal | They have a large family.
big > huge | very big | A huge tree fell on the road.
big > enormous | very, very big | The hotel is enormous.
small > little | small, and often sweet | What a cute little dog!
small > tiny | very small | She lives in a tiny room.
good > great | very good | We had a great time.
good > excellent | very good quality | The food was excellent.
good > wonderful | giving you joy | What a wonderful view!
bad > awful | very bad | The smell was awful.
bad > terrible | very bad | I had a terrible night.
happy > glad | pleased about one thing | I'm glad you came.
happy > cheerful | happy and smiling | She's a cheerful girl.
happy > delighted | very happy, a little formal | I'm delighted to meet you.
sad > unhappy | not happy for some time | He was unhappy in his job.
sad > upset | sad and hurt about something | She was upset by his words.
sad > miserable | very sad | I felt miserable in the hostel.
angry > annoyed | a little angry | I was annoyed by the noise.
angry > furious | very angry | My father was furious.
tired > sleepy | needing sleep | I get sleepy after lunch.
tired > exhausted | very tired | We were exhausted after the trek.
beautiful > pretty | nice to look at | That's a pretty dress.
beautiful > lovely | beautiful and pleasant | What a lovely garden!
beautiful > stunning | very beautiful | You look stunning.
clever > smart | quick to understand | He's a smart boy.
clever > intelligent | able to learn and think well | She's an intelligent student.
clever > brilliant | very clever | He's a brilliant doctor.
fast > quick | taking little time | Can I ask a quick question?
fast > rapid | formal, for changes | The town has seen rapid growth.
old > elderly | a polite word for old people | An elderly man sat next to me.
old > ancient | thousands of years old | This is an ancient temple.
rich > wealthy | more formal | She comes from a wealthy family.
rich > well off | having enough to live well | They're quite well off.
say > tell | needs a person after it | Tell me your name.
say > mention | to say a little about | Did he mention my name?
say > whisper | to say very softly | Don't whisper in class.
look > stare | to look for a long time | It's rude to stare.
look > watch | to look at something that moves | We watch cricket together.
look > notice | to see and understand | Did you notice her new shoes?
walk > stroll | to walk slowly for fun | We like to stroll by the lake.
walk > march | to walk like a soldier | The soldiers march every morning.
walk > wander | to walk with no plan | I love to wander in old markets.
think > consider | to think carefully before deciding | I will consider your offer.
think > guess | to think without being sure | I guess he's at home.
think > imagine | to make a picture in the mind | Imagine a house by the sea.
start > begin | the same, a little more formal | Let's begin the lesson.
start > launch | to start a product or a big plan | They will launch the app in May.
end > finish | to complete a job | Finish your homework first.
end > complete | to finish every part | Please complete this form.
help > support | to help for a long time | My family always support me.
help > assist | formal | How may I assist you?
buy > get | the usual word in speech | I need to get some milk.
buy > purchase | formal | Keep the bill of your purchase.
need > require | formal | This job will require a lot of travel.
ask > request | to ask politely, formal | We request you to be on time.
ask > enquire | to ask for information, formal | I'd like to enquire about a room.
important > main | more important than the others | That's the main reason.
important > essential | you can't do without it | Water is essential for life.
difficult > hard | the usual word in speech | It was a hard exam.
difficult > tricky | with a hidden difficulty | That's a tricky question.
easy > simple | not complicated | It's a simple plan.
easy > effortless | needing no work | She makes dancing look effortless.
scared > afraid | feeling fear | I'm afraid of snakes.
scared > nervous | worried before something | I'm nervous about the interview.
scared > terrified | very scared | She's terrified of heights.
funny > amusing | a little funny | He told an amusing story.
funny > hilarious | very, very funny | That video is hilarious.
strange > odd | a little strange | That's odd. The door is open.
strange > weird | very strange, informal | I had a weird dream.`.split("\n").map(l => { const [a, rest] = l.split(" > "), [term, mean, ex] = rest.split(" | "); return { word: a, term, mean, ex }; });

// Words for a job or a subject
K.jobs = [
["hotel", "Hotel and tourism", `check-in | the time or place where guests arrive and sign | Check-in is at twelve.
reservation | a booking | Do you have a reservation?
vacancy | a free room | Sorry, we have no vacancy tonight.
housekeeping | the team that cleans the rooms | I'll send housekeeping to your room.
amenities | useful things in a hotel, like Wi-Fi and a gym | Our amenities include a gym and a garden.
itinerary | the plan of a trip | Here is your itinerary for three days.
sightseeing | visiting famous places | We can arrange sightseeing by taxi.
complimentary | free, given by the hotel | Breakfast is complimentary.
off-season | the quiet time with few tourists | Rooms are cheaper in the off-season.
porter | a person who carries bags | The porter will bring your bags.
occupancy | how many rooms are full | Our occupancy is ninety percent in May.
refund | money given back | You will get a full refund.`],
["sales", "Shop and sales", `stock | the goods in a shop | We don't have it in stock.
wholesale | selling many things at a low price to shops | We buy at wholesale prices.
retail | selling to normal customers | The retail price is five hundred.
margin | the profit on each thing you sell | Our margin on tea is small.
invoice | a paper asking for payment | I'll email you the invoice.
supplier | a company that sells goods to you | Our supplier is in Ludhiana.
warranty | a promise to repair for free | It has a one-year warranty.
target | the amount you must sell | We reached our target this month.
lead | a person who may buy | I got a new lead yesterday.
follow up | to contact someone again | I will follow up next week.
bulk | a large quantity | We give a discount on bulk orders.
turnover | the total money a business takes in | Our yearly turnover has doubled.`],
["office", "Office and admin", `deadline | the last time to finish | The deadline is Friday.
minutes | the written notes of a meeting | Who will write the minutes?
attachment | a file sent with an email | Please see the attachment.
colleague | a person you work with | My colleague will help you.
approval | permission from a senior | I need my manager's approval.
payroll | the list of workers and their pay | She handles payroll.
recruit | to find and hire people | We want to recruit two drivers.
probation | a test period in a new job | My probation is six months.
appraisal | a talk about how well you work | My appraisal is in April.
workload | the amount of work you have | My workload is heavy this week.
resign | to leave a job | He decided to resign.
overtime | extra working hours | I worked overtime last week.`],
["computer", "Computers and IT", `browser | a program for opening websites | Which browser do you use?
bug | a mistake in a program | We found a bug in the app.
backup | a safe copy of files | Take a backup every week.
server | a big computer that serves others | The server is down.
password | a secret word to log in | I forgot my password.
upload | to send a file to the internet | Please upload your photo.
database | information kept in order on a computer | The names are in the database.
device | a phone, laptop or other machine | Log in from another device.
update | a newer version | Install the latest update.
developer | a person who writes programs | My cousin is a web developer.
crash | to stop working suddenly | Why does the app crash?
user-friendly | easy to use | The new design is user-friendly.`],
["teaching", "School and teaching", `syllabus | the list of topics to study | We finished the syllabus in March.
assignment | work given to students | Submit your assignment on Monday.
attendance | who is present | The teacher takes attendance first.
revise | to study again before an exam | I need to revise three chapters.
term | a part of the school year | The first term ends in September.
blackboard | the dark board a teacher writes on | Copy it from the blackboard.
handout | a paper given to the class | Take one handout each.
pupil | a school student | Every pupil has a book.
grade | a mark such as A or B | She got a good grade.
curriculum | everything a school teaches | English is part of the curriculum.
tuition | extra lessons or teaching fees | He gives maths tuition at home.
extracurricular | done outside lessons, like sport | Dance is an extracurricular activity.`],
["health", "Health and hospital", `patient | a person being treated | The patient is resting.
prescription | a doctor's note for medicine | Show me your prescription.
dose | the amount of medicine to take | Don't miss a dose.
symptoms | signs of an illness | What are your symptoms?
ward | a big room with beds in a hospital | He is in ward number four.
blood pressure | how hard the blood pushes | Your blood pressure is normal.
infection | an illness caused by germs | The cut has an infection.
surgeon | a doctor who operates | The surgeon spoke to the family.
first aid | quick help before the doctor comes | Do you know first aid?
discharge | to allow a patient to go home | They will discharge him today.
side effect | an unwanted result of medicine | Sleepiness is a side effect.
check-up | a general medical test | I go for a check-up every year.`],
["farming", "Farming and orchards", `harvest | to collect the crop | We harvest apples in September.
crop | plants grown for food | Rain damaged the crop.
irrigation | bringing water to fields | We need better irrigation.
fertiliser | food for plants | Use less chemical fertiliser.
pesticide | a chemical that kills insects | Wash off the pesticide.
seedling | a very young plant | Plant each seedling with care.
prune | to cut branches so that a tree grows well | We prune the apple trees in winter.
yield | the amount a farm produces | The yield was good this year.
livestock | farm animals | They keep livestock behind the house.
greenhouse | a plastic or glass house for plants | Tomatoes grow in the greenhouse.
hail | balls of ice from the sky | The hail broke many branches.
orchard | land with fruit trees | Our orchard has fifty trees.`],
["driving", "Driving and transport", `fare | the price of a journey | The fare is forty rupees.
steep | going up sharply | Be careful, the road is steep.
bend | a turn in the road | Slow down before the bend.
overtake | to pass another vehicle | Don't overtake on a hill.
puncture | a hole in a tyre | We had a puncture on the way.
brake | the part that stops a vehicle | Press the brake gently.
landslide | rocks and mud falling on a road | A landslide blocked the road.
diversion | a different road when one is closed | Take the diversion on the left.
mileage | how far a vehicle goes on one litre | What mileage does it give?
spare tyre | an extra tyre | Is there a spare tyre?
toll | money paid to use a road | We paid the toll at Parwanoo.
seat belt | a strap that keeps you safe | Please wear your seat belt.`],
["money", "Banking and accounts", `balance | the money in an account | My balance is low.
deposit | to put money in | I want to deposit some cash.
withdraw | to take money out | You can withdraw money here.
statement | a list of payments in an account | I need a bank statement.
interest | extra money paid on a loan | The interest is nine percent.
instalment | one of many small payments | I pay each instalment on the fifth.
audit | an official check of accounts | The audit starts on Monday.
expenses | money spent | Write down your expenses.
income | money received | What is your yearly income?
tax return | a form about your income and tax | I must file my tax return.
receipt | a paper that shows you paid | Keep the receipt.
transaction | one payment in or out | The transaction failed.`],
["building", "Building and repairs", `blueprint | a drawing of a building plan | The blueprint shows four rooms.
foundation | the base of a building | The foundation is ready.
contractor | a person who does building work for you | The contractor wants an advance.
site | the place where building happens | Wear a helmet on the site.
wiring | the electric wires in a house | The wiring is very old.
leak | a hole that lets water out | There is a leak in the roof.
pipe | a long tube for water | The pipe is broken.
drill | a tool that makes holes | Can I use your drill?
plaster | a smooth cover for walls | The plaster is still wet.
beam | a long strong piece that holds a roof | The beam is made of steel.
measure | to find the size | Measure the wall first.
estimate | the likely cost | Give me an estimate for the work.`]
].map(([id, en, t]) => ({ id: "job-" + id, en, about: setList(t).slice(0, 4).map(x => x.term).join(", "), tip: "Learn the words you need at work, and say one true sentence with each.", job: 1, list: setList(t) }));
K.sets.push(...K.jobs);
delete K.jobs;

K.idioms.push(...setList(`get the hang of it | learn how to do something | Driving was hard, but I got the hang of it.
better late than never | it is good that it happened, even late | He paid me today. Better late than never.
keep an eye on | watch carefully | Please keep an eye on my bag.
take it with a pinch of salt | don't believe it completely | He talks a lot. Take it with a pinch of salt.
on the same page | agreeing | Let's talk first, so we're on the same page.
kill two birds with one stone | do two things with one action | I'll walk to work and kill two birds with one stone.
out of the blue | suddenly, with no warning | She called me out of the blue.
bite off more than you can chew | take on too much | Two jobs? Don't bite off more than you can chew.
the last straw | the final problem that makes you stop | He lied again, and that was the last straw.
a blessing in disguise | a bad thing that turns out good | Losing that job was a blessing in disguise.
cut corners | do a job badly to save time or money | Don't cut corners on safety.
burn the midnight oil | work or study late at night | I'm burning the midnight oil before the exam.
let sleeping dogs lie | don't bring up an old problem | Don't ask him about it. Let sleeping dogs lie.
have butterflies in your stomach | be nervous | I have butterflies in my stomach before every speech.
speak of the devil | the person you talked about has just come | Speak of the devil! We were talking about you.
it takes two to tango | both people are responsible | Don't blame only her. It takes two to tango.
pull someone's leg | joke with someone | Relax, I'm only pulling your leg.
go the extra mile | do more than you have to | Good hotels go the extra mile.
back to square one | start again from the beginning | The plan failed. We're back to square one.
learn by heart | remember every word | I learned the poem by heart.`).filter(x => !K.idioms.some(y => y[0].replace(/^(be|a|the) /, "") === x.term.replace(/^(be|a|the) /, ""))).map(x => [x.term, x.mean, x.ex]));
