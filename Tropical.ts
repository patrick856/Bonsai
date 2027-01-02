import type {Plant,Lesson} from './garden'
function leaf(id:string,title:string,figure:number,caption:string,intro:string,refs:number[],...passages:[string,string][]):Lesson{
 return {id,title,figure,caption,intro,refs,passages}
}

const shared=[
 ['Virginia Tech','Training pots',"https://ext.vt.edu/content/pubs_ext_vt_edu/en/426/426-601/426-601.html"],
 ['Bonsai Empire','Trunk development','https://www.bonsaiempire.com/basics/styling/trunk'],
 ['Bonsai Empire','Watering','https://www.bonsaiempire.com/basics/bonsai-care/watering'],
 ['Bonsai Empire','Root checks','https://www.bonsaiempire.com/basics/bonsai-care/repotting'],
 ['Bonsai Empire','Light pruning','https://www.bonsaiempire.com/basics/styling/pruning'],
 ['Iowa State','Seedling care','https://yardandgarden.extension.iastate.edu/how-to/how-successfully-start-seed-indoors'],
 ['Bonsai Empire','Feeding','https://www.bonsaiempire.com/basics/bonsai-care/fertilizing']
]
export const tropical:Plant[]=[
 {
  name:'Red Poinciana',latin:'Delonix regia',slug:'delonix-regia',plate:6,
  scope:'Grow a broad umbrella crown',
  study:'Photograph the tree from the same side each month. Mark the widest pair of branches. Is the crown spreading sideways or getting taller?',
  sources:[
   ['Oregon State','Royal poinciana','https://landscapeplants.oregonstate.edu/plants/delonix-regia'],
   ['Bonsai Empire','Flame tree','https://www.bonsaiempire.com/tree-species/flame-tree'],
   ['Sheffield’s','Seed depth','https://sheffields.com/seeds/Delonix/regia'],
   ['NC State','Dwarf poinciana','https://plants.ces.ncsu.edu/plants/caesalpinia-pulcherrima/common-name/dwarf-poinciana/'],...shared
  ],
  lessons:[
   leaf('identity','Is this your tree?',1,'Scarlet flowers and a finely divided leaf of royal poinciana.','Look for Delonix regia on the label. You may also see royal poinciana, flamboyant or flame tree.',[0,1,3],
    ['Follow a leaf','A single leaf divides twice. Little side stalks line the main stalk, and each carries rows of tiny leaflets. The whole spray can look like a branch.'],
    ['Check the name','Dwarf poinciana, Caesalpinia pulcherrima, is a different plant. If your label says that, these instructions may not suit it.'],
    ['Where to begin','With seeds, turn the page. With a young tree, start at “The first pot”. The flowering bonsai on the opening page is a design goal.']),
   leaf('seed','Start with the seed',2,'Long seeds and the first root emerging from one end.','Prepare a small pot with drainage holes, damp seed compost and a label. Start when you can keep the pot warm.',[1,2,9],
    ['Soak until plump','Soak dry seeds in lukewarm water for a few days. Check daily and sow each seed as it swells.'],
    ['Cover lightly','Cover with 6 mm of mix. Mist, let it drain and keep near 20°C.'],
    ['Look each morning','Keep the surface moist. Shoots may take three weeks. Remove any cover as shoots emerge and give bright light.']),
   leaf('planting','The first pot',3,'A slender seedling growing in a deep nursery pot.','Start with roots and leaves. You can spend several years building the trunk before the tree needs a shallow display pot.',[1,4,5,7],
    ['If it arrived in a pot','Check for open drainage holes. If water drains freely and roots have space, leave the tree there while you learn how quickly the soil dries.'],
    ['If roots fill the pot','Use a wider training pot with room for the roots and a coarse, free-draining bonsai mix. Keep the trunk base at the surface and water thoroughly.'],
    ['Choose its place','Give an established tree sun and shelter from wind. Keep it outdoors only while nights stay above 10°C. Protect it from sudden chills.']),
   leaf('watering','Water through the pot',4,'A fine stream wets the soil and excess water leaves through the base.','Check every morning. On hot, windy days check again in the afternoon. The soil decides whether you water once, twice or skip the day.',[1,4,6],
    ['Feel below the surface','For a growing bonsai, feel about 1 cm down. If the soil feels damp, wait. As it starts to dry, water before the entire root ball dries out.'],
    ['Wet all the roots','Use a fine stream across the soil until water drains out below. If it runs straight through dry patches, wait a few minutes and repeat slowly.'],
    ['When leaves fall','A resting tree uses much less water. Keep checking, but expect longer gaps between drinks.']),
   leaf('trunk','Let the trunk thicken',5,'A young tree extending freely in a training container.','A thin stem needs time and foliage to put on wood. During this stage, a shoot growing above your future outline can be useful.',[1,5,10],
    ['Leave room to grow','Let shoots lengthen. Photograph the same side monthly to see the base gradually widen.'],
    ['Feed active growth','Once established, use balanced liquid feed weekly or solid organic feed every four weeks. Follow the label.'],
    ['Pause if growth stops','Check light, warmth and moisture first. Skip feeding during winter rest.']),
   leaf('care','Build the umbrella',6,'A fork in a woody shoot and the fine foliage beyond it.','Once the trunk has the thickness you want, choose a front where you can see the trunk fork into wide, spreading branches.',[1,4,8],
    ['Find a real branch','Trace each stem back to the trunk. Treat the entire fern-like leaf as one leaf. Look for a woody shoot carrying several such leaves.'],
    ['Shorten one tip','On a vigorous tree in summer, find a soft shoot that rises above the outline. Pinch its growing tip, keeping leafy growth below. Leave the spreading sides to extend.'],
    ['Then wait','Watch for side buds to grow before trimming again. Skip this on a weak tree or a new seedling.']),
   leaf('workshop','Practise the outline',-1,'A wide crown with one shoot growing above the canopy.','In this drawing the trunk is already thick. The aim is to keep the crown wide while lowering the tallest shoot.',[0,1,4,8],
    ['Find the high point','Trace the dotted curve. One upright tip breaks the line. The two long outer branches give the crown its umbrella shape.'],
    ['Try the trim','The drawing removes only the tip above the small mark. The main fork stays intact.'],
    ['Watch the outline','Side shoots may fill the gap over time. This is one possible shape, not a prediction of how fast your tree will grow.']),
   leaf('repotting','Read the roots',7,'Fine roots wrapping around the outside of the soil.','A vigorous flame tree can fill its pot quickly. Inspect each year as growth is about to resume. It may need repotting every year or two.',[1,4,7],
    ['Check before moving','Check drainage holes. Gently slip out the root ball if it holds together. Still plenty of loose soil? Put it back.'],
    ['When roots circle densely','Move to a deeper pot with drainage holes and fresh coarse mix. Keep fine roots moist and avoid major cuts.'],
    ['Afterwards','Water well. Shelter from wind for several days. Check daily and wait for growth before shaping.']),
   leaf('winter','A bare tree in winter',8,'A leafless tree resting in a bright, protected position.','In a cooler season royal poinciana can shed its leaves. A bare crown alone does not tell you whether the roots need water.',[0,1,6],
    ['Watch the night forecast','Move the tree to a bright, sheltered indoor spot before nights reach 10°C. The bonsai guide suggests 10–20°C for winter protection. Avoid frost.'],
    ['Inspect the twigs','Check for groups of small bumps stuck to the stems. Scale insects can be a winter problem. Ask for identification if the bumps spread.'],
    ['Wait for fresh buds','Keep the pot draining and water by touch. When warmth and new growth return, check moisture more often.'])
  ]
 },
 {
  name:'Tamarind',latin:'Tamarindus indica',slug:'tamarindus-indica',plate:7,
  scope:'Shape a tree with a curved trunk',
  study:'Choose one leaf. Sketch it at noon, after sunset and again the next morning. Record soil moisture each time. Did the leaflets reopen without watering?',
  sources:[
   ['NParks','Tamarind','https://www.nparks.gov.sg/florafaunaweb/flora/3/1/3174'],
   ['Bonsai Empire','Tamarind care','https://www.bonsaiempire.com/tree-species/tamarind'],
   ['Sheffield’s','Seed depth','https://sheffields.com/seeds/Tamarindus/'],
   ['Winrock','Seed & roots','https://winrock.org/tamarindus-indica-a-widely-adapted-multipurpose-fruit-tree/'],...shared
  ],
  lessons:[
   leaf('identity','One leaf, many leaflets',1,'One compound leaf and a ripe tamarind pod.','Look for Tamarindus indica on the label. The curved brown pod is easy to recognise, but a young tree may have only leaves.',[0,1],
    ['Trace the centre line','One slender stalk carries two rows of small, rounded leaflets. Together they form one leaf. A branch carries several of these leaves.'],
    ['Notice the trunk','The small leaflets and rugged bark of older trees suit a miniature, rounded crown. Aim for a healthy trunk and branches first. Fruit is a bonus.'],
    ['Where to begin','With a young plant, skip the seed instructions and start at “Protect the first root”.']),
   leaf('seed','From pod to seedling',2,'Glossy tamarind seeds and the first root.','Use clean seeds from a fresh, ripe pod or a seed supplier. Prepare a draining nursery pot before soaking them.',[2,3,9],
    ['Soak overnight','Soak in warm water overnight. Prepare one pot per seed to keep roots separate.'],
    ['Sow and drain','Plant 2.5 cm deep in damp seed mix. Water, drain and keep warm. Check daily and mist as the surface dries.'],
    ['Wait for a shoot','Expect shoots in 7–10 days, sometimes longer. Give seedlings bright shade.']),
   leaf('planting','Protect the first root',3,'A young tamarind in a nursery pot with space below the stem.','Tamarind develops a long main root early. Start in a nursery pot deep enough for it to grow downwards. Save the shallow bowl for later.',[1,3,4],
    ['Keep the roots together','Leave it in place if roots have room and water drains freely. When moving it, keep soil around the roots moist and intact.'],
    ['Increase light gradually','Give shade until about 30 cm tall. Gradually introduce sun, sheltering from intense midday heat.'],
    ['Watch cool nights','Aim for 15–29°C. Move indoors to bright light before nights drop below 15°C.']),
   leaf('watering','When to water',4,'Water soaking into the root ball and draining from the pot.','Check every morning and again on hot afternoons. A small pot may dry in a day. If the soil is still damp, check later instead of watering on a timer.',[1,6,9],
    ['For a seedling','Keep the small root area lightly moist. Water gently when the surface begins to dry. Never leave the pot standing in water.'],
    ['For a rooted tree','In a deep pot, feel the top 2.5 cm. Water when dry. In a shallow bonsai pot, check about 1 cm down so the entire root ball never dries out.'],
    ['Know when to stop','Wet the whole surface until water drains underneath. If leaves fold at dusk, check again in daylight before assuming thirst.']),
   leaf('trunk','Build a taper',5,'A leafy young tamarind extending freely in a training pot.','A trunk that is wide at the base and narrower near the top has taper. Give a young tree room to grow before shortening its branches.',[1,4,5,10],
    ['Pick a viewing side','Turn the pot until you see the trunk from soil to tip. Photograph that side monthly.'],
    ['Let the top extend','Let shoots grow in a roomy pot. Thickening takes years. Leave new tips intact.'],
    ['Feed while growing','Apply balanced soluble feed every 2–4 weeks at label strength. Pause during winter rest or illness.']),
   leaf('care','Choose a branch line',6,'A leafy fork and a pair of pruning shears.','On a strong, established tree, look for a low branch that follows the curve of the trunk out into open space.',[1,4,8],
    ['Follow the wood','Follow the woody twig. Cutting the stalk of a leaf removes only that leaf.'],
    ['Keep a leafy side shoot','Find a fork with a leafy shoot pointing outwards. If the other tip is too long, use sharp shears to cut it just beyond the fork.'],
    ['Give it time','Keep the side shoot. Wait for vigorous growth before trimming again. Avoid cutting into bare wood.']),
   leaf('workshop','Practise a curved branch',-1,'An outward side shoot changes the direction of a branch.','Try this on the drawing first. The lower branch has a long straight tip and a smaller side shoot that bends upwards.',[1,4,8],
    ['Find the fork','Trace the lower branch towards the right. The small shoot pointing upwards is the one to keep.'],
    ['Shorten the tip','The cut leaves the upward shoot attached. It now forms the end of the branch. The trunk stays untouched.'],
    ['Follow new growth','The drawing shows how the side shoot could lengthen. Let it grow before deciding whether another trim is useful.']),
   leaf('repotting','A crowded pot',7,'A root ball with fine roots curving around its edge.','Inspect each spring before growth starts, or sooner if drainage slows. Trained trees often need repotting every 2–3 years.',[1,3,4,7],
    ['Check for crowding','Check drainage holes. If the root ball holds together, slide it out gently. Look for a dense mat of circling roots.'],
    ['Move without stripping','Keep roots moist with soil attached. Choose a pot that fits without cutting thick roots. Add free-draining bonsai mix.'],
    ['After the move','Water well. Shelter for several days and check moisture daily. Shape only after strong growth resumes.']),
   leaf('leaves','Why leaves fold at night',8,'Open leaflets beside a folded tamarind leaf.','A healthy tamarind can fold its leaflets overnight. Compare the same leaf after sunset and again in daylight.',[1,6],
    ['If it opens in the morning','This is normal movement. Keep using the soil test to decide when to water.'],
    ['If it stays limp','Feel the soil first. If dry, water thoroughly. If wet, check drainage and look for a recent cold night or draught. Avoid repeated soaking.'],
    ['If more leaves decline','Check new tips and leaf undersides for insects, bumps or fine webbing. Photograph what you find. Ask a local grower to identify the problem before treating it.'])
  ]
 }
]
