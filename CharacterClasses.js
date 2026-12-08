const Main = document.getElementById("MainContent");
const Options = document.getElementById("dropbox");

const classChoice = document.getElementById("ClassSelect");

const classSelect = document.getElementById("classSelect");
const subclassSelect = document.getElementById("SubclassSelect");
const subclassDescription = document.getElementById("subclassDescription");
const ClassFeatures = document.getElementById("Features");
const CLASS_DATA = [
  {
    ClassName: "Artificer",
    hitDice: 8,
    primaryAttribute: ["CON", "INT"],
    spellAttribute: "INT",
    isHalfCast: true,
    spells:[{
        Level: 1,
        Available:[{

        }],
    }],
    levels: [
      {
        level: 1,
        features: [
          {
            name: "Magical Tinkering",
            description:
              "At 1st level, youve learned how to invest a spark of magic into mundane objects. To use this ability, you must have thieves tools or artisans tools in hand. You then touch a Tiny nonmagical object as an action and give it one of the following magical properties of your choice The object sheds bright light in a 5-foot radius and dim light for an additional 5 feet Whenever tapped by a creature, the object emits a recorded message that can be heard up to 10 feet away. You utter the message when you bestow this property on the object, and the recording can be no more than 6 seconds long. The object continuously emits your choice of an odor or a nonverbal sound (wind, waves, chirping, or the like). The chosen phenomenon is perceivable up to 10 feet away.A static visual effect appears on one of the objects surfaces. This effect can be a picture, up to 25 words of text, lines and shapes, or a mixture of these elements, as you like. The chosen property lasts indefinitely. As an action, you can touch the object and end the property early. You can bestow magic on multiple objects, touching one object each time you use this feature, though a single object can only bear one property at a time. The maximum number of objects you can affect with this feature at one time is equal to your Intelligence modifier (minimum of one object). If you try to exceed your maximum, the oldest property immediately ends, and then the new property applies",
          },
          {
            name: "Spellcasting",
            description:
              "Spellcasting, Youve studied the workings of magic and how to cast spells, channeling the magic through objects. To observers, you dont appear to be casting spells in a conventional way; you appear to produce wonders from mundane items and outlandish inventionsCantrips (0-Level Spells), At 1st level, you know two cantrips of your choice from the artificer spell list. At higher levels, you learn additional artificer cantrips of your choice, as shown in the Cantrips Known column of the Artificer table. When you gain a level in this class, you can replace one of the artificer cantrips you know with another cantrip from the artificer spell list. Preparing and Casting Spells, The Artificer table shows how many spell slots you have to cast your artificer spells. To cast one of your artificer spells of 1st level or higher, you must expend a slot of the spells level or higher. You regain all expended spell slots when you finish a long rest. You prepare the list of artificer spells that are available for you to cast, choosing from the artificer spell list. When you do so, choose a number of artificer spells equal to your Intelligence modifier + half your artificer level, rounded down (minimum of one spell). The spells must be of a level for which you have spell slots. For example, if you are a 5th-level artificer, you have four 1st-level and two 2nd-level spell slots. With an Intelligence of 14, your list of prepared spells can include four spells of 1st or 2nd level, in any combination. If you prepare the 1st-level spell Cure Wounds, you can cast it using a lst-level or a 2nd-level slot. Casting the spell doesnt remove it from your list of prepared spells. Spellcasting Ability, Intelligence is your spellcasting ability for your artificer spells; your understanding of the theory behind magic allows you to wield these spells with superior skill. You use your Intelligence whenever an artificer spell refers to your spellcasting ability. In addition, you use your Intelligence modifier when setting the saving throw DC for an artificer spell you cast and when making an attack roll with one. Spell save DC = 8 + your proficiency bonus + your Intelligence modifier. Spell attack modifier = your proficiency bonus + your Intelligence modifier",
          },
        ],
      },
      {
        level: 2,
        features: [
          {
            name: "Infuse Item",
            description:
              "At 2nd level, youve gained the ability to imbue mundane items with certain magical infusions, turning those objects into magic items.",
            features: [
              {
                name: "Infusions",
                description:
                  "When you gain this feature, pick four artificer infusions to learn. You learn additional infusions of your choice when you reach certain levels in this class, as shown in the Infusions Known column of the Artificer table. Whenever you gain a level in this class, you can replace one of the artificer infusions you learned with a new one.",
              },
              {
                name: "Infusing an Item",
                description:
                  "Whenever you finish a long rest, you can touch a nonmagical object and imbue it with one of your artificer infusions, turning it into a magic item. An infusion works on only certain kinds of objects, as specified in the infusions description. If the item requires attunement, you can attune yourself to it the instant you infuse the item. If you decide to attune to the item later, you must do so using the normal process for attunement (see the attunement rules in the Dungeon Masters Guide)",
              },
            ],
          },
        ],
      },
      {
        level: 3,
        features: [
          {
            name: "Subclass Feature",
            description: "Choose your Artificer specialization.",
          },
        ],
      },
      {
        level: 4,
        features: [
          {
            name: "Ability Score Improvement or Feat",
            description: "",
          },
        ],
      },
      {
        level: 5,
        features: [
          {
            name: "Subclass Feature",
            description: "",
          },
        ],
      },
      {
        level: 6,
        features: [
          {
            name: "Tool Expertise",
            description:
              "Your proficiency bonus is doubled for any ability check you make that uses your proficiency with a tool.",
          },
        ],
      },
      {
        level: 7,
        features: [
          {
            name: "Flash of Genius",
            description:
              "When you or another creature you can see within 30 feet makes an ability check or saving throw, you can use your reaction to add your Intelligence modifier.",
          },
        ],
      },
      {
        level: 8,
        features:[
          {
            name: "Ability Score Improvemnt or Feat",
            description: "+2 to one ability score or +1 to two ability scores. Or gain a Feat"
          }
        ],
      },
      {
        level: 9,
        features: [
          {
            name: "SubClass Feature",
            description: "Check subclass to see feature",
          }
        ],
      },
      {
        level:10,
        features: [
          {
            name: "Magic Item Adept",
            description: "When you reach 10th level, you achieve a profound understanding of how to use and make magic items: You can attune to up to four magic items at once. If you craft a magic item with a rarity of common or uncommon, it takes you a quarter of the normal time, and it costs you half as much of the usual gold."
          }
        ],
      },
      {
        level: 11,
        features: [
          {
            name: "Spell-Storing Item",
            description: "At 11th level, you can now store a spell in an object. Whenever you finish a long rest, you can touch one simple or martial weapon or one item that you can use as a spellcasting focus, and you store a spell in it, choosing a 1st- or 2nd-level spell from the artificer spell list that requires 1 action to cast (you neednt have it prepared). While holding the object, a creature can take an action to produce the spells effect from it, using your spellcasting ability modifier. If the spell requires concentration, the creature must concentrate. The spell stays in the object until its been used a number of times equal to twice your Intelligence modifier (minimum of twice) or until you use this feature again to store a spell in an object",
          },
        ],
      },
      {
        level: 12,
        features: [
          {
            name: "Ability score improvment or feat",
            description: "+2 to one or +1 to two scores",
          },
        ],
      },
      {
        level: 13,
        features: [
          {
            name: "SubClass Feature",
            description: "Check subclass to see feature",
          }
        ]
      },
      {
        level: 14,
        features: [
          {
            name: "Magic Item Savant",
            description: "At 14th level, your skill with magic items deepens more: You can attune to up to five magic items at once. You ignore all class, race, spell and level requirements on attuning to or using a magic item."
          }
        ]
      },
      {
        level: 15,
        features: [
          {
            name: "Subclass feature",
            description: "Check subclass to see feature",
          }
        ],
      },
      {
        level:16,
        features : [
          {
            name: "Ability Score improvment or feature",
            description: "+2 to one or +1 to two ability score",
          }
        ]
      },
      {
        level: 17,
        features: [
          {
            name: "Subclass feature",
            description: "Check subclass to see feature",
          }
        ]
      },
      {
        level:18,
        features: [
          {
            name: "Magic item Master",
            description: "Starting at 18th level, you can attune up to six magic items at once.",
          }
        ]
      },
      {
        level: 19,
        features: [
          {
            name: "Subclass feature",
            description: "Check subclass to see feature"
          }
        ]
      },
      {
        level: 20,
        features: [
          {
            name: "Soul of Artifice",
            description: "At 20th level, you develop a mystical connection to your magic items, which you can draw on for protection: You gain a +1 bonus to all saving throws per magic item you are currently attuned to. If youre reduced to 0 hit points but not killed out-right, you can use your reaction to end one of your artificer infusions, causing you to drop to 1 hit point instead of 0."
          }
        ]
      }
    ],
    subClass: [
      {
        SubName: "Alchemist",
        origin: "official",
        description: "An Alchemist is an expert at combining reagents to produce magical effects.",
        LVL3: [{
            name: "",
            description: "Arcane Armor: Beginning at 3rd level, your metallurgical pursuits have led to you making armor a conduit for your magic. As an action, you can turn a suit of armor you are wearing into Arcane Armor, provided you have smith's tools in hand. You gain the following benefits while wearing this armor: If the armor normally has a Strength requirement, the arcane armor lacks this requirement for you. You can use the arcane armor as a spellcasting focus for your artificer spells. He armor attaches to you and can’t be removed against your will. It also expands to cover your entire body, although you can retract or deploy the helmet as a bonus action. The armor replaces any missing limbs, functioning identically to a body part it is replacing. You can doff or don the armor as an action. The armor continues to be Arcane Armor until you don another suit of armor or you die. Beginning at 3rd level, you can customize your Arcane Armor. When you do so, choose one of the following armor models: Guardian or Infiltrator. The model you choose gives you special benefits while you wear it. Each model includes a special weapon. When you attack with that weapon, you can add your Intelligence modifier, instead of Strength or Dexterity, to the attack and damage rolls. You can change the armor's model whenever you finish a short or long rest, provided you have smith's tools in hand.",
          ArmorModel: [
            {
              name:"Guardian", 
              description: "You design your armor to be in the front line of conflict. It has the following features: Thunder Gauntlets. Each of the armor's gauntlets counts as a simple melee weapon while you aren't holding anything in it, and it deals 1d8 thunder damage on a hit. A creature hit by the gauntlet has disadvantage on attack rolls against targets other than you until the start of your next turn, as the armor magically emits a distracting pulse when the creature attacks someone else. Defensive Field. As a bonus action, you can gain temporary hit points equal to your level in this class, replacing any temporary hit points you already have. You lose these temporary hit points if you doff the armor. You can use this bonus action a number of times equal to your proficiency bonus, and you regain all expended uses when you finish a long rest.",         
            },{
              name:"Infiltrator",
              description: " You customize your armor for subtle undertakings. It has the following features: Lightning Launcher. A gemlike node appears on one of your armored fists or on the chest (your choice). It counts as a simple ranged weapon, with a normal range of 90 feet and a long range of 300 feet, and it deals 1d6 lightning damage on a hit. Once on each of your turns when you hit a creature with it, you can deal an extra 1d6 lightning damage to that target. Powered Steps. Your walking speed increases by 5 feet. Dampening Field. You have advantage on Dexterity (Stealth) checks. If the armor normally imposes disadvantage on such checks, the advantage and disadvantage cancel each other, as normal.",
              }],
        LVL5: [{
            name: "Extra Attack",
            description: "Starting at 5th level, you can attack twice, rather than once, whenever you take the Attack action on your turn.",
              }],
        LVL9: [{
            name: "Armor Modifications",
            description: "At 9th level, you learn how to use your artificer infusions to specially modify your Arcane Armor. That armor now counts as separate items for the purposes of your Infuse Items feature: armor (the chest piece), boots, helmet, and the armor's special weapon. Each of those items can bear one of your infusions, and the infusions transfer over if you change your armor's model with the Armor Model feature. In addition, the maximum number of items you can infuse at once increases by 2, but those extra items must be part of your Arcane Armor.",
              }],
        LVL15: [{
            name: "",
            description: "At 15th level, your Arcane Armor gains additional benefits based on its model, as shown below. Guardian: When a Huge or smaller creature you can see ends its turn within 30 feet of you, you can use your reaction to magically force it to make a Strength saving throw against your spell save DC. On a failed save, you pull the creature up to 25 feet directly to an unoccupied space. If you pull the target to a space within 5 feet of you, you can make a melee weapon attack against it as part of this reaction. You can use this reaction a number of times equal to your proficiency bonus, and you regain all expended uses of it when you finish a long rest. Infiltrator: Any creature that takes lightning damage from your Lightning Launcher glimmers with magical light until the start of your next turn. The glimmering creature sheds dim light in a 5-foot radius, and it has disadvantage on attack rolls against you, as the light jolts it if it attacks you. In addition, the next attack roll against it has advantage, and if that attack hits, the target takes an extra 1d6 lightning damage.",
              }],
      },
      {
        SubName: "Artilerist",
        origin: "official",
        description: "An Artillerist specializes in using magic to hurl energy, projectiles, and explosions on a battlefield. This destructive power is valued by armies in the wars on many different worlds. And when war passes, some members of this specialization seek to build a more peaceful world by using their powers to fight the resurgence of strife. The world-hopping gnome artificer Vi has been especially vocal about making things right: 'It's about time we fixed things instead of blowing them all to hell.'",
        LVL3: [{
            name: "Eldritch Cannon",
            description: "Also at 3rd level, you've learned how to create a magical cannon. Using woodcarver's tools or smith's tools, you can take an action to magically create a Small or Tiny eldritch cannon in an unoccupied space on a horizontal surface within 5 feet of you. A Small eldritch cannon occupies its space, and a Tiny one can be held in one hand. Once you create a cannon, you can't do so again until you finish a long rest or until you expend a spell slot to create one. You can have only one cannon at a time and can't create one while your cannon is present. The cannon is a magical object. Regardless of size, the cannon has an AC of 18 and a number of hit points equal to five times your artificer level. It is immune to poison damage and psychic damage. If it is forced to make an ability check or a saving throw, treat all its ability scores as 10 (+0). If the mending spell is cast on it, it regains 2d6 hit points. It disappears if it is reduced to 0 hit points or after 1 hour. You can dismiss it early as an action. When you create the cannon, you determine its appearance and whether it has legs. You also decide which type it is, choosing from the options on the Eldritch Cannons table. On each of your turns, you can take a bonus action to cause the cannon to activate if you are within 60 feet of it. As part of the same bonus action, you can direct the cannon to walk or climb up to 15 feet to an unoccupied space, provided it has legs.",
              cannonModes: [{
                    FlameThrower: "The cannon exhales fire in an adjacent 15-foot cone that you designate. Each creature in that area must make a Dexterity saving throw against your spell save DC, taking 2d8 fire damage on a failed save or half as much damage on a successful one. The fire ignites any flammable objects in the area that aren't being worn or carried.",
                    ForceBalista: "Make a ranged spell attack, originating from the cannon, at one creature or object within 120 feet of it. On a hit, the target takes 2d8 force damage, and if the target is a creature, it is pushed up to 5 feet away from the cannon.",
                    Protector: "The cannon emits a burst of positive energy that grants itself and each creature of your choice within 10 feet of it a number of temporary hit points equal to 1d8 + your Intelligence modifier (minimum of +1).",
                }]  
          }],
        LVL5: [{
            name: "Arcane Firearm",
            description: "At 5th level, You know how to turn a wand, staff, or rod into an arcane firearm, a conduit for your destructive spells. When you finish a long rest, you can use woodcarver's tools to carve special sigils into a wand, staff, or rod and thereby turn it into your arcane firearm. The sigils disappear from the object if you later carve them on a different item. The sigils otherwise last indefinitely. You can use your arcane firearm as a spellcasting focus for your artificer spells. When you cast an artificer spell through the firearm, roll a d8, and you gain a bonus to one of the spell's damage rolls equal to the number rolled.",
              }],
        LVL9: [{
            name: "Explosive Cannon",
            description: "Starting at 9th level, every eldritch cannon you create is more destructive: The cannon's damage rolls all increase by 1d8. As an action, you can command the cannon to detonate if you are within 60 feet of it. Doing so destroys the cannon and forces each creature within 20 feet of it to make a Dexterity saving throw against your spell save DC, taking 3d8 force damage on a failed save or half as much damage on a successful one.",
              }],
        LVL15: [{
            name: "Fortified Position",
            description: "By 15th level, you’re a master at forming well-defended emplacements using Eldritch Cannon: You and your allies have half cover while within 10 feet of a cannon you create with Eldritch Cannon, as a result of a shimmering field of magical protection that the cannon emits. You can now have two cannons at the same time. You can create two with the same action (but not the same spell slot), and you can activate both of them with the same bonus action. You determine whether the cannons are identical to each other or different. You can't create a third cannon while you have two.",
              }],
      },
      {
        SubName: "Alchemist",
        origin: "official",
        description: "An Alchemist is an expert at combining reagents to produce mystical effects. Alchemists use their creations to give life and to leech it away. Alchemy is the oldest of artificer traditions, and its versatility has long been valued during times of war and peace.",
        LVL3: [{
            name: "",
            description: "Beginning at 3rd level, whenever you finish a long rest, you can magically produce an experimental elixir in an empty flask you touch. Roll on the Experimental Elixir table for the elixir's effect, which is triggered when someone drinks the elixir. As an action, a creature can drink the elixir or administer it to an incapacitated creature. You can create additional experimental elixirs by expending a spell slot of 1st level or higher for each one. When you do so, you use your action to create the elixir in an empty flask you touch, and you choose the elixir's effect from the Experimental Elixir table. Creating an experimental elixir requires you to have alchemist supplies on your person, and any elixir you create with this feature lasts until it is drunk or until the end of your next long rest. When you reach certain levels in this class, you can make more elixirs at the end of a long rest: two at 6th level and three at 15th level. Roll for each elixir's effect separately. Each elixir requires its own flask.",
              PotionEffects: [{
                1:"Healing: The drinker regains a number of hit points equal to 2d4 + your Intelligence Modifier",
                2:"Swiftness. The drinker's walking speed increases by 10 feet for 1 hour.",
                3:"Resilience. The drinker gains a +1 bonus to AC for 10 minutes.",
                4:"Boldness. The drinker can roll a d4 and add the number rolled to every attack roll and saving throw they make for the next minute.",
                5:"Flight. The drinker gains a flying speed of 10 feet for 10 minutes",
                6:"Transformation. The drinker's body is transformed as if by the Alter Self spell. The drinker determines the transformation caused by the spell, the effects of which last for 10 minutes.",
              }]
          }],
        LVL5: [{
            name: "Alchemical Savant",
            description: "At 5th level, you've developed masterful command of magical chemicals, enhancing the healing and damage you create through them. Whenever you cast a spell using your alchemist's supplies as the spellcasting focus, you gain a bonus to one roll of the spell. That roll must restore hit points or be a damage roll that deals acid, fire, necrotic, or poison damage, and the bonus equals your Intelligence modifier (minimum of +1).",
              }],
        LVL9: [{
            name: "Restorative Reagents",
            description: "Starting at 9th level, you can incorporate restorative reagents into some of your works: Whenever a creature drinks an experimental elixir you created, the creature gains temporary hit points equal to 2d6 + your Intelligence modifier (minimum of 1 temporary hit point). You can cast Lesser Restoration without expending a spell slot and without preparing the spell, provided you use alchemist's supplies as the spellcasting focus. You can do so a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a long rest.",
              }],
        LVL15: [{
            name: "Chemical Mastery",
            description: "By 15th level, you have been exposed to so many chemicals that they pose little risk to you, and you can use them to quickly end certain ailments: You gain resistance to acid damage and poison damage, and you are now immune to the poisoned condition. You can cast Greater Restoration and Heal without expending a spell slot, without preparing the spell, and without providing the material component, provided you use alchemist’s supplies as the spellcasting focus. Once you cast either spell with this feature, you can't cast that spell with it again until you finish a long rest.",
              }],
    },
    {
        SubName: "Battle Smith",
        origin: "official",
        description: "Armies require protection, and someone has to put things back together if defenses fail. A combination of protector and medic, a Battle Smith is an expert at defending others and repairing both materiel and personnel. To aid in their work, Battle Smiths are accompanied by a steel defender, a protective companion of their own creation. Many soldiers tell stories of nearly dying before being saved by a Battle Smith and a steel defender.",
        Steelpartner:[
          {
           Name: "Steel Defender",
           Size: "Medium construct",
           AC: 15,
           hitdice: 2 + "your Intelligence modifier + 5 times your artificer level (the defender has a number of Hit Dice [d8s] equal to your artificer level)",
          Speed: 40,
          STR:14,
          DEX:12,
          CON:14,
          INT:4,
          WIS:10,
          CHA:6,
          SavingThrows: "Dex +1 plus PB, Con +2 plus PB",
          Skills: "Athletics +2 plus PB, Perception +0 plus PB x 2",
          DamageImmunities: "poison",
          ConditionImmunities: "charmed, exhaustion, poisoned",
          Senses: "darkvision 60 ft., passive Perception 10 + (PB x 2)",
          Languages: "understands the languages you speak",
          ProficiencyBonus: "equals your bonus",
          Actions:[{
            ForceEmpoweredRend: "Melee Weapon Attack: your spell attack modifier to hit, reach 5 ft., one target you can see. Hit: 1d8 + PB force damage.",
            Repair: "(3/Day). The magical mechanisms inside the defender restore 2d8 + PB hit points to itself or to one construct or object within 5 feet of it.",
          Reactions: "Deflect Attack: The defender imposes disadvantage on the attack roll of one creature it can see that is within 5 feet of it, provided the attack roll is against a creature other than the defender.",
          }],

          },
        ],
        LVL3: [{
            name: "Steel Defender",
            description: "By 3rd level, your tinkering has borne you a faithful companion, a steel defender. It's friendly to you and your companions, and it obeys your commands. See its game statistics in the Steel Defender stat block, which uses your proficiency bonus (PB) in several places. You determine the creature's appearance and whether it has two legs or four; your choice has no effect on its game statistics. In combat, the defender shares your initiative count, but it takes its turn immediately after yours. It can move and use its reaction on its own, but the only action it takes on its turn is the Dodge action, unless you take a bonus action on your turn to command it to take another action. That action can be one in its stat block or some other action. If you are incapacitated, the defender can take any action of its choice, not just Dodge. If the Mending spell is cast on it, it regains 2d6 hit points. If it has died within the last hour, you can use your smith's tools as an action to revive it, provided you are within 5 feet of it and you expend a spell slot of 1st level or higher. The steel defender returns to life after 1 minute with all its hit points restored. At the end of a long rest, you can create a new steel defender if you have smith's tools with you. If you already have a defender from this feature, the first one immediately perishes. The defender also perishes if you die.",
              }],
        LVL5: [{
            name: "Extra attack",
            description: "Starting at 5th level, you can attack twice, rather than once, whenever you take the Attack action on your turn.",
              }],
        LVL9: [{
            name: "Arcane Jolt",
            description: "At 9th level, you've learned new ways to channel arcane energy to harm or heal. When either you hit a target with a magic weapon attack or your steel defender hits a target, you can channel magical energy through the strike to create one of the following effects: The target takes an extra 2d6 force damage. Choose one creature or object you can see within 30 feet of the target. Healing energy flows into the chosen recipient, restoring 2d6 hit points to it. You can use this energy a number of times equal to your Intelligence modifier (minimum of once), but you can do so no more than once on a turn. You regain all expended uses when you finish a long rest.",
              }],
        LVL15: [{
            name: "Improved Defender",
            description: "At 15th level, your Arcane Jolt and steel defender become more powerful: The extra damage and the healing of your Arcane Jolt both increase to 4d6. Your steel defender gains a +2 bonus to Armor Class. Whenever your steel defender uses its Deflect Attack, the attacker takes force damage equal to 1d4 + your Intelligence modifier.",
              }],
    },
    {
        SubName: "Cartographer",
        origin: "official",
        description: "An artificer who specializes as an Armorer modifies armor to function almost like a second skin.",
        LVL3: [{
            name: "Tools of the Trade",
            description: "You gain the following benefits. Tool Proficiency. You gain proficiency with Calligrapher’s Supplies and Cartographer’s Tools. If you already have one of these proficiencies, you gain proficiency with one other type of Artisan’s Tools of your choice (or with two other types if you have both). Scroll Crafting. When you scribe a Spell Scroll using the crafting rules in the Player’s Handbook, the amount of time required to craft it is halved.",
              }],
        LVL3:[{
            name:"Adventurer's Atlas",
            description:"Whenever you finish a Long Rest while holding Cartographer’s Tools, you can use that tool to create a set of magical maps by touching at least two creatures (one of whom can be yourself), up to a maximum number of creatures equal to 1 plus your Intelligence modifier (minimum of two creatures). Each target receives a magical map, which constantly updates to show the relative position of all the map holders but is illegible to all others. The maps last until you die or until you use this feature again, at which point any existing maps created by this feature immediately vanish. While carrying the map, a target gains the following benefits. Awareness. The target adds 1d4 to its Initiative rolls. Positioning. The target knows the location of all other map holders that are on the same plane of existence as itself. When casting a spell or creating another effect that requires being able to see the effect’s target, a map holder can target another map holder regardless of sight or cover, so long as the other map holder is still within the effect’s range."
              }],
        LVL3:[{
            name:"Mapping Magic",
            description:"You gain the following benefits. Illuminated Cartography. You can cast Faerie Fire without expending a spell slot, outlining the affected creatures as if in ink. You can do so a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest. Portal Jump. On your turn, you can spend an amount of movement equal to half your Speed (round down) to teleport to an unoccupied space you can see within 10 feet of yourself or within 5 feet of a creature that is within 30 feet of you and holding one of your Adventurer’s Atlas maps. You can’t use this benefit if your Speed is 0."
              }],
        LVL5: [{
            name: "Guided Precision",
            description: "Once per turn, whenever you cast a spell from your Cartographer Spells list or hit a creature affected by your Faerie Fire with an attack roll, you can add your Intelligence modifier to one damage roll of the spell or attack. In addition, taking damage can’t cause you to lose Concentration on Faerie Fire.",
              }],
        LVL9: [{
            name: " Ingenious Movement",
            description: "When you use your Flash of Genius, you or a willing creature of your choice that you can see within 30 feet of yourself can teleport up to 30 feet to an unoccupied space you can see as part of that same Reaction.",
              }],
        LVL15: [{
            name: "Superior Atlas",
            description: "Your Adventurer’s Atlas improves, gaining the following benefits. Safe Haven. When a map holder would be reduced to 0 Hit Points but not killed outright, that creature can destroy its map. The creature’s Hit Points instead change to a number equal to twice your Artificer level, and the creature is teleported to an unoccupied space within 5 feet of you or another map holder of its choice. Unerring Path. If you are one of the map holders for your Adventurer’s Atlas, you can cast Find the Path without expending a spell slot, without preparing the spell, and without needing spell components. Once you use this benefit, you can’t use it again until you finish a Long Rest.",
              }],
    },
    ],
  },
],
  },
  {
    ClassName: "Barbarian",
    hitDice: 12,
    primaryAttribute: "STR,CON",
    spellAttribute: null,
    Features: [{
        level: 1,
        features: [{
            name: "Rage",
            description:
              "You can imbue yourself with a primal power called Rage, a force that grants you extraordinary might and resilience. You can enter it as a Bonus Action if you aren't wearing Heavy armor. You can enter your Rage the number of times shown for your Barbarian level in the Rages column of the Barbarian Features table. You regain one expended use when you finish a Short Rest, and you regain all expended uses when you finish a Long Rest. While active, your Rage follows the rules below. Damage Resistance. You have Resistance to Bludgeoning, Piercing, and Slashing damage. Rage Damage. When you make an attack using Strength—with either a weapon or an Unarmed Strike—and deal damage to the target, you gain a bonus to the damage that increases as you gain levels as a Barbarian, as shown in the Rage Damage column of the Barbarian Features table. Strength Advantage. You have Advantage on Strength checks and Strength saving throws. No Concentration or Spells. You can't maintain Concentration, and you can't cast spells. Duration. The Rage lasts until the end of your next turn, and it ends early if you don Heavy armor or have the Incapacitated condition. If your Rage is still active on your next turn, you can extend the Rage for another round by doing one of the following: Make an attack roll against an enemy. Force an enemy to make a saving throw. Take a Bonus Action to extend your Rage. Each time the Rage is extended, it lasts until the end of your next turn. You can maintain a Rage for up to 10 minutes.",
          },{
            name: "unarmored defense",
            description: "While you aren't wearing any armor, your base Armor Class equals 10 plus your Dexterity and Constitution modifiers. You can use a Shield and still gain this benefit.",
          },{
            name: "Weapon mastery",
            description:"Your training with weapons allows you to use the mastery properties of two kinds of Simple or Martial Melee weapons of your choice, such as Greataxes and Handaxes. Whenever you finish a Long Rest, you can practice weapon drills and change one of those weapon choices. When you reach certain Barbarian levels, you gain the ability to use the mastery properties of more kinds of weapons, as shown in the Weapon Mastery column of the Barbarian Features table."
          },
          {
            level: 2,
            features: [{
                name:"Danger Sense",
                description: "You gain an uncanny sense of when things aren't as they should be, giving you an edge when you dodge perils. You have Advantage on Dexterity saving throws unless you have the Incapacitated condition.",
            },{
                name: "Reckless Attack",
                description: "You can throw aside all concern for defense to attack with increased ferocity. When you make your first attack roll on your turn, you can decide to attack recklessly. Doing so gives you Advantage on attack rolls using Strength until the start of your next turn, but attack rolls against you have Advantage during that time."
            }]
          },
          {
            level: 3,
            features: [{
                name:"Barbarian Subclass",
                description: "You gain a Barbarian subclass of your choice. The Path of the Berserker, Path of the Wild Heart, Path of the World Tree, and Path of the Zealot subclasses are detailed after this class’s description. A subclass is a specialization that grants you features at certain Barbarian levels. For the rest of your career, you gain each of your subclass’s features that are of your Barbarian level or lower.",
            },{
                name:"Primal Knowledge",
                description:"You gain proficiency in another skill of your choice from the skill list available to Barbarians at level 1. In addition, while your Rage is active, you can channel primal power when you attempt certain tasks; whenever you make an ability check using one of the following skills, you can make it as a Strength check even if it normally uses a different ability: Acrobatics, Intimidation, Perception, Stealth, or Survival. When you use this ability, your Strength represents primal power coursing through you, honing your agility, bearing, and senses."
            }]
          },
          {
            level: 4,
            features: [{
                name:"Ability Score Improvement",
                description: "You gain the Ability Score Improvement feat or another feat of your choice for which you qualify. You gain this feature again at Barbarian levels 8, 12, and 16.",
            }]
          },
          {
            level: 5,
            features: [{
                name:"Extra Attack",
                description: "You can attack twice instead of once whenever you take the Attack action on your turn.",
            },{
                name: "Fast Movement",
                description:"Your speed increases by 10 feet while you aren't wearing Heavy armor."
            }]
          },
          {
            level: 6,
            features: [{
                name:"Subclass Feature",
                description: "Gain a subclass feature",
            }]
          },
          {
            level: 7,
            features: [{
                name:"Feral Instinct",
                description: "Your instincts are so honed that you have Advantage on Initiative rolls.",
            },{
                name: "Instinctive",
                description:"As part of the Bonus Action you take to enter your Rage, you can move up to half your Speed."
            }]
          },
          {
            level: 8,
            features: [{
                name:"Subclass Feature",
                description: "Gain a subclass feature",
            }]
          },
          {
            level: 9,
            features: [{
                name:"Brutal Strike",
                description: "If you use Reckless Attack, you can forgo any Advantage on one Strength-based attack roll of your choice on your turn. The chosen attack roll mustn't have Disadvantage. If the chosen attack roll hits, the target takes an extra 1d10 damage of the same type dealt by the weapon or Unarmed Strike, and you can cause one Brutal Strike effect of your choice. You have the following effect options. Forceful Blow. The target is pushed 15 feet straight away from you. You can then move up to half your Speed straight toward the target without provoking Opportunity Attacks. Hamstring Blow. The target’s Speed is reduced by 15 feet until the start of your next turn. A target can be affected by only one Hamstring Blow at a time— the most recent one",
            }]
          },
          {
            level: 10,
            features: [{
                name:"Subclass Feature",
                description: "Gain a subclass feature",
            }]
          },
          {
            level: 11,
            features: [{
                name:"Relentless rage",
                description: "Your Rage can keep you fighting despite grievous wounds. If you drop to 0 Hit Points while your Rage is active and don't die outright, you can make a DC 10 Constitution saving throw. If you succeed, your Hit Points instead change to a number equal to twice your Barbarian level. Each time you use this feature after the first, the DC increases by 5. When you finish a Short or Long Rest, the DC resets to 10.",
            }]
          },
          {
            level: 12,
            features: [{
                name:"Subclass Feature",
                description: "Gain a subclass feature",
            }]
          },
          {
            level: 13,
            features: [{
                name:"Improved Brutal Strike",
                description: "You have honed new ways to attack furiously. The following effects are now among your Brutal Strike options. Staggering Blow. The target has Disadvantage on the next saving throw it makes, and it can’t make Opportunity Attacks until the start of your next turn. Sundering Blow. Before the start of your next turn, the next attack roll made by another creature against the target gains a +5 bonus to the roll. An attack roll can gain only one Sundering Blow bonus.",
            }]
          },
          {
            level: 14,
            features: [{
                name:"Subclass Feature",
                description: "Gain a subclass feature",
            }]
          },
          {
            level: 15,
            features: [{
                name:"Persitent Rage",
                description: "When you roll Initiative, you can regain all expended uses of Rage. After you regain uses of Rage in this way, you can’t do so again until you finish a Long Rest. In addition, your Rage is so fierce that it now lasts for 10 minutes without you needing to do anything to extend it from round to round. Your Rage ends early if you have the Unconscious condition (not just the Incapacitated condition) or don Heavy armor.",
            }]
          },
          {
            level: 16,
            features: [{
                name:"Subclass Feature",
                description: "Gain a subclass feature",
            }]
          },
          {
            level: 17,
            features: [{
                name:"Improved Brutal Strike",
                description: "The extra damage of your Brutal Strike increases to 2d10. In addition, you can use two different Brutal Strike effects whenever you use your Brutal Strike feature",
            }]
          },
          {
            level: 18,
            features: [{
                name:"",
                description: "If your total for a Strength check or Strength saving throw is less than your Strength score, you can use that score in place of the total.",
            }]
          },
          {
            level: 19,
            features: [{
                name:"Epic Boon",
                description: "You gain an Epic Boon feat or another feat of your choice for which you qualify. Boon of Irresistible Offense is recommended.",
            }]
          },
          {
            level: 20,
            features: [{
                name:"Primal Champion",
                description: "You embody primal power. Your Strength and Constitution scores increase by 4, to a maximum of 25.",
            }]
          },
        ],
      },
    ],
    subClass: [
      {
        SubName: "Path of the Berserker",
        origin: "official",
        description: "Channel Rage into Violent Fury. Barbarians who walk the Path of the Berserker direct their Rage primarily toward violence. Their path is one of untrammeled fury, and they thrill in the chaos of battle as they allow their Rage to seize and empower them.",
        LVL3: [{
            name: "Frenzy",
            description: "If you use Reckless Attack while your Rage is active, you deal extra damage to the first target you hit on your turn with a Strength-based attack. To determine the extra damage, roll a number of d6s equal to your Rage Damage bonus, and add them together. The damage has the same type as the weapon or Unarmed Strike used for the attack",
        LVL6: [{
            name: "Mindless rage",
            description: "You have Immunity to the Charmed and Frightened conditions while your Rage is active. If you're Charmed or Frightened when you enter your Rage, the condition ends on you.",
              }],
        LVL9: [{
            name: "Relaliation",
            description: "When you take damage from a creature that is within 5 feet of you, you can take a Reaction to make one melee attack against that creature, using a weapon or an Unarmed Strike.",
              }],
        LVL15: [{
            name: "Intimidating Presence",
            description: "As a Bonus Action, you can strike terror into others with your menacing presence and primal power. When you do so, each creature of your choice in a 30-foot Emanation originating from you must make a Wisdom saving throw (DC 8 plus your Strength modifier and Proficiency Bonus). On a failed save, a creature has the Frightened condition for 1 minute. At the end of each of the Frightened creature's turns, the creature repeats the save, ending the effect on itself on a success. Once you use this feature, you can't use it again until you finish a Long Rest unless you expend a use of your Rage (no action required) to restore your use of it..",
              }],
      },
      {
        SubName: "Path of the Totem Warrior",
        origin: "official",
        description: "The Path of the Totem Warrior is a spiritual journey, as the barbarian accepts a spirit animal as guide, protector, and inspiration. In battle, your totem spirit fills you with supernatural might, adding magical fuel to your barbarian rage. Most barbarian tribes consider a totem animal to be kin to a particular clan. In such cases, it is unusual for an individual to have more than one totem animal spirit, though exceptions exist.",
        LVL3: [{
            name: "Totem Spirit",
            description: "At 3rd level, when you adopt this path, you choose a totem spirit and gain its feature. You must make or acquire a physical totem object – an amulet or similar adornment – that incorporates fur or feathers, claws, teeth, or bones of the totem animal. At your option, you also gain minor physical attributes that are reminiscent of your totem spirit. For example, if you have a bear totem spirit, you might be unusually hairy and thick-skinned, or if your totem is the eagle, your eyes turn bright yellow. Your totem animal might be an animal related to those listed here but more appropriate to your homeland. For example, you could choose a hawk or vulture in place of an eagle.",
              TotemAnimal: [{
                    Bear: "While raging, you have resistance to all damage except psychic damage. The spirit of the bear makes you tough enough to stand up to any punishment.",

                    Eagle: "While you're raging and aren't wearing heavy armor, other creatures have disadvantage on opportunity attack rolls against you, and you can use the Dash action as a bonus action on your turn. The spirit of the eagle makes you into a predator who can weave through the fray with ease.",

                    Elk: "While you're raging and aren't wearing heavy armor, your walking speed increases by 15 feet. The spirit of the elk makes you extraordinarily swift.",

                    Tiger: "While raging, you can add 10 feet to your long jump distance and 3 feet to your high jump distance. The spirit of the tiger empowers your leaps.",

                    Wolf: "While you're raging, your friends have advantage on melee attack rolls against any creature within 5 feet of you that is hostile to you. The spirit of the wolf makes you a leader of hunters.",
                }]  
          }],
        LVL6: [{
            name: "Aspect of the Beast",
            description: "At 6th level, you gain a magical benefit based on the totem animal of your choice. You can choose the same animal you selected at 3rd level or a different one.",
            TotemAnimalAddtion1:[{
                Bear: "You gain the might of a bear. Your carrying capacity (including maximum load and maximum lift) is doubled, and you have advantage on Strength checks made to push, pull, lift, or break objects.",

                Eagle: "You gain the eyesight of an eagle. You can see up to 1 mile away with no difficulty, able to discern even fine details as though looking at something no more than 100 feet away from you. Additionally, dim light doesn't impose disadvantage on your Wisdom (Perception) checks.",

                Elk: "Whether mounted or on foot, your travel pace is doubled, as is the travel pace of up to ten companions while they're within 60 feet of you and you're not incapacitated. The elk spirit helps you roam far and fast.",

                Tiger: "You gain proficiency in two skills from the following list: Athletics, Acrobatics, Stealth, and Survival. The cat spirit hones your survival instincts.",

                Wolf: "You gain the hunting sensibilities of a wolf. You can track other creatures while traveling at a fast pace, and you can move stealthily while traveling at a normal pace.",
            }]
              }],
        LVL10: [{
            name: "Spirit Walker",
            description: "At 10th level, you can cast the Commune with Nature spell, but only as a ritual. When you do so, a spiritual version of one of the animals you chose for Totem Spirit or Aspect of the Beast appears to you to convey the information you seek.",
              }],
        LVL14: [{
            name: "Fortified Position",
            description: "At 14th level, you gain a magical benefit based on a totem animal of your choice. You can choose the same animal you selected previously or a different one.",
            TotemAnimalAddtion2: [{
              Bear: "While you're raging, any creature within 5 feet of you that's hostile to you has disadvantage on attack rolls against targets other than you or another character with this feature. An enemy is immune to this effect if it can't see or hear you or if it can't be frightened.",

              Eagle: "While raging, you have a flying speed equal to your current walking speed. This benefit works only in short bursts; you fall if you end your turn in the air and nothing else is holding you aloft.",

              Elk: "While raging, you can use a bonus action during your move to pass through the space of a Large or smaller creature. That creature must succeed on a Strength saving throw (DC 8 + your Strength bonus + your proficiency bonus) or be knocked prone and take bludgeoning damage equal to 1d12 + your Strength modifier.",

              Tiger: "While you're raging, if you move at least 20 feet in a straight line toward a Large or smaller target right before making a melee weapon attack against it, you can use a bonus action to make an additional melee weapon attack against it.",

              Wolf: "While you're raging, you can use a bonus action on your turn to knock a Large or smaller creature prone when you hit it with melee weapon attack.",
            }]
              }],
      },
      {
        SubName: "Path of the Ancestral Guardian",
        origin: "official",
        description: "Some barbarians hail from cultures that revere their ancestors. These tribes teach that the warriors of the past linger in the world as mighty spirits, who can guide and protect the living. When a barbarian who follows this path rages, the barbarian contacts the spirit world and calls on these guardian spirits for aid. Barbarians who draw on their ancestral guardians can better fight to protect their tribes and their allies. In order to cement ties to their ancestral guardians, barbarians who follow this path cover themselves in elaborate tattoos that celebrate their ancestors’ deeds. These tattoos tell sagas of victories against terrible monsters and other fearsome rivals.",
        LVL3: [{
            name: "Ancestral Protector",
            description: "Starting when you choose this path at 3rd level, spectral warriors appear when you enter your rage. While you're raging, the first creature you hit with an attack on your turn becomes the target of the warriors, which hinder its attacks. Until the start of your next turn, that target has disadvantage on any attack roll that isn't against you, and when the target hits a creature other than you with an attack, that creature has resistance to the damage dealt by the attack. The effect on the target ends early if your rage ends.",
              }]
          }],
        LVL6: [{
            name: "Spirit Shield",
            description: "Beginning at 6th level, the guardian spirits that aid you can provide supernatural protection to those you defend. If you are raging and another creature you can see within 30 feet of you takes damage, you can use your reaction to reduce that damage by 2d6. When you reach certain levels in this class, you can reduce the damage by more: by 3d6 at 10th level and by 4d6 at 14th level.",
              }],
        LVL9: [{
            name: "Consult the Spirits",
            description: "At 10th level, you gain the ability to consult with your ancestral spirits. When you do so, you cast the Augury or Clairvoyance spell, without using a spell slot or material components. Rather than creating a spherical sensor, this use of clairvoyance invisibly summons one of your ancestral spirits to the chosen location. Wisdom is your spellcasting ability for these spells. After you cast either spell in this way, you can't use this feature again until you finish a short or long rest.",
              }],
        LVL15: [{
            name: "Vengeful Ancestors",
            description: "At 14th level, your ancestral spirits grow powerful enough to retaliate. When you use your Spirit Shield to reduce the damage of an attack, the attacker takes an amount of force damage that your Spirit Shield prevents.",
              }],
    },
    {
        SubName: "Path of the Battlerager",
        origin: "official",
        description: "Known as Kuldjargh (literally 'axe idiot') in Dwarvish, battleragers are dwarf followers of the gods of war and take the Path of the Battlerager. They specialize in wearing bulky, spiked armor and throwing themselves into combat, striking with their body itself and giving themselves over to the fury of battle.",
        requirments:[Race===Dwarf],

          },
        ],
        LVL3: [{
            name: "Steel Defender",
            description: "By 3rd level, your tinkering has borne you a faithful companion, a steel defender. It's friendly to you and your companions, and it obeys your commands. See its game statistics in the Steel Defender stat block, which uses your proficiency bonus (PB) in several places. You determine the creature's appearance and whether it has two legs or four; your choice has no effect on its game statistics. In combat, the defender shares your initiative count, but it takes its turn immediately after yours. It can move and use its reaction on its own, but the only action it takes on its turn is the Dodge action, unless you take a bonus action on your turn to command it to take another action. That action can be one in its stat block or some other action. If you are incapacitated, the defender can take any action of its choice, not just Dodge. If the Mending spell is cast on it, it regains 2d6 hit points. If it has died within the last hour, you can use your smith's tools as an action to revive it, provided you are within 5 feet of it and you expend a spell slot of 1st level or higher. The steel defender returns to life after 1 minute with all its hit points restored. At the end of a long rest, you can create a new steel defender if you have smith's tools with you. If you already have a defender from this feature, the first one immediately perishes. The defender also perishes if you die.",
              }],
        LVL5: [{
            name: "Extra attack",
            description: "Starting at 5th level, you can attack twice, rather than once, whenever you take the Attack action on your turn.",
              }],
        LVL9: [{
            name: "Arcane Jolt",
            description: "At 9th level, you've learned new ways to channel arcane energy to harm or heal. When either you hit a target with a magic weapon attack or your steel defender hits a target, you can channel magical energy through the strike to create one of the following effects: The target takes an extra 2d6 force damage. Choose one creature or object you can see within 30 feet of the target. Healing energy flows into the chosen recipient, restoring 2d6 hit points to it. You can use this energy a number of times equal to your Intelligence modifier (minimum of once), but you can do so no more than once on a turn. You regain all expended uses when you finish a long rest.",
              }],
        LVL15: [{
            name: "Improved Defender",
            description: "At 15th level, your Arcane Jolt and steel defender become more powerful: The extra damage and the healing of your Arcane Jolt both increase to 4d6. Your steel defender gains a +2 bonus to Armor Class. Whenever your steel defender uses its Deflect Attack, the attacker takes force damage equal to 1d4 + your Intelligence modifier.",
              }],
    },
    {
        SubName: "Cartographer",
        origin: "official",
        description: "An artificer who specializes as an Armorer modifies armor to function almost like a second skin.",
        LVL3: [{
            name: "Tools of the Trade",
            description: "You gain the following benefits. Tool Proficiency. You gain proficiency with Calligrapher’s Supplies and Cartographer’s Tools. If you already have one of these proficiencies, you gain proficiency with one other type of Artisan’s Tools of your choice (or with two other types if you have both). Scroll Crafting. When you scribe a Spell Scroll using the crafting rules in the Player’s Handbook, the amount of time required to craft it is halved.",
              }],
        LVL3:[{
            name:"Adventurer's Atlas",
            description:"Whenever you finish a Long Rest while holding Cartographer’s Tools, you can use that tool to create a set of magical maps by touching at least two creatures (one of whom can be yourself), up to a maximum number of creatures equal to 1 plus your Intelligence modifier (minimum of two creatures). Each target receives a magical map, which constantly updates to show the relative position of all the map holders but is illegible to all others. The maps last until you die or until you use this feature again, at which point any existing maps created by this feature immediately vanish. While carrying the map, a target gains the following benefits. Awareness. The target adds 1d4 to its Initiative rolls. Positioning. The target knows the location of all other map holders that are on the same plane of existence as itself. When casting a spell or creating another effect that requires being able to see the effect’s target, a map holder can target another map holder regardless of sight or cover, so long as the other map holder is still within the effect’s range."
              }],
        LVL3:[{
            name:"Mapping Magic",
            description:"You gain the following benefits. Illuminated Cartography. You can cast Faerie Fire without expending a spell slot, outlining the affected creatures as if in ink. You can do so a number of times equal to your Intelligence modifier (minimum of once), and you regain all expended uses when you finish a Long Rest. Portal Jump. On your turn, you can spend an amount of movement equal to half your Speed (round down) to teleport to an unoccupied space you can see within 10 feet of yourself or within 5 feet of a creature that is within 30 feet of you and holding one of your Adventurer’s Atlas maps. You can’t use this benefit if your Speed is 0."
              }],
        LVL5: [{
            name: "Guided Precision",
            description: "Once per turn, whenever you cast a spell from your Cartographer Spells list or hit a creature affected by your Faerie Fire with an attack roll, you can add your Intelligence modifier to one damage roll of the spell or attack. In addition, taking damage can’t cause you to lose Concentration on Faerie Fire.",
              }],
        LVL9: [{
            name: " Ingenious Movement",
            description: "When you use your Flash of Genius, you or a willing creature of your choice that you can see within 30 feet of yourself can teleport up to 30 feet to an unoccupied space you can see as part of that same Reaction.",
              }],
        LVL15: [{
            name: "Superior Atlas",
            description: "Your Adventurer’s Atlas improves, gaining the following benefits. Safe Haven. When a map holder would be reduced to 0 Hit Points but not killed outright, that creature can destroy its map. The creature’s Hit Points instead change to a number equal to twice your Artificer level, and the creature is teleported to an unoccupied space within 5 feet of you or another map holder of its choice. Unerring Path. If you are one of the map holders for your Adventurer’s Atlas, you can cast Find the Path without expending a spell slot, without preparing the spell, and without needing spell components. Once you use this benefit, you can’t use it again until you finish a Long Rest.",
              }],
    },
    ]
  

    //   [
    //     "Path of the Battlerager",
    //     "official",
    //     "Spiked armor deals damage on grapple. Reckless Abandon adds temp HP on Reckless Attack. Requires Dwarf.",
    //   ],
    //   [
    //     "Path of the Storm Herald",
    //     "official",
    //     "Aura of lightning, fire, or cold. Desert: fire damage; Sea: lightning; Tundra: temp HP to allies.",
    //   ],
    //   [
    //     "Path of the Zealot",
    //     "official",
    //     "Divine Fury: extra radiant/necrotic damage. Warrior of the Gods: resurrection spells use no material components. Rage at death.",
    //   ],
    //   [
    //     "Path of the Beast",
    //     "official",
    //     "Beast Aspect: claws, bite, or tail. Bestial Soul: swim/climb speed or jump. Call the Hunt: allies gain temp HP.",
    //   ],
    //   [
    //     "Path of Wild Magic",
    //     "official",
    //     "Wild Surge: random magical effects when raging. Magic Awareness: detect spells. Unstable Backlash: redirect damage to Wild Surge.",
    //   ],
    //   [
    //     "Path of the Juggernaut",
    //     "Homebrew",
    //     "Unstoppable: cannot be knocked prone while raging. Pulverizing Blow: knock enemies back 15ft on hit. Overwhelming Cleave: attack multiple creatures in a line. Juggernaut's Rush: charge through enemies.",
    //   ],
    //   [
    //     "Path of the Dragon",
    //     "Homebrew",
    //     "Draconic Rage: breath weapon during rage, choose damage type. Dragon Hide: natural AC. Frightful Presence: frighten enemies on rage entry. Wings at 14th level.",
    //   ],
    // ],
  // },
