export const journal = 'Bonsai'
export const sections = ['Origins','From seed to tree','Anatomy','The passing seasons','The art of bonsai','Growing & care','Resources']
export const refs = [
 ['Kew · Plants of the World Online','https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:927504-1'],
 ['NC State Extension · Acer palmatum','https://plants.ces.ncsu.edu/plants/acer-palmatum/'],
 ['Virginia Tech · Culture and Propagation of Japanese Maple','https://vtechworks.lib.vt.edu/bitstream/handle/10919/46539/Phillips.pdf?sequence=1#page=13'],
 ['RHS · Growing Japanese maples','https://www.rhs.org.uk/plants/acer/japanese-maples/growing-guide'],
 ['RHS · Planting in containers','https://www.rhs.org.uk/container-gardening/growing-plants-in-containers'],
 ['Bonsai Empire · Japanese maple','https://www.bonsaiempire.com/tree-species/deciduous/maple']
]
export const anatomy = [
 ['Blade','Follow the veins from the leaf stalk. They fan out from one point like fingers from a palm. This pattern is called palmate venation. Look for the smaller veins branching into each lobe.'],
 ['Bud','Look at the junction of the leaf stalk and twig. A bud in this angle can develop into a new shoot. Maples carry their leaves in opposite pairs.'],
 ['Fruit','Each winged half is a fruit called a samara. The seed sits in the swollen end. As the fruit falls, the wing makes it spin, giving moving air time to carry it away.']
]

// Each plate has a title, visible caption, image description and close-up note.
export const plates={
 growth:[
  ['Winged fruit','Each wing carries a seed in its thickened base.','Paired pink samaras with rounded seed chambers.','A period of moist cold can help break seed dormancy. Timing varies between seed lots.'],
  ['First root','The radicle pushes through the seed coat and anchors the plant.','A white root curls down from a brown seed.','Look for the pale root tip. The root starts taking up water before the first leaves open.'],
  ['Seedling','Two smooth seed leaves sit beneath the first lobed leaves.','Seedling with oval cotyledons, pointed true leaves and fine roots.','The lower pair are cotyledons. Compare their edges with the toothed leaves above.'],
  ['Sapling','Side shoots spread the canopy as roots explore more soil.','A young branching maple and its spreading roots in section.','New wood forms beneath the bark each year, thickening the trunk. Eventually the tree can flower and produce more winged fruit.']
 ],
 seasons:[
  ['Spring','Buds open into a loose canopy of tender leaves.','Pale new leaves and small red flowers.','Watch for late frost after the first leaves open. Young growth is particularly vulnerable.'],
  ['Summer','The leaves overlap, casting deeper shade.','A dense, dark green summer canopy.','Water evaporating through tiny pores in the leaves helps pull water up through the wood.'],
  ['Autumn','As chlorophyll breaks down, yellow pigments become visible.','Scarlet foliage with a few fallen leaves.','Some leaves also make red pigments called anthocyanins. Colour and timing vary with cultivar and climate.'],
  ['Winter','Bare twigs reveal the branching pattern and resting buds.','Leafless tree with fine branching twigs.','Look for pairs of buds above the scars left by fallen leaf stalks.']
 ],
 care:[
  ['Gather tools','Take a trowel, watering can and a pot just wider than the root ball.','A watering can, trowel and terracotta pot with a drainage hole.','Check that water can escape through the base. A much larger pot can stay wet for too long.'],
  ['Add compost','Spoon in free-draining, loam-based potting compost.','A trowel pours potting mix into the new pot.','Test the depth with the tree still in its nursery pot. Leave a little room below the rim for watering.'],
  ['Set the depth','Slip off the nursery pot. Keep the old soil line level with the new mix.','A cylindrical root ball lowered into a cutaway pot.','Fill the gaps around the roots, firm gently and keep the trunk clear of compost.'],
  ['Water in','Water slowly until the excess runs out. Let the pot drain.','Water falls around the base of the sapling and drains beneath the pot.','Set the tree in sheltered light shade, away from drying wind and strong afternoon sun.']
 ]
} as const
