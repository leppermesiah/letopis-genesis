import type { NearMiss } from '../types';

// "Almost!" for the Stone Age: the pairs kids try first, with a nudge towards the real step.
export const STONE_NEAR: NearMiss[] = [
  {
    pair: ['human', 'mammoth'], target: 'hunter',
    t: {
      bg: 'С голи ръце срещу мамут? Първо си направи копие.',
      en: 'Bare hands against a mammoth? Make a spear first.',
      de: 'Mit bloßen Händen gegen ein Mammut? Mach dir zuerst einen Speer.',
    },
  },
  {
    pair: ['stone', 'tree'], target: 'axe',
    t: {
      bg: 'Камъкът сам не сече. Направи сечиво и му сложи дръжка.',
      en: 'A stone does not chop on its own. Make a tool and give it a handle.',
      de: 'Ein Stein hackt nicht von allein. Mach ein Werkzeug und gib ihm einen Stiel.',
    },
  },
  {
    pair: ['wheat', 'fire'], target: 'flour',
    t: {
      bg: 'Изгоря! Житото първо се смила между два камъка.',
      en: 'It burned! Wheat has to be ground between two stones first.',
      de: 'Verbrannt! Weizen muss zuerst zwischen zwei Steinen gemahlen werden.',
    },
  },
  {
    pair: ['wheat', 'human'], target: 'flour',
    t: {
      bg: 'Суровото зърно е твърдо. Смели го с камък.',
      en: 'Raw grain is hard. Grind it with a stone.',
      de: 'Rohes Korn ist hart. Mahle es mit einem Stein.',
    },
  },
  {
    pair: ['mud', 'fire'], target: 'clay',
    t: {
      bg: 'Калта от двора се рони в огъня. Трябва ти фина глина от реката.',
      en: 'Mud from the yard crumbles in the fire. You need fine clay from the river.',
      de: 'Schlamm aus dem Hof zerbröselt im Feuer. Du brauchst feinen Ton vom Fluss.',
    },
  },
  {
    pair: ['milk', 'fire'], target: 'cheese',
    t: {
      bg: 'Сиренето не се вари. Трябва му време или малко сол.',
      en: 'Cheese is not boiled. It needs time or a little salt.',
      de: 'Käse wird nicht gekocht. Er braucht Zeit oder etwas Salz.',
    },
  },
  {
    pair: ['human', 'bird'], target: 'chicken',
    t: {
      bg: 'Птиците отлитат. Първо стани земеделец и ги примами със зърно.',
      en: 'Birds fly away. Become a farmer first and tempt them with grain.',
      de: 'Vögel fliegen davon. Werde zuerst Bauer und locke sie mit Körnern.',
    },
  },
  {
    pair: ['hut', 'hut'], target: 'village',
    t: {
      bg: 'Колибите са временни. Селище се строи от истински къщи.',
      en: 'Huts do not last. A village is built from real houses.',
      de: 'Hütten halten nicht lange. Ein Dorf baut man aus echten Häusern.',
    },
  },
  {
    pair: ['human', 'water'], target: 'well',
    t: {
      bg: 'До реката е далеч. Изкопай си вода до вкъщи.',
      en: 'The river is far away. Dig for water near home.',
      de: 'Der Fluss ist weit weg. Grab nach Wasser nahe am Haus.',
    },
  },
];