// if (Options== "Character-inputs"){
// let CharacterInputs = [
//   {
//     //Character header inputs
//     name: "",
//     level: "",
//     background: "",
//     PlayerName: "",
//     Race: "",
//     Alignment: "",
//     XP: "",
//     //Main Character inputs
//     Procficiency: "",
//     inspiration: false,
//     Strength: "",
//     Dexterity: "",
//     Constitution: "",
//     Intelligence: "",
//     Wisdom: "",
//     Charisma: "",
//     //Hit point and AC stuff
//     ArmorClass: "",
//     Initiative: "",
//     Speed: 30,
//     HitPoints: "",
//     //Attacks and Spells
//     AttackName: "",
//     ATKBonus: "",
//     DamageType: "",
//   },
// ]};

// Create Class options
CLASS_DATA.forEach((characterClass) => {
  const option = document.createElement("option");

  option.value = characterClass.ClassName;
  option.textContent = characterClass.ClassName;

  classSelect.appendChild(option);
});

// When Class changes
classSelect.addEventListener("change", () => {
  subclassSelect.innerHTML = `<option value="">Select a Subclass</option>`;

  subclassDescription.textContent = "";

  const selectedClass = CLASS_DATA.find(
    (characterClass) => characterClass.ClassName === classSelect.value,
  );

  if (!selectedClass) return;

  selectedClass.subClass.forEach((subclass, index) => {
    const option = document.createElement("option");

    option.value = String(index);
    option.textContent = subclass[0];

    subclassSelect.appendChild(option);
  });
});

