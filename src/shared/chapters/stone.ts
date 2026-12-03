import type { ElementDef, ElementText, Lang } from '../types';

// Chapter 3: from the first human to the first village. No metals yet.
type T = Record<Lang, ElementText>;
const el = (id: string, cat: string, emoji: string, recipes: [string, string][], t: T, key = false): ElementDef =>
  ({ id, cat, emoji, recipes, t, ...(key ? { key: true } : {}) });

export const STONE: ElementDef[] = [
  // ---------- tools ----------
  el('tool', 'tools', '🪨', [['human', 'stone']], {
    bg: { n: 'Каменно сечиво', f: 'Най-старите каменни сечива са на около 3,3 милиона години. По-стари са дори от нашия вид.', h: 'Човек, който е взел камък и го е наточил.' },
    en: { n: 'Stone tool', f: 'The oldest stone tools are about 3.3 million years old. They are even older than our own species.', h: 'A human who took a stone and made it sharp.' },
    de: { n: 'Steinwerkzeug', f: 'Die ältesten Steinwerkzeuge sind etwa 3,3 Millionen Jahre alt. Sie sind sogar älter als unsere eigene Art.', h: 'Ein Mensch, der einen Stein genommen und scharf gemacht hat.' },
  }),
  el('stick', 'tools', '🪵', [['human', 'tree'], ['tree', 'wind']], {
    bg: { n: 'Тояга', f: 'Пръчката може би е първото сечиво изобщо. Но дървото гние и почти не се запазва, затова не знаем колко е стара.', h: 'Клон, който някой е откършил от дървото.' },
    en: { n: 'Stick', f: 'A stick may well be the very first tool. But wood rots and is hardly ever preserved, so we do not know how old it is.', h: 'A branch someone broke off a tree.' },
    de: { n: 'Stock', f: 'Ein Stock ist vielleicht das allererste Werkzeug. Doch Holz verrottet und bleibt kaum erhalten, darum wissen wir nicht, wie alt er ist.', h: 'Ein Ast, den jemand vom Baum abgebrochen hat.' },
  }),
  el('spear', 'tools', '🗡️', [['stick', 'stone']], {
    bg: { n: 'Копие', f: 'В Германия са намерени дървени копия, стари стотици хиляди години. С тях са ловували диви коне.', h: 'Тояга с остър камък на върха.' },
    en: { n: 'Spear', f: 'Wooden spears hundreds of thousands of years old have been found in Germany. They were used to hunt wild horses.', h: 'A stick with a sharp stone on the tip.' },
    de: { n: 'Speer', f: 'In Deutschland wurden hölzerne Speere gefunden, die Hunderttausende Jahre alt sind. Mit ihnen wurden Wildpferde gejagt.', h: 'Ein Stock mit einem spitzen Stein an der Spitze.' },
  }),
  el('axe', 'tools', '🪓', [['tool', 'stick']], {
    bg: { n: 'Брадва', f: 'Първата брадва е просто камък, държан в ръка. Дръжката идва стотици хиляди години по-късно и прави удара много по-силен.', h: 'Каменно сечиво с дървена дръжка.' },
    en: { n: 'Axe', f: 'The first axe was simply a stone held in the hand. The handle came hundreds of thousands of years later and made each blow much stronger.', h: 'A stone tool with a wooden handle.' },
    de: { n: 'Axt', f: 'Die erste Axt war einfach ein Stein in der Hand. Der Stiel kam Hunderttausende Jahre später und machte jeden Schlag viel stärker.', h: 'Ein Steinwerkzeug mit einem Holzstiel.' },
  }),
  el('torch', 'tools', '🔥', [['stick', 'fire']], {
    bg: { n: 'Факла', f: 'Пещерните художници са рисували на светлината на факли и на каменни лампи с животинска мас.', h: 'Тояга, която гори в единия край.' },
    en: { n: 'Torch', f: 'Cave painters worked by the light of torches and of stone lamps burning animal fat.', h: 'A stick that burns at one end.' },
    de: { n: 'Fackel', f: 'Höhlenmaler arbeiteten im Licht von Fackeln und von Steinlampen, in denen Tierfett brannte.', h: 'Ein Stock, der an einem Ende brennt.' },
  }),
  el('needle', 'tools', '🪡', [['bone', 'stone']], {
    bg: { n: 'Игла', f: 'Най-старите костени игли са на около 50 000 години. С тях хората шият дрехи, които наистина топлят.', h: 'Кост, изтъркана на камък, докато стане тънка и остра.' },
    en: { n: 'Needle', f: 'The oldest bone needles are about 50,000 years old. With them people sewed clothes that really kept them warm.', h: 'A bone rubbed on a stone until it is thin and sharp.' },
    de: { n: 'Nadel', f: 'Die ältesten Knochennadeln sind etwa 50.000 Jahre alt. Mit ihnen nähten Menschen Kleidung, die wirklich wärmte.', h: 'Ein Knochen, an einem Stein geschliffen, bis er dünn und spitz ist.' },
  }),
  el('rope', 'tools', '🪢', [['grass', 'grass']], {
    bg: { n: 'Въже', f: 'Най-старото парче връв е усукано от неандерталец преди около 50 000 години от кора на дърво.', h: 'Много стръкчета, усукани заедно.' },
    en: { n: 'Rope', f: 'The oldest piece of string was twisted by a Neanderthal about 50,000 years ago from tree bark.', h: 'Lots of blades twisted together.' },
    de: { n: 'Seil', f: 'Das älteste Stück Schnur wurde vor etwa 50.000 Jahren von einem Neandertaler aus Baumrinde gedreht.', h: 'Viele Halme, zusammengedreht.' },
  }),
  el('bow', 'tools', '🏹', [['stick', 'rope']], {
    bg: { n: 'Лък и стрела', f: 'Каменни върхове на стрели на около 64 000 години са намерени в Южна Африка.', h: 'Тояга, огъната с въже.' },
    en: { n: 'Bow and arrow', f: 'Stone arrowheads about 64,000 years old have been found in South Africa.', h: 'A stick bent with a rope.' },
    de: { n: 'Pfeil und Bogen', f: 'Steinerne Pfeilspitzen, etwa 64.000 Jahre alt, wurden in Südafrika gefunden.', h: 'Ein Stock, mit einem Seil gebogen.' },
  }),
  el('net', 'tools', '🥅', [['rope', 'rope'], ['rope', 'fish']], {
    bg: { n: 'Мрежа', f: 'Мрежите от растителни влакна отдавна са изгнили, но каменните тежести, които са ги държали под водата, са оцелели.', h: 'Много въжета, вързани на квадратчета.' },
    en: { n: 'Net', f: 'Nets made of plant fibres rotted away long ago, but the stone weights that held them under water survived.', h: 'Lots of ropes knotted into squares.' },
    de: { n: 'Netz', f: 'Netze aus Pflanzenfasern sind längst verrottet, aber die Steingewichte, die sie unter Wasser hielten, sind erhalten.', h: 'Viele Seile, zu Quadraten geknotet.' },
  }),
  el('harpoon', 'tools', '🔱', [['spear', 'fish']], {
    bg: { n: 'Харпун', f: 'Костени харпуни на около 90 000 години са намерени край река в Конго. С тях са ловили огромни сомове.', h: 'Копие за риба, със зъбци, за да не се изплъзне.' },
    en: { n: 'Harpoon', f: 'Bone harpoons about 90,000 years old were found by a river in Congo. They were used to catch huge catfish.', h: 'A spear for fish, with barbs so it does not slip off.' },
    de: { n: 'Harpune', f: 'Knochenharpunen, etwa 90.000 Jahre alt, wurden an einem Fluss im Kongo gefunden. Mit ihnen fing man riesige Welse.', h: 'Ein Speer für Fische, mit Widerhaken, damit nichts abrutscht.' },
  }),
  el('hoe', 'tools', '⛏️', [['tool', 'soil'], ['stick', 'soil']], {
    bg: { n: 'Мотика', f: 'Първите земеделци са копали с мотики от камък, кост или рог. Ралото, теглено от волове, идва хиляди години по-късно.', h: 'Сечиво, с което се копае пръст.' },
    en: { n: 'Hoe', f: 'The first farmers dug with hoes of stone, bone or antler. The plough pulled by oxen came thousands of years later.', h: 'A tool for digging the soil.' },
    de: { n: 'Hacke', f: 'Die ersten Bauern gruben mit Hacken aus Stein, Knochen oder Geweih. Der von Ochsen gezogene Pflug kam Tausende Jahre später.', h: 'Ein Werkzeug, mit dem man Erde umgräbt.' },
  }),
  el('sickle', 'tools', '🌙', [['tool', 'wheat']], {
    bg: { n: 'Сърп', f: 'Първите сърпове са от дърво или кост с кремъчни зъбчета. От рязането на жито по кремъка остава лъскав блясък, по който археолозите ги познават.', h: 'Сечиво за жънене на житото.' },
    en: { n: 'Sickle', f: 'The first sickles were wood or bone with flint teeth. Cutting wheat left a shiny gloss on the flint, and that is how archaeologists recognise them.', h: 'A tool for cutting the wheat.' },
    de: { n: 'Sichel', f: 'Die ersten Sicheln waren aus Holz oder Knochen mit Feuersteinzähnen. Das Schneiden von Getreide hinterließ einen Glanz auf dem Feuerstein, daran erkennen Archäologen sie.', h: 'Ein Werkzeug, um Getreide zu schneiden.' },
  }),

  // ---------- materials ----------
  el('wood', 'materials', '🪵', [['axe', 'tree'], ['axe', 'forest']], {
    bg: { n: 'Дърва', f: 'Стотици хиляди години дървото е главното гориво на хората. И днес около два милиарда души готвят на дърва.', h: 'Какво остава от дървото след брадвата?' },
    en: { n: 'Firewood', f: 'For hundreds of thousands of years wood was the main fuel of humans. Even today about two billion people cook with wood.', h: 'What is left of a tree after the axe?' },
    de: { n: 'Brennholz', f: 'Hunderttausende Jahre lang war Holz der wichtigste Brennstoff der Menschen. Noch heute kochen etwa zwei Milliarden Menschen mit Holz.', h: 'Was bleibt vom Baum nach der Axt?' },
  }),
  el('bone', 'materials', '🦴', [['meat', 'time']], {
    bg: { n: 'Кост', f: 'Костите не са боклук: от тях се правят игли, харпуни, флейти и дори цели колиби.', h: 'Какво остава от месото, когато го изядеш?' },
    en: { n: 'Bone', f: 'Bones are not rubbish: they become needles, harpoons, flutes and even whole huts.', h: 'What is left of the meat once you have eaten it?' },
    de: { n: 'Knochen', f: 'Knochen sind kein Abfall: Daraus werden Nadeln, Harpunen, Flöten und sogar ganze Hütten.', h: 'Was bleibt vom Fleisch, wenn du es gegessen hast?' },
  }),
  el('clay', 'materials', '🟤', [['mud', 'river'], ['soil', 'river']], {
    bg: { n: 'Глина', f: 'Реките отлагат най-фината кал по бреговете си. Тя е лепкава, меси се като тесто и се превръща в глина.', h: 'Най-фината кал, която реката оставя по брега.' },
    en: { n: 'Clay', f: 'Rivers leave the finest mud along their banks. It is sticky, can be kneaded like dough, and that is clay.', h: 'The finest mud a river leaves on its banks.' },
    de: { n: 'Ton', f: 'Flüsse lagern den feinsten Schlamm an ihren Ufern ab. Er ist klebrig, lässt sich wie Teig kneten, und das ist Ton.', h: 'Der feinste Schlamm, den ein Fluss am Ufer zurücklässt.' },
  }),
  el('gold', 'materials', '🪙', [['river', 'sand']], {
    bg: { n: 'Злато', f: 'Варненското златно съкровище е най-старото обработено злато в света, на около 6500 години.', h: 'Блестящи песъчинки, които реката крие.' },
    en: { n: 'Gold', f: 'The Varna gold treasure in Bulgaria is the oldest worked gold in the world, about 6500 years old.', h: 'Shiny grains hidden in the river sand.' },
    de: { n: 'Gold', f: 'Der Goldschatz von Warna in Bulgarien ist das älteste bearbeitete Gold der Welt, etwa 6500 Jahre alt.', h: 'Glänzende Körnchen, die der Fluss versteckt.' },
  }),

  // ---------- people ----------
  el('hunter', 'people', '🧔', [['human', 'spear']], {
    bg: { n: 'Ловец', f: 'Ловците от Каменната епоха са гонели мамути, елени и диви коне, но голяма част от храната им е идвала от събиране на плодове, ядки и корени.', h: 'Човек с копие в ръка.' },
    en: { n: 'Hunter', f: 'Stone Age hunters chased mammoths, deer and wild horses, but much of their food came from gathering fruit, nuts and roots.', h: 'A human with a spear in hand.' },
    de: { n: 'Jäger', f: 'Jäger der Steinzeit jagten Mammuts, Hirsche und Wildpferde, doch ein großer Teil ihrer Nahrung stammte vom Sammeln von Früchten, Nüssen und Wurzeln.', h: 'Ein Mensch mit einem Speer in der Hand.' },
  }),
  el('tribe', 'people', '👨‍👩‍👧', [['human', 'human']], {
    bg: { n: 'Племе', f: 'Хората от Каменната епоха живеят на групи от няколко десетки души. Всички се познават и си помагат.', h: 'Повече хора заедно.' },
    en: { n: 'Tribe', f: 'Stone Age people lived in groups of a few dozen. Everyone knew each other and helped each other.', h: 'More people together.' },
    de: { n: 'Stamm', f: 'Die Menschen der Steinzeit lebten in Gruppen von einigen Dutzend. Alle kannten sich und halfen einander.', h: 'Mehrere Menschen zusammen.' },
  }),
  el('story', 'people', '📖', [['tribe', 'campfire'], ['campfire', 'human']], {
    bg: { n: 'Приказка', f: 'Учените смятат, че някои приказки, като тази за ковача и дявола, се разказват от над 6000 години.', h: 'Какво се прави вечер около огъня?' },
    en: { n: 'Story', f: 'Scientists think some fairy tales, like the one about the smith and the devil, have been told for over 6000 years.', h: 'What do people do around the fire in the evening?' },
    de: { n: 'Märchen', f: 'Forscher glauben, dass manche Märchen, wie das vom Schmied und dem Teufel, seit über 6000 Jahren erzählt werden.', h: 'Was macht man abends am Feuer?' },
  }),
  el('farmer', 'people', '🧑‍🌾', [['human', 'field'], ['human', 'hoe']], {
    bg: { n: 'Земеделец', f: 'Първите земеделци идват по нашите земи преди около 8000 години. Те носят със себе си жито, кози и овце.', h: 'Човек, който обработва нивата.' },
    en: { n: 'Farmer', f: 'The first farmers reached the Balkans about 8000 years ago. They brought wheat, goats and sheep with them.', h: 'A human who works the field.' },
    de: { n: 'Bauer', f: 'Die ersten Bauern kamen vor etwa 8000 Jahren auf den Balkan. Sie brachten Weizen, Ziegen und Schafe mit.', h: 'Ein Mensch, der das Feld bestellt.' },
  }),
  el('herbs', 'plants', '🌿', [['human', 'plant'], ['human', 'flower']], {
    bg: { n: 'Билки', f: 'Леденият човек Йоци, живял преди 5300 години, е носил в торбичката си гъба, която лекува.', h: 'Растения, които човек е научил да лекуват.' },
    en: { n: 'Herbs', f: 'Ötzi the Iceman, who lived 5300 years ago, carried a healing mushroom in his pouch.', h: 'Plants that people learned can heal.' },
    de: { n: 'Kräuter', f: 'Ötzi, der Mann aus dem Eis, lebte vor 5300 Jahren und trug einen heilenden Pilz in seinem Beutel.', h: 'Pflanzen, von denen der Mensch lernte, dass sie heilen.' },
  }),

  // ---------- food ----------
  el('meat', 'food', '🍖', [['hunter', 'mammal'], ['hunter', 'mammoth']], {
    bg: { n: 'Месо', f: 'Един мамут е можел да нахрани цяло племе за седмици. Месото са сушили и пушили, за да издържи.', h: 'Какво носи ловецът вкъщи?' },
    en: { n: 'Meat', f: 'One mammoth could feed a whole tribe for weeks. Meat was dried and smoked so that it would keep.', h: 'What does the hunter bring home?' },
    de: { n: 'Fleisch', f: 'Ein Mammut konnte einen ganzen Stamm wochenlang ernähren. Fleisch wurde getrocknet und geräuchert, damit es hielt.', h: 'Was bringt der Jäger nach Hause?' },
  }),
  el('roast', 'food', '🍗', [['meat', 'fire'], ['meat', 'campfire']], {
    bg: { n: 'Печено месо', f: 'Печената храна се смила по-лесно. Учените смятат, че така мозъкът ни е получил повече енергия, за да порасне.', h: 'Месо над огъня.' },
    en: { n: 'Roast meat', f: 'Cooked food is easier to digest. Scientists think this gave our brains more energy to grow.', h: 'Meat over the fire.' },
    de: { n: 'Braten', f: 'Gekochtes Essen ist leichter zu verdauen. Forscher glauben, dass unser Gehirn so mehr Energie zum Wachsen bekam.', h: 'Fleisch über dem Feuer.' },
  }),
  el('flour', 'food', '🌾', [['wheat', 'stone']], {
    bg: { n: 'Брашно', f: 'Хиляди години зърното се е смилало на ръка, като се трие между два камъка. Работа за часове всеки ден.', h: 'Жито, смачкано между два камъка.' },
    en: { n: 'Flour', f: 'For thousands of years grain was ground by hand, rubbed between two stones. Hours of work every day.', h: 'Wheat crushed between two stones.' },
    de: { n: 'Mehl', f: 'Tausende Jahre lang wurde Getreide von Hand gemahlen, zwischen zwei Steinen zerrieben. Stundenlange Arbeit jeden Tag.', h: 'Weizen, zwischen zwei Steinen zerdrückt.' },
  }),
  el('dough', 'food', '🫓', [['flour', 'water']], {
    bg: { n: 'Тесто', f: 'Тестото втасва, защото в него живеят мънички гъбички, дрожди. Те пускат мехурчета въздух.', h: 'Брашно, замесено с вода.' },
    en: { n: 'Dough', f: 'Dough rises because tiny fungi called yeast live in it. They make little bubbles of gas.', h: 'Flour mixed with water.' },
    de: { n: 'Teig', f: 'Teig geht auf, weil darin winzige Pilze leben, die Hefe. Sie machen kleine Gasbläschen.', h: 'Mehl, mit Wasser verknetet.' },
  }),
  el('bread', 'food', '🍞', [['dough', 'fire'], ['dough', 'oven'], ['flour', 'fire']], {
    bg: { n: 'Хляб', f: 'Най-старият открит хляб е на около 14 400 години, по-стар от земеделието. Правен е от диво зърно.', h: 'Тесто, изпечено на огъня.' },
    en: { n: 'Bread', f: 'The oldest bread ever found is about 14,400 years old, older than farming. It was made from wild grain.', h: 'Dough baked on the fire.' },
    de: { n: 'Brot', f: 'Das älteste gefundene Brot ist etwa 14.400 Jahre alt, älter als die Landwirtschaft. Es war aus wildem Getreide.', h: 'Teig, im Feuer gebacken.' },
  }),
  el('milk', 'food', '🥛', [['cow', 'human'], ['goat', 'human'], ['sheep', 'human']], {
    bg: { n: 'Мляко', f: 'Някога повечето възрастни хора не са можели да смилат мляко. Способността идва постепенно, откакто хората гледат крави, кози и овце.', h: 'Какво дава кравата на човека?' },
    en: { n: 'Milk', f: 'Long ago most adults could not digest milk. The ability spread slowly once people started keeping cows, goats and sheep.', h: 'What does a cow give to people?' },
    de: { n: 'Milch', f: 'Früher konnten die meisten Erwachsenen keine Milch verdauen. Die Fähigkeit verbreitete sich langsam, seit Menschen Kühe, Ziegen und Schafe halten.', h: 'Was gibt die Kuh dem Menschen?' },
  }),
  el('cheese', 'food', '🧀', [['milk', 'time'], ['milk', 'salt']], {
    bg: { n: 'Сирене', f: 'Най-старите следи от сирене са по глинени цедки на около 7000 години. Сиренето пази млякото дълго.', h: 'Мляко, оставено да зрее.' },
    en: { n: 'Cheese', f: 'The oldest traces of cheese are on clay strainers about 7000 years old. Cheese keeps milk good for a long time.', h: 'Milk left to ripen.' },
    de: { n: 'Käse', f: 'Die ältesten Käsespuren fand man auf etwa 7000 Jahre alten Tonsieben. Käse macht Milch lange haltbar.', h: 'Milch, die reifen durfte.' },
  }),
  el('yogurt', 'food', '🥣', [['milk', 'bacteria']], {
    bg: { n: 'Кисело мляко', f: 'През 1905 г. българинът Стамен Григоров открива бактерията, която прави киселото мляко. Тя носи името Lactobacillus bulgaricus.', h: 'Мляко, в което живеят добри бактерии.' },
    en: { n: 'Yogurt', f: 'In 1905 the Bulgarian Stamen Grigorov discovered the bacterium that makes yogurt. It is called Lactobacillus bulgaricus.', h: 'Milk where good bacteria live.' },
    de: { n: 'Joghurt', f: '1905 entdeckte der Bulgare Stamen Grigorow die Bakterie, die Joghurt macht. Sie heißt Lactobacillus bulgaricus.', h: 'Milch, in der gute Bakterien leben.' },
  }),
  el('egg', 'food', '🥚', [['chicken', 'time']], {
    bg: { n: 'Яйце', f: 'Кое е първо, кокошката или яйцето? Яйцето: динозаврите са снасяли яйца милиони години преди първата кокошка.', h: 'Какво снася кокошката?' },
    en: { n: 'Egg', f: 'Which came first, the chicken or the egg? The egg: dinosaurs laid eggs millions of years before the first chicken.', h: 'What does a hen lay?' },
    de: { n: 'Ei', f: 'Was war zuerst da, Huhn oder Ei? Das Ei: Dinosaurier legten Eier Millionen Jahre vor dem ersten Huhn.', h: 'Was legt das Huhn?' },
  }),
  el('honey', 'food', '🍯', [['bee', 'flower'], ['bee', 'human']], {
    bg: { n: 'Мед', f: 'Медът почти не се разваля. В Египет археолозите са намирали в гробници мед, който е все още годен.', h: 'Пчелата е минала през цветята.' },
    en: { n: 'Honey', f: 'Honey hardly ever goes bad. In Egypt archaeologists have found honey in tombs that was still edible.', h: 'The bee has been visiting the flowers.' },
    de: { n: 'Honig', f: 'Honig verdirbt fast nie. In Ägypten fanden Archäologen in Gräbern Honig, der noch essbar war.', h: 'Die Biene war bei den Blumen.' },
  }),
  el('stew', 'food', '🍲', [['pottery', 'meat'], ['pottery', 'campfire']], {
    bg: { n: 'Яхния', f: 'В гърнето храната може да ври дълго, без да изгори. Така се раждат супите и яхниите.', h: 'Месо, сготвено в гърне.' },
    en: { n: 'Stew', f: 'In a pot, food can simmer for a long time without burning. That is how soups and stews were born.', h: 'Meat cooked in a pot.' },
    de: { n: 'Eintopf', f: 'Im Topf kann Essen lange köcheln, ohne anzubrennen. So entstanden Suppen und Eintöpfe.', h: 'Fleisch, in einem Topf gekocht.' },
  }),

  // ---------- crafts ----------
  el('hide', 'crafts', '🟫', [['tool', 'mammal']], {
    bg: { n: 'Кожа', f: 'Кожата се е стъргала с каменни стъргалки и се е мачкала дълго, докато стане мека.', h: 'Каменното сечиво взема топлата козина на животното.' },
    en: { n: 'Hide', f: 'Hides were scraped with stone scrapers and worked for a long time until they became soft.', h: 'A stone tool takes the warm fur of an animal.' },
    de: { n: 'Fell', f: 'Felle wurden mit Steinschabern bearbeitet und lange geknetet, bis sie weich wurden.', h: 'Ein Steinwerkzeug nimmt dem Tier sein warmes Fell.' },
  }),
  el('clothes', 'crafts', '🧥', [['hide', 'human'], ['hide', 'needle']], {
    bg: { n: 'Дрехи', f: 'Учените са изчислили кога хората започват да носят дрехи по… въшките. Дрешните въшки живеят само в дрехи.', h: 'Кожа, която човек облича.' },
    en: { n: 'Clothes', f: 'Scientists worked out when people started wearing clothes by studying… lice. Clothing lice can only live in clothes.', h: 'A hide that a human puts on.' },
    de: { n: 'Kleidung', f: 'Forscher fanden heraus, wann Menschen begannen, Kleidung zu tragen, indem sie… Läuse untersuchten. Kleiderläuse leben nur in Kleidung.', h: 'Ein Fell, das sich ein Mensch anzieht.' },
  }),
  el('wool', 'crafts', '🐑', [['sheep', 'tool']], {
    bg: { n: 'Вълна', f: 'Дивите овце нямат дълга вълна, само къса козина. Хората хиляди години са подбирали най-вълнестите.', h: 'Какво се стриже от овцата?' },
    en: { n: 'Wool', f: 'Wild sheep have no long wool, only short hair. For thousands of years people chose the woolliest ones to breed.', h: 'What do you shear off a sheep?' },
    de: { n: 'Wolle', f: 'Wildschafe haben keine lange Wolle, nur kurzes Haar. Jahrtausendelang züchteten Menschen die wolligsten weiter.', h: 'Was schert man vom Schaf?' },
  }),
  el('yarn', 'crafts', '🧶', [['wool', 'stick']], {
    bg: { n: 'Прежда', f: 'Хурката и вретеното са просто пръчки. Предели са с тях хиляди години, а в българските села и до днес.', h: 'Вълна, усукана на пръчка.' },
    en: { n: 'Yarn', f: 'A distaff and a spindle are just sticks. People spun with them for thousands of years, and some still do.', h: 'Wool twisted onto a stick.' },
    de: { n: 'Garn', f: 'Spinnrocken und Spindel sind einfach Stöcke. Menschen spannen damit Tausende Jahre lang, manche tun es bis heute.', h: 'Wolle, auf einen Stock gedreht.' },
  }),
  el('cloth', 'crafts', '🧣', [['yarn', 'yarn']], {
    bg: { n: 'Плат', f: 'Нишки от лен на около 34 000 години, някои дори боядисани, са намерени в пещера в Грузия.', h: 'Много прежда, изтъкана заедно.' },
    en: { n: 'Cloth', f: 'Flax fibres about 34,000 years old, some of them even dyed, were found in a cave in Georgia.', h: 'Lots of yarn woven together.' },
    de: { n: 'Stoff', f: 'Etwa 34.000 Jahre alte Flachsfasern, manche sogar gefärbt, wurden in einer Höhle in Georgien gefunden.', h: 'Viel Garn, zusammengewebt.' },
  }),

  // ---------- art ----------
  el('cave_art', 'art', '🖼️', [['human', 'cave'], ['coal', 'cave']], {
    bg: { n: 'Скална рисунка', f: 'Рисунките в пещерата Магура край Белоградчик са рисувани с тор от прилепи. Най-старите пещерни рисунки по света са на над 45 000 години.', h: 'Човек, който рисува по стената на пещерата.' },
    en: { n: 'Cave painting', f: 'The oldest cave paintings in the world are more than 45,000 years old. Some in Bulgaria were even painted with bat droppings.', h: 'A human painting on the wall of a cave.' },
    de: { n: 'Höhlenmalerei', f: 'Die ältesten Höhlenmalereien der Welt sind über 45.000 Jahre alt. Manche in Bulgarien wurden sogar mit Fledermauskot gemalt.', h: 'Ein Mensch, der an die Höhlenwand malt.' },
  }),
  el('flute', 'art', '🪈', [['bone', 'wind'], ['bone', 'air']], {
    bg: { n: 'Флейта', f: 'Най-старите музикални инструменти са флейти от птичи кости, на около 40 000 години.', h: 'Кухо костче, през което духа вятър.' },
    en: { n: 'Flute', f: 'The oldest musical instruments are flutes made of bird bones, about 40,000 years old.', h: 'A hollow bone that the wind blows through.' },
    de: { n: 'Flöte', f: 'Die ältesten Musikinstrumente sind Flöten aus Vogelknochen, etwa 40.000 Jahre alt.', h: 'Ein hohler Knochen, durch den der Wind bläst.' },
  }),
  el('drum', 'art', '🪘', [['hide', 'wood']], {
    bg: { n: 'Тъпан', f: 'Дървото и кожата не се запазват, затова не знаем колко стар е първият тъпан. Но ритъм с пляскане и тропане има откакто има хора.', h: 'Кожа, опъната върху дърво.' },
    en: { n: 'Drum', f: 'Wood and hide do not survive, so we do not know how old the first drum is. But clapping and stamping rhythms are as old as people.', h: 'A hide stretched over wood.' },
    de: { n: 'Trommel', f: 'Holz und Fell bleiben nicht erhalten, darum weiß niemand, wie alt die erste Trommel ist. Doch Klatschen und Stampfen gibt es, seit es Menschen gibt.', h: 'Ein Fell, über Holz gespannt.' },
  }),
  el('music', 'art', '🎶', [['flute', 'drum'], ['flute', 'human']], {
    bg: { n: 'Музика', f: 'Музиката събира хората. Песни са се пели около огъня много хиляди години преди някой да ги запише.', h: 'Флейта и тъпан заедно.' },
    en: { n: 'Music', f: 'Music brings people together. Songs were sung around the fire for many thousands of years before anyone wrote them down.', h: 'A flute and a drum together.' },
    de: { n: 'Musik', f: 'Musik bringt Menschen zusammen. Am Feuer wurden Lieder viele Tausend Jahre gesungen, bevor jemand sie aufschrieb.', h: 'Flöte und Trommel zusammen.' },
  }),
  el('jewelry', 'art', '📿', [['rope', 'snail'], ['rope', 'crystal']], {
    bg: { n: 'Накит', f: 'Мъниста от мидени черупки на около 100 000 години са най-старият познат накит.', h: 'Черупчици, нанизани на връв.' },
    en: { n: 'Jewellery', f: 'Shell beads about 100,000 years old are the oldest jewellery we know.', h: 'Little shells threaded on a string.' },
    de: { n: 'Schmuck', f: 'Muschelperlen, etwa 100.000 Jahre alt, sind der älteste bekannte Schmuck.', h: 'Kleine Muscheln, auf eine Schnur gefädelt.' },
  }),
  el('megalith', 'art', '🗿', [['stone', 'seasons'], ['stone', 'tribe']], {
    bg: { n: 'Каменен кръг', f: 'Стоунхендж в Англия е на около 5000 години. Подреден е така, че показва изгрева в най-дългия ден на годината.', h: 'Големи камъни, подредени по слънцето.' },
    en: { n: 'Stone circle', f: 'Stonehenge in England is about 5000 years old. It is lined up with the sunrise on the longest day of the year.', h: 'Big stones lined up with the sun.' },
    de: { n: 'Steinkreis', f: 'Stonehenge in England ist etwa 5000 Jahre alt. Er ist auf den Sonnenaufgang am längsten Tag des Jahres ausgerichtet.', h: 'Große Steine, nach der Sonne ausgerichtet.' },
  }),
  el('figurine', 'art', '🗿', [['tool', 'stone'], ['clay', 'human']], {
    bg: { n: 'Фигурка', f: 'Венера от Вилендорф е малка каменна фигурка, издялана преди около 30 000 години. Побира се в шепа.', h: 'Камък, издялан със сечиво.' },
    en: { n: 'Figurine', f: 'The Venus of Willendorf is a little stone figure carved about 30,000 years ago. It fits in your hand.', h: 'A stone carved with a tool.' },
    de: { n: 'Figur', f: 'Die Venus von Willendorf ist eine kleine Steinfigur, vor etwa 30.000 Jahren geschnitzt. Sie passt in eine Hand.', h: 'Ein Stein, mit einem Werkzeug geschnitzt.' },
  }),

  // ---------- farming ----------
  el('wheat', 'farm', '🌾', [['grass', 'human'], ['seed', 'human']], {
    bg: { n: 'Жито', f: 'Житото е опитомена трева. Хората започват да го сеят преди около 11 000 години в Близкия изток.', h: 'Трева, чиито зърна човек е започнал да събира.' },
    en: { n: 'Wheat', f: 'Wheat is a tamed grass. People started sowing it about 11,000 years ago in the Middle East.', h: 'A grass whose grains people began to gather.' },
    de: { n: 'Weizen', f: 'Weizen ist ein gezähmtes Gras. Menschen begannen vor etwa 11.000 Jahren im Nahen Osten, ihn zu säen.', h: 'Ein Gras, dessen Körner der Mensch zu sammeln begann.' },
  }),
  el('field', 'farm', '🟩', [['wheat', 'soil'], ['wheat', 'hoe']], {
    bg: { n: 'Нива', f: 'С нивата хората спират да бродят след храната. Остават на едно място и строят домове.', h: 'Жито, засято в пръстта.' },
    en: { n: 'Field', f: 'With fields, people stopped wandering after their food. They stayed in one place and built homes.', h: 'Wheat sown in the soil.' },
    de: { n: 'Feld', f: 'Mit Feldern hörten die Menschen auf, ihrer Nahrung hinterherzuziehen. Sie blieben an einem Ort und bauten Häuser.', h: 'Weizen, in die Erde gesät.' },
  }),

  // ---------- home and building ----------
  el('campfire', 'home', '🔥', [['human', 'fire'], ['wood', 'fire']], {
    bg: { n: 'Огнище', f: 'Хората пазят огън от над 1 милион години. Огнището топли, пази от зверове и събира всички вечер.', h: 'Огън, който човек пази.' },
    en: { n: 'Campfire', f: 'People have kept fires for over 1 million years. A campfire warms, keeps animals away and brings everyone together at night.', h: 'A fire that a human looks after.' },
    de: { n: 'Lagerfeuer', f: 'Menschen hüten seit über 1 Million Jahren das Feuer. Ein Lagerfeuer wärmt, hält Tiere fern und versammelt abends alle.', h: 'Ein Feuer, das der Mensch hütet.' },
  }),
  el('hut', 'home', '🛖', [['stick', 'hide'], ['bone', 'hide']], {
    bg: { n: 'Колиба', f: 'В Украйна са намерени колиби на около 15 000 години, построени от мамутови кости и покрити с кожи.', h: 'Тояги, покрити с кожи.' },
    en: { n: 'Hut', f: 'Huts about 15,000 years old have been found in Ukraine, built from mammoth bones and covered with hides.', h: 'Sticks covered with hides.' },
    de: { n: 'Hütte', f: 'In der Ukraine fand man etwa 15.000 Jahre alte Hütten aus Mammutknochen, mit Fellen bedeckt.', h: 'Stöcke, mit Fellen bedeckt.' },
  }),
  el('raft', 'home', '🛶', [['wood', 'water'], ['wood', 'river']], {
    bg: { n: 'Сал', f: 'Хората стигат Австралия по море преди около 50 000 години. Пътят е бил дълъг десетки километри през открита вода.', h: 'Дърва, вързани да плават.' },
    en: { n: 'Raft', f: 'People reached Australia by sea about 50,000 years ago. The trip crossed tens of kilometres of open water.', h: 'Logs tied together to float.' },
    de: { n: 'Floß', f: 'Menschen erreichten Australien vor etwa 50.000 Jahren über das Meer. Der Weg führte Dutzende Kilometer über offenes Wasser.', h: 'Holzstämme, zusammengebunden, damit sie schwimmen.' },
  }),
  el('pottery', 'home', '🏺', [['clay', 'fire'], ['clay', 'campfire']], {
    bg: { n: 'Гърне', f: 'Най-старите гърнета са от Китай, на около 20 000 години. Гърнето пази храната и водата и позволява да се готви.', h: 'Глина, изпечена в огъня.' },
    en: { n: 'Pot', f: 'The oldest pots come from China and are about 20,000 years old. A pot keeps food and water and lets you cook.', h: 'Clay baked in the fire.' },
    de: { n: 'Topf', f: 'Die ältesten Töpfe stammen aus China und sind etwa 20.000 Jahre alt. Ein Topf bewahrt Essen und Wasser und man kann darin kochen.', h: 'Ton, im Feuer gebrannt.' },
  }),
  el('brick', 'home', '🧱', [['mud', 'sun'], ['clay', 'sun']], {
    bg: { n: 'Тухла', f: 'Първите тухли са кал, изсушена на слънце. В Йерихон са строили с тях преди около 10 000 години.', h: 'Кал, изсушена на слънцето.' },
    en: { n: 'Brick', f: 'The first bricks were mud dried in the sun. In Jericho people built with them about 10,000 years ago.', h: 'Mud dried in the sun.' },
    de: { n: 'Ziegel', f: 'Die ersten Ziegel waren in der Sonne getrockneter Lehm. In Jericho baute man damit vor etwa 10.000 Jahren.', h: 'Schlamm, in der Sonne getrocknet.' },
  }),
  el('oven', 'home', '🫕', [['brick', 'fire'], ['brick', 'campfire']], {
    bg: { n: 'Пещ', f: 'В неолитните жилища в Стара Загора са запазени глинени пещи и ръчни мелнички за зърно.', h: 'Огън, заграден с тухли.' },
    en: { n: 'Oven', f: 'Clay ovens and hand mills for grain survive in Stone Age houses found in Stara Zagora, Bulgaria.', h: 'A fire walled in with bricks.' },
    de: { n: 'Ofen', f: 'In jungsteinzeitlichen Häusern in Stara Sagora in Bulgarien sind Lehmöfen und Handmühlen für Getreide erhalten.', h: 'Ein Feuer, mit Ziegeln ummauert.' },
  }),
  el('house', 'home', '🏠', [['brick', 'brick'], ['hut', 'brick'], ['wood', 'clay']], {
    bg: { n: 'Къща', f: 'Неолитните жилища в Стара Загора са на около 8000 години. Стените им са от дървени пръти, измазани с глина.', h: 'Много тухли, наредени една върху друга.' },
    en: { n: 'House', f: 'The Stone Age houses in Stara Zagora, Bulgaria, are about 8000 years old. Their walls are wooden poles plastered with clay.', h: 'Lots of bricks stacked on each other.' },
    de: { n: 'Haus', f: 'Die steinzeitlichen Häuser in Stara Sagora in Bulgarien sind etwa 8000 Jahre alt. Ihre Wände sind Holzstangen, mit Lehm verputzt.', h: 'Viele Ziegel, aufeinander gestapelt.' },
  }),
  el('well', 'home', '🪣', [['water', 'hoe'], ['water', 'tool']], {
    bg: { n: 'Кладенец', f: 'Най-старите кладенци са на около 10 000 години. С тях хората вече не зависят от близка река.', h: 'Дупка, изкопана до подземната вода.' },
    en: { n: 'Well', f: 'The oldest wells are about 10,000 years old. With a well, people no longer needed a river nearby.', h: 'A hole dug down to the water underground.' },
    de: { n: 'Brunnen', f: 'Die ältesten Brunnen sind etwa 10.000 Jahre alt. Mit einem Brunnen brauchte man keinen Fluss mehr in der Nähe.', h: 'Ein Loch, bis zum Grundwasser gegraben.' },
  }),
  el('basket', 'home', '🧺', [['grass', 'rope']], {
    bg: { n: 'Кошница', f: 'Кошниците от трева и тръстика са много стари. По някои древни глинени гърнета личат отпечатъци от плетка.', h: 'Трева, сплетена с въже.' },
    en: { n: 'Basket', f: 'Baskets of grass and reed are very old. Some ancient clay pots still show the print of the weaving.', h: 'Grass woven with rope.' },
    de: { n: 'Korb', f: 'Körbe aus Gras und Schilf sind sehr alt. Auf manchen alten Tontöpfen sieht man noch den Abdruck des Geflechts.', h: 'Gras, mit Seil geflochten.' },
  }),
  el('village', 'home', '🏘️', [['house', 'house'], ['house', 'tribe'], ['house', 'field']], {
    bg: { n: 'Селище', f: 'Солницата край Провадия се смята за най-стария град в Европа. Тя е живяла от добив на сол преди около 6500 години.', h: 'Много къщи заедно.' },
    en: { n: 'Village', f: 'Solnitsata near Provadia in Bulgaria is thought to be the oldest town in Europe. It lived from making salt about 6500 years ago.', h: 'Lots of houses together.' },
    de: { n: 'Dorf', f: 'Solnizata bei Prowadija in Bulgarien gilt als älteste Stadt Europas. Sie lebte vor etwa 6500 Jahren von der Salzgewinnung.', h: 'Viele Häuser zusammen.' },
  }, true),

  // ---------- animals ----------
  el('dog', 'animals', '🐕', [['wolf', 'human'], ['wolf', 'meat'], ['wolf', 'campfire']], {
    bg: { n: 'Куче', f: 'Кучето е първото опитомено животно, повече от 15 000 години преди кравата и овцата.', h: 'Вълк, който е дошъл при хората.' },
    en: { n: 'Dog', f: 'The dog was the first tamed animal, more than 15,000 years ago, long before cows and sheep.', h: 'A wolf that came to live with people.' },
    de: { n: 'Hund', f: 'Der Hund war das erste gezähmte Tier, vor mehr als 15.000 Jahren, lange vor Kuh und Schaf.', h: 'Ein Wolf, der zu den Menschen kam.' },
  }),
  el('cow', 'animals', '🐄', [['mammal', 'grass']], {
    bg: { n: 'Крава', f: 'Всички крави идват от дивия тур, опитомен преди около 10 500 години. Последният тур умира в Полша през 1627 г.', h: 'Голям бозайник, който пасе трева.' },
    en: { n: 'Cow', f: 'All cows come from the wild aurochs, tamed about 10,500 years ago. The last aurochs died in Poland in 1627.', h: 'A big mammal that grazes grass.' },
    de: { n: 'Kuh', f: 'Alle Kühe stammen vom wilden Auerochsen ab, der vor etwa 10.500 Jahren gezähmt wurde. Der letzte Auerochse starb 1627 in Polen.', h: 'Ein großes Säugetier, das Gras frisst.' },
  }),
  el('sheep', 'animals', '🐑', [['mammal', 'farmer'], ['mammal', 'dog']], {
    bg: { n: 'Овца', f: 'Овцата е сред първите животни във фермата, преди около 11 000 години. Кучето пази стадото.', h: 'Бозайник, когото кучето пази.' },
    en: { n: 'Sheep', f: 'Sheep were among the first farm animals, about 11,000 years ago. The dog guards the flock.', h: 'A mammal that the dog looks after.' },
    de: { n: 'Schaf', f: 'Schafe gehörten vor etwa 11.000 Jahren zu den ersten Nutztieren. Der Hund hütet die Herde.', h: 'Ein Säugetier, das der Hund hütet.' },
  }),
  el('goat', 'animals', '🐐', [['mammal', 'mountain']], {
    bg: { n: 'Коза', f: 'Козите са опитомени в планините на Иран преди около 10 000 години. Катерят се по скали, по които човек не може.', h: 'Бозайник, който обича планините.' },
    en: { n: 'Goat', f: 'Goats were tamed in the mountains of Iran about 10,000 years ago. They climb rocks no human could.', h: 'A mammal that loves the mountains.' },
    de: { n: 'Ziege', f: 'Ziegen wurden vor etwa 10.000 Jahren in den Bergen des Iran gezähmt. Sie klettern auf Felsen, die kein Mensch schafft.', h: 'Ein Säugetier, das die Berge liebt.' },
  }),
  el('pig', 'animals', '🐖', [['mammal', 'mud']], {
    bg: { n: 'Прасе', f: 'Прасетата почти не се потят. Затова се валят в калта: така се разхлаждат.', h: 'Бозайник, който се търкаля в калта.' },
    en: { n: 'Pig', f: 'Pigs hardly sweat at all. That is why they roll in mud: it cools them down.', h: 'A mammal that rolls in the mud.' },
    de: { n: 'Schwein', f: 'Schweine schwitzen kaum. Darum wälzen sie sich im Schlamm: So kühlen sie sich ab.', h: 'Ein Säugetier, das sich im Schlamm wälzt.' },
  }),
  el('horse', 'animals', '🐎', [['mammal', 'wind']], {
    bg: { n: 'Кон', f: 'Конете са опитомени по-късно от другите животни, преди около 5500 години. После променят света: хората за пръв път пътуват бързо.', h: 'Бозайник, бърз като вятъра.' },
    en: { n: 'Horse', f: 'Horses were tamed later than the other animals, about 5500 years ago. Then they changed the world: people could travel fast for the first time.', h: 'A mammal as fast as the wind.' },
    de: { n: 'Pferd', f: 'Pferde wurden später gezähmt als die anderen Tiere, vor etwa 5500 Jahren. Dann veränderten sie die Welt: Menschen konnten erstmals schnell reisen.', h: 'Ein Säugetier, schnell wie der Wind.' },
  }),
  el('chicken', 'animals', '🐔', [['bird', 'farmer'], ['bird', 'wheat']], {
    bg: { n: 'Кокошка', f: 'Всички кокошки идват от дива птица от джунглите на Азия. А всички птици са роднини на динозаврите.', h: 'Птица, която кълве зърно в двора.' },
    en: { n: 'Chicken', f: 'All chickens come from a wild bird of the jungles of Asia. And all birds are relatives of the dinosaurs.', h: 'A bird that pecks grain in the yard.' },
    de: { n: 'Huhn', f: 'Alle Hühner stammen von einem wilden Vogel aus den Dschungeln Asiens ab. Und alle Vögel sind Verwandte der Dinosaurier.', h: 'Ein Vogel, der im Hof Körner pickt.' },
  }),
  el('cat', 'animals', '🐈', [['mammal', 'wheat'], ['mammal', 'house']], {
    bg: { n: 'Котка', f: 'Котките сами идват при хората, когато се появяват хамбарите с жито: там има мишки. В Кипър човек е погребан с котката си преди 9500 години.', h: 'Бозайник, който пази житото от мишките.' },
    en: { n: 'Cat', f: 'Cats came to people on their own once there were grain stores: that is where the mice were. In Cyprus a person was buried with a cat 9500 years ago.', h: 'A mammal that guards the wheat from mice.' },
    de: { n: 'Katze', f: 'Katzen kamen von selbst zu den Menschen, als es Getreidespeicher gab: Dort waren die Mäuse. Auf Zypern wurde vor 9500 Jahren ein Mensch mit seiner Katze begraben.', h: 'Ein Säugetier, das den Weizen vor Mäusen schützt.' },
  }),
];