// When Subclass changes
subclassSelect.addEventListener("change", () => {
  const selectedClass = CLASS_DATA.find(
    (characterClass) => characterClass.ClassName === classSelect.value,
  );
  const selectedSubclass =
    selectedClass?.subClass[Number(subclassSelect.value)];

  subclassDescription.textContent =
    subclassSelect.value === ""
      ? ""
      : (selectedSubclass?.[selectedSubclass.length - 1] ?? "");
});

function createCharacterSheet() {
  const selectedClass = CLASS_DATA.find(
    (characterClass) => characterClass.ClassName === classSelect.value,
  );
  if (!selectedClass) {
    classSelect.focus();
    return;
  }

  const selectedSubclass =
    subclassSelect.value === ""
      ? null
      : selectedClass.subClass[Number(subclassSelect.value)];
  const sheet = document.getElementById("character-sheet");
  const name = document.getElementById("CharacterName").value.trim();
  const level = document.getElementById("LV").value;
  const primaryAttributes = Array.isArray(selectedClass.primaryAttribute)
    ? selectedClass.primaryAttribute.join(", ")
    : selectedClass.primaryAttribute;

  sheet.replaceChildren();

  const heading = document.createElement("h2");
  heading.textContent = name || "Unnamed Character";
  sheet.appendChild(heading);

  const classDetails = document.createElement("p");
  classDetails.textContent = `${selectedClass.ClassName}${level ? ` — Level ${level}` : ""}`;
  sheet.appendChild(classDetails);

  const hitDie = document.createElement("p");
  hitDie.textContent = `Hit Die: d${selectedClass.hitDice}`;
  sheet.appendChild(hitDie);

  if (primaryAttributes) {
    const attributes = document.createElement("p");
    attributes.textContent = `Primary Attributes: ${primaryAttributes}`;
    sheet.appendChild(attributes);
  }

  if (selectedSubclass) {
    const subclassHeading = document.createElement("h3");
    subclassHeading.textContent = selectedSubclass[0];
    sheet.appendChild(subclassHeading);

    const subclassDescription = document.createElement("p");
    subclassDescription.textContent =
      selectedSubclass[selectedSubclass.length - 1];
    sheet.appendChild(subclassDescription);
  }
}

const backgrounddisplay = document.getElementById("backgroundinput");
const backGround = [
  ["Acolyte", "Insight (Wis), Religion (Int)", "none", "15 gp"],
  ["Anthropologist", "Insight (Wis), Religion (Int)", "none", "10 gp"],
  [
    "Archaeologist",
    "History (Int), Survival (Wis)",
    "Any x1	Choose 1: cartographers tools, navigators tools",
    "25 gp",
  ],
  [
    "Athlete",
    "Acrobatics (Dex), Athletics (Str)",
    "Any x1	Vehicles (Land)",
    "10 gp",
  ],
  [
    "Azorius Functionary",
    "Insight (Wis), Intimidation (Cha)",
    "Any x2	None",
    "10 gp",
  ],
  [
    "Black Fist Double Agent",
    "CoS (AL)	Deception (Cha), Insight (Wis)",
    "Any X2; Disguise kit, and choose 1: artisans tools x1, gaming set x1",
    "15 gp",
  ],
  [
    "Boros Legionnaire",
    "Athletics (Str), Intimidation (Cha)",
    "Choose 1: Celestial, Draconic, Goblin, Minotaur	Choose 1: cartographers tools, navigators tools",
    "2 gp",
  ],
  [
    "Caravan Specialist",
    "Animal Handling (Wis), Survival (Wis)",
    "Any x1	Vehicles (land)",
    "10 gp",
  ],
  [
    "Celebrity Adventurers Scion",
    "Perception (Wis), Performance (Cha)",
    "Any x2	Disguise kit",
    "30 gp",
  ],
  [
    "Charlatan",
    ",Deception (Cha), Sleight of Hand (Dex)",
    "Disguise kit, forgery kit",
    "15 gp",
  ],
  ["City Watch", "Athletics (Str), Insight (Wis)", "None", "10 gp"],
  [
    "Clan Crafter",
    "History (Int), Insight (Wis)",
    "Any x1	Artisans tools",
    "15 gp",
  ],
  [
    "Cloistered Scholar",
    "History (Int)",
    "choose 1: Arcana (Int), Nature (Int), Religion (Int)",
    "10 gp",
  ],
  [
    "Cormanthor Refugee",
    "Nature (Int), Survival (Wis)",
    "Artisans tools",
    "5 gp",
  ],
  ["Courtier", "Insight (Wis), Persuasion (Cha)", "None", "5 gp"],
  [
    " Criminal",
    "Deception (Cha), Stealth (Dex)",
    "Gaming set x1, thieves tools",
    "15 gp",
  ],
  ["Dimir Operative", "Deception (Cha), Stealth (Dex)", "None", "Special"],
  [
    "Dragon Casualty",
    "Intimidation (Cha), Survival (Wis)",
    "Special (see page)",
    "5 gp",
  ],
  ["Earthspur Miner", "Athletics (Str), Survival (Wis)", "None", "5 gp"],
  [
    "Entertainer",
    "Acrobatics (Dex), Performance (Cha)",
    "Disguise kit, musical instrument x1",
    "15 gp",
  ],
  ["Faceless", "Deception (Cha), Intimidation (Cha)", "Disguise kit", "10 gp"],
  [
    "Faction Agent",
    "Insight (Wis), and choose 1: special (see page)",
    "None",
    "15 gp",
  ],
  [
    "Failed Merchant",
    "Investigation (Int), Persuasion (Cha)",
    "Artisans tools x1",
    "10 gp",
  ],
  [
    "Far Traveler",
    "Insight (Wis), Perception (Wis)",
    "Choose 1: musical instrument x1, gaming set x1",
    "5 gp",
  ],
  [
    "Feylost",
    "Deception (Cha), Survival (Wis)",
    "Musical instrument x1",
    "8 gp",
  ],
  ["Fisher", "History (Int), Survival (Wis)", "None", "10 gp"],
  [
    "Folk Hero",
    "Animal Handling (Wis), Survival (Wis)",
    "Artisans tools x1, vehicles (land)",
    "10 gp",
  ],
  ["Gambler", "Deception (Cha), Insight (Wis)", "Gaming set x1", "15 gp"],
  [
    "Gate Urchin",
    "Deception (Cha), Sleight of Hand (Dex)",
    "Musical instrument x1, thieves tools",
    "10 gp",
  ],
  ["Gate Warden", "Persuasion (Cha), Survival (Wis)", "None", "10 gp"],
  ["Giant Foundling", "Intimidation (Cha), Survival (Wis)", "None", "10 gp"],
  ["Golgari Agent", "Nature (Int), Survival (Wis)", "Poisoners Kit", "10 gp"],
  [
    "Grinner",
    "Deception (Cha), Performance (Cha)",
    "Musical instrument x1, thieves tools",
    "15 gp",
  ],
  ["Gruul Anarch", "Animal Handling (Wis), Athletics (Str)", "None", "10 gp"],
  [
    "Guild Artisan	",
    "Insight (Wis), Persuasion (Cha)",
    "Artisans tools x1",
    "15 gp",
  ],
  [
    "Harborfolk",
    "Athletics (Str), Sleight of Hand (Dex)",
    "Gaming set x1, vehicles (water)",
    "5 gp",
  ],
  [
    "Haunted One",
    "Choose 2: Arcana (Int), Investigation (Int), Religion (Int), Survival (Wis)",
    "None",
    "1 sp",
  ],
  ["Hermit", "Medicine (Wis), Religion (Int)", "Herbalism kit", "5 gp"],
  [
    "Hillsfar Merchant",
    "Insight (Wis), Persuasion (Cha)",
    "Vehicles (land), vehicles (water)",
    "25 gp",
  ],
  [
    "Hillsfar Smuggler",
    "Perception (Wis), Stealth (Dex)",
    "Forgery kit",
    "5 gp",
  ],
  ["House Agent", "Investigation (Int), Persuasion (Cha)", "none", "20 gp"],
  [
    "Inheritor",
    "Survival (Wis), and choose 1: Arcana (Int), History (Int), Religion (Int)",
    "Gaming set x1, musical instrument x1",
    "15 gp",
  ],
  [
    "Initiate",
    "Athletics (Str), Intimidation (Cha)",
    "Gaming set x1, vehicles (land)",
    "15 gp",
  ],
  [
    "Inquisitor",
    "Investigation (Int), Religion (Int)",
    "Artisans tools x1, thieves tools",
    "15 gp",
  ],
  [
    "Investigator",
    "Choose 2: Insight (Wis), Investigation (Int), Perception (Wis)",
    "Disguise kit, thieves tools",
    "10 gp",
  ],
  [
    "Iron Route Bandit",
    "Animal Handling (Wis), Stealth (Dex)",
    "Gaming set x1, vehicles (land)",
    "5 gp",
  ],
  [
    "Izzet Engineer",
    "Arcana (Int), Investigation (Int)",
    "Artisans tools x1",
    "5 gp",
  ],
  [
    "Knight of the Order",
    "Persuasion (Cha)",
    "Choose 1: gaming set x1, musical instrument",
    "10 gp",
  ],
  ["Knight of Solamnia", "Athletics (Str), Survival (Wis)", "None", "10 gp"],
  ["Lorehold Student", "History (Int), Religion (Int)", "None", "15 gp"],
  ["Mage of High Sorcery", "Arcana (Int), History (Int)", "None", "10 gp"],
  [
    "Marine",
    "Athletics (Str), Survival (Wis)",
    "Vehicles (water, land)",
    "10 gp",
  ],
  [
    "Mercenary Veteran",
    "Athletics (Str), Persuasion (Cha)",
    "Gaming set x1, vehicles (land)",
    "10 gp",
  ],
  [
    "Mulmaster Aristocrat",
    "Deception (Cha), Performance (Cha)",
    "Artisans tools x1, musical instrument x1",
    "10 gp",
  ],
  ["Noble", "History (Int), Persuasion (Cha)", "Gaming set x1", "25 gp"],
  [
    "Orzhov Representative",
    "Intimidation (Cha), Religion (Int)",
    "None",
    "1 pp",
  ],
  [
    "Outlander",
    "Athletics (Str), Survival (Wis)",
    "Any x1	Musical instrument",
    "10 gp",
  ],
  [
    "Phlan Insurgent",
    "Stealth (Dex), Survival (Wis)",
    "Artisans tools x1, vehicles (land)",
    "5 gp",
  ],
  [
    "Phlan Refugee",
    "Athletics (Str), Insight (Wis)",
    "Artisans tools",
    "15 gp",
  ],
  ["Plaintiff", "Medicine (Wis), Persuasion (Cha)", "Artisans tools", "20 gp"],
  ["Planar Philosopher", "Arcana (Int), Persuasion (Cha)", "None", "10 gp"],
  [
    "Prismari Student",
    "Acrobatics (Dex), Performance (Cha)",
    "Choose 1: musical instrument x1, artisans tools x1",
    "10 gp",
  ],
  [
    "Quandrix Student",
    "Arcana (Int), Nature (Int)",
    "Artisans tools x1",
    "15 gp",
  ],
  [
    "Rakdos Cultist",
    "Acrobatics (Dex), Performance (Cha)",
    "Musical instrument x1",
    "10 gp",
  ],
  [
    "Rival Intern",
    "History (Int), Investigation (Int)",
    "Artisans tools x1",
    "10 gp",
  ],
  ["Rune Carver", "History (Int), Perception (Wis)", "None", "10 gp"],
  ["Sage", "Arcana (Int), History (Int)", "None", "10 gp"],
  [
    "Sailor",
    "Athletics (Str), Perception (Wis)",
    "Navigators tools, vehicles (water)",
    "10 gp",
  ],
  [
    "Secret Identity",
    "Deception (Cha), Stealth (Dex)",
    "Disguise kit, forgery kit",
    "5 gp",
  ],
  [
    "Selesnya Initiate",
    "Nature (Int), Persuasion (Cha)",
    "Choose 1: artisans tools x1, musical instrument x1",
    "5 gp",
  ],
  [
    "Shade Fanatic",
    "Deception (Cha), Intimidation (Cha)",
    "Forgery kit",
    "15 gp",
  ],
  [
    "Shipwright",
    "History (Int), Perception (Wis)",
    "Carpenters tools, vehicles (water)",
    "10 gp",
  ],
  ["Silverquill", "Intimidation (Cha), Persuasion (Cha)", "None", "15 gp"],
  ["Simic Scientist", "Arcana (Int), Medicine (Wis)", "None", "10 gp"],
  ["Smuggler", "Athletics (Str), Deception (Cha)", "Vehicles (water)", "15 gp"],
  [
    "Soldier",
    "Athletics (Str), Intimidation (Cha)",
    "Gaming set x1, vehicles (land)",
    "10 gp",
  ],
  [
    "Stojanow Prisoner",
    "Deception (Cha), Perception (Wis)",
    "Gaming set x1, thieves tools",
    "10 gp",
  ],
  [
    "Ticklebelly Nomad",
    "Animal handling (Wis), Nature (Int)",
    "Herbalism kit",
    "5 gp",
  ],
  [
    "Trade Sheriff",
    "Investigation (Int), Persuasion (Cha)",
    "Thieves tools",
    "17 gp",
  ],
  [
    "Urban Bounty Hunter",
    "Choose 2: Deception (Cha), Insight (Wis), Persuasion (Cha), Stealth (Dex)",
    "Choose 2: gaming set x1, musical instrument x1, thieves tools",
    "20 gp",
  ],
  [
    "Urchin",
    "Sleight of Hand (Dex), Stealth (Dex)",
    "Disguise kit, thieves tools",
    "10 gp",
  ],
  [
    "Uthgardt Tribe Member",
    "Athletics (Str), Survival (Wis)",
    "Any x1	Choose 1: artisans tools x1, musical instrument x1",
    "10 gp",
  ],
  [
    "Vizier",
    "History (Int), Religion (Int)",
    "Artisans tools x1, musical instrument x1",
    "25 gp",
  ],
  [
    "Volstrucker Agent",
    "Deception (Cha), Stealth (Dex)",
    "Poisoners kit",
    "10 gp",
  ],
  [
    "Waterdhavian Noble",
    "History (Int), Persuasion (Cha)",
    "Choose 1: gaming set x1, musical instrument x1",
    "20 gp",
  ],
  [
    "Witchlight Hand",
    "Performance (Cha), Sleight of Hand (Dex)",
    "Choose 1: disguise kit, musical instrument x1",
    "8 gp",
  ],
  [
    "Witherbloom Student",
    "Nature (Int), Survival (Wis)",
    "Any x1	Herbalism kit",
    "15 gp",
  ],
];

const selectedBackground = backgrounddisplay?.value ?? "";
const Backgrounddisplay = backGround.find(
  ([backgroundName]) =>
    backgroundName.trim().toLowerCase() ===
    selectedBackground.trim().toLowerCase(),
);
