const classSelect = document.getElementById("classSelect");
const subclassSelect = document.getElementById("SubclassSelect");
const subclassDescription = document.getElementById("subclassDescription");
const raceSelect = document.getElementById("RaceSelect");
const subraceSelect = document.getElementById("SubraceSelect");
const backgroundSelect = document.getElementById("backgroundinput");
const alignmentSelect = document.getElementById("AlignmentChart");
const nameInput = document.getElementById("Name");
const levelInput = document.getElementById("LVLSelect");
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
        }],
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
        LVL10: [{
            name: "Consult the Spirits",
            description: "At 10th level, you gain the ability to consult with your ancestral spirits. When you do so, you cast the Augury or Clairvoyance spell, without using a spell slot or material components. Rather than creating a spherical sensor, this use of clairvoyance invisibly summons one of your ancestral spirits to the chosen location. Wisdom is your spellcasting ability for these spells. After you cast either spell in this way, you can't use this feature again until you finish a short or long rest.",
              }],
        LVL14: [{
            name: "Vengeful Ancestors",
            description: "At 14th level, your ancestral spirits grow powerful enough to retaliate. When you use your Spirit Shield to reduce the damage of an attack, the attacker takes an amount of force damage that your Spirit Shield prevents.",
              }],
    },
    {
        SubName: "Path of the Battlerager",
        origin: "official",
        description: "Known as Kuldjargh (literally 'axe idiot') in Dwarvish, battleragers are dwarf followers of the gods of war and take the Path of the Battlerager. They specialize in wearing bulky, spiked armor and throwing themselves into combat, striking with their body itself and giving themselves over to the fury of battle.",
        requirements: "Dwarf",
        LVL3: [{
            name: "battleRanger Armor",
            description: "When you choose this path at 3rd level, you gain the ability to use spiked armor as a weapon./n While you are wearing spiked armor and are raging, you can use a bonus action to make one melee weapon attack with your armor spikes against a target within 5 feet of you. If the attack hits, the spikes deal 1d4 piercing damage. You use your Strength modifier for the attack and damage rolls. /n Additionally, when you use the Attack action to grapple a creature, the target takes 3 piercing damage if your grapple check succeeds.",
              }],
        LVL6: [{
            name: "Reckless Abandon",
            description: "Beginning at 6th level, when you use Reckless Attack while raging, you also gain temporary hit points equal to your Constitution modifier (minimum of 1). They vanish if any of them are left when your rage ends.",
              }],
        LVL10: [{
            name: "Battleranger Charge",
            description: "Beginning at 10th level, you can take the Dash action as a bonus action while you are raging.",
              }],
        LVL14: [{
            name: "Spiked Retribution",
            description: "Starting at 14th level, when a creature within 5 feet of you hits you with a melee attack, the attacker takes 3 piercing damage if you are raging, aren't incapacitated, and are wearing spiked armor.",
              }],
    },
    {
        SubName: "Path of the Storm Herald",
        origin: "official",
        description: "Barbarians who follow the Path of the Storm Herald learn to harness their Rage into a mantle of primal magic that swirls around them like a storm. When in their Rage, these Barbarians tap into the elemental forces of nature to create powerful magical effects.",
        LVL3: [{
            name: "Storm Aura",
            description: "Whenever you activate your Rage, choose Desert, Sea, or Tundra. You extend an aura in a 10-foot Emanation originating from yourself for the duration of your Rage. Your aura has an effect that activates when you enter your Rage, and you can activate the effect again on each of your turns as a Bonus Action. Your aura’s effect depends on the chosen environment, as detailed below. If your aura’s effect requires a saving throw, the DC equals 8 plus your Proficiency bonus plus your Constitution modifier.",
            AuraOptions: [{
                desert: " When this effect is activated, roll a number of d4s equal to your Rage Damage bonus, and add them together. Each creature in the aura must succeed on a Dexterity saving throw or take Fire damage equal to the number rolled. You can choose one creature you can see in your aura to automatically succeed on this saving throw",
                Sea: "When this effect is activated, roll a number of d6s equal to your Rage Damage bonus, and add them together. You can then hurl a bolt of lightning at one other creature you can see within your aura. The target makes a Dexterity saving throw, taking Lightning damage equal to the number rolled on a failed save, or half as much damage on a successful one.",
                Tundra: "When this effect is activated, roll a number of d4s equal to your Rage Damage bonus, and add them together. You can choose one other creature you can see within your aura to harry with icy spirits. The target must succeed on a Strength saving throw or it subtracts the number rolled from the next damage roll it makes before the start of your next turn.",
            }],
              }],
        LVL6:[{
            name:"Storm Soul",
            description:"The storm grants you benefits even when your aura isn’t active. The benefits are based on the environment you chose for your Storm Aura the last time you entered your Rage.",
            AuraOptions: [{
              desert: "You gain Resistance to Fire damage. As a Magic action, you can touch a flammable object that isn’t being worn or carried by anyone else and cause the object to start burning.",
              Sea: "You gain Resistance to Fire damage. As a Magic action, you can touch a flammable object that isn’t being worn or carried by anyone else and cause the object to start burning.",
              Tundra: "You gain Resistance to Fire damage. As a Magic action, you can touch a flammable object that isn’t being worn or carried by anyone else and cause the object to start burning.",
            }]
              }],
        LVL10:[{
            name:"Shielding Storm",
            description:"You can use your mastery of the storm to protect others. Each creature of your choice within your Storm Aura has the damage Resistance you have from the Storm Soul feature."
              }],
        LVL14: [{
            name: "Raging Storm",
            description: "The power of the storm you channel grows mightier, lashing out at your foes. The effect is based on the environment you choose for your Storm Aura.",
            AuraOptions:[{
              desert:"Once per turn, when a creature you can see fails its saving throw against your Storm Aura effect, you can cause it to start burning for 1 minute or until your Rage ends. A burning creature takes an extra 1d4 Fire damage (2d4 Fire damage total) at the start of each of its turns.",
              Sea:"Whether the target fails or succeeds on its saving throw against your Storm Aura effect, a bolt of lightning leaps from the target to another target of your choice, which must be within 30 feet of the first target. The new target makes the same Dexterity saving throw as the first target.",
              Tundra: "Once per turn, when a creature you can see fails its saving throw against your Storm Aura effect, you can cause it to take 2d4 Cold damage and its Speed is halved until the end of its next turn.",
            }]
              }],
              
    },
    {
      SubName: "Path of the Zealot",
        origin: "official",
        description: "Barbarians who walk the Path of the Zealot receive boons from a god or pantheon. These Barbarians experience their Rage as an ecstatic episode of divine union that infuses them with power. They are often allies to the priests and other followers of their god or pantheon.",
        LVL3: [{
            name: "Storm Aura",
            description: "You can channel divine power into your strikes. On each of your turns while your Rage is active, the first creature you hit with a weapon or an Unarmed Strike takes extra damage equal to 1d6 plus half your Barbarian level (round down). The extra damage is Necrotic or Radiant; you choose the type each time you deal the damage."
              }],
        LVL3: [{
          name:"Warrior of the gods",
          description: "A divine entity helps ensure you can continue the fight. You have a pool of four d12s that you can spend to heal yourself. As a Bonus Action, you can expend dice from the pool, roll them, and regain a number of Hit Points equal to the roll’s total. Your pool regains all expended dice when you finish a Long Rest. The pool's maximum number of dice increases by one when you reach Barbarian levels 6 (5 dice), 12 (6 dice), and 17 (7 dice)."
        }],
        LVL6:[{
            name:"Fanatical Focus",
            description:"Once per active Rage, if you fail a saving throw, you can reroll it with a bonus equal to your Rage Damage bonus, and you must use the new roll.",
              }],
        LVL10:[{
            name:"Zealous Presense",
            description:"As a Bonus Action, you unleash a battle cry infused with divine energy. Up to ten other creatures of your choice within 60 feet of you gain Advantage on attack rolls and saving throws until the start of your next turn. Once you use this feature, you can’t use it again until you finish a Long Rest unless you expend a use of your Rage (no action required) to restore your use of it."
              }],
        LVL14: [{
            name: "Raging Storm",
            description: "When you activate your Rage, you can assume the form of a divine warrior. This form lasts for 1 minute or until you drop to 0 Hit Points. Once you use this feature, you can't do so again until you finish a Long Rest. While in this form, you gain the benefits below.",
            Benifits:[{
              Flight: "You have a Fly Speed equal to your Speed and can hover.",
              resistance: "You have Resistance to Necrotic, Psychic, and Radiant damage.",
              Revivication: " When a creature within 30 feet of you would drop to 0 Hit Points, you can take a Reaction to expend a use of your Rage to instead change the target’s Hit Points to a number equal to your Barbarian level.",
            }]
              }],
              
    },
    {
      name: "Path of the beast",
      origin: "official",
      description: "Barbarians who walk the Path of the Beast draw their rage from a bestial spark burning within their souls. That beast bursts forth in the throes of rage, physically transforming the barbarian. Such a barbarian might be inhabited by a primal spirit or be descended from shape-shifters. You can choose the origin of your feral might or determine it by rolling on the Origin of the Beast table.",
      BeastOFOrigin:[{
        1:"One of your parents is a lycanthrope, and you've inherited some of their curse.",
        2:"You are descended from an archdruid and inherited the ability to partially change shape.",
        3:"A fey spirit gifted you with the ability to adopt different bestial aspects.",
        4:"An ancient animal spirit dwells within you, allowing you to walk this path.",
      }],
      LVL3: [{
        name: "Form of the beast",
        description: "Starting when you choose this path at 3rd level, when you enter your rage, you can transform, revealing the bestial power within you. Until the rage ends, you manifest a natural weapon. It counts as a simple melee weapon for you, and you add your Strength modifier to the attack and damage rolls when you attack with it, as normal. You choose the weapon’s form each time you rage:",
        BeastForm: [{
          Bite: "Your mouth transforms into a bestial muzzle or great mandibles (your choice). It deals 1d8 piercing damage on a hit. Once on each of your turns when you damage a creature with this bite, you regain a number of hit points equal to your proficiency bonus, provided you have less than half your hit points when you hit.",
          Claws: "Each of your hands transforms into a claw, which you can use as a weapon if it’s empty. It deals 1d6 slashing damage on a hit. Once on each of your turns when you attack with a claw using the Attack action, you can make one additional claw attack as part of the same action.",
          Tail: "You grow a lashing, spiny tail, which deals 1d8 piercing damage on a hit and has the reach property. If a creature you can see within 10 feet of you hits you with an attack roll, you can use your reaction to swipe your tail and roll a d8, applying a bonus to your AC equal to the number rolled, potentially causing the attack to miss you.",
        }],
      }],
      LVL6: [{
        name: "Beastial Soul",
        description:"Beginning at 6th level, the feral power within you increases, causing the natural weapons of your Form of the Beast to count as magical for the purpose of overcoming resistance and immunity to nonmagical attacks and damage. You can also alter your form to help you adapt to your surroundings. When you finish a short or long rest, choose one of the following benefits, which lasts until you finish a short or long rest:",
        Benifits: [{
          1: "You gain a swimming speed equal to your walking speed, and you can breathe underwater.",
          2: "You gain a climbing speed equal to your walking speed, and you can climb difficult surfaces, including upside down on ceilings, without needing to make an ability check.",
          3: "When you jump, you can make a Strength (Athletics) check and extend your jump by a number of feet equal to the check’s total. You can make this special check only once per turn.",
        }]
      }],
      LVL10: [{
        name: "Infectious Fury",
        description: "At 10th level, when you hit a creature with your natural weapons while you are raging, the beast within you can curse your target with rabid fury. The target must succeed on a Wisdom saving throw (DC equal to 8 + your Constitution modifier + your proficiency bonus) or suffer one of the following effects (your choice): The target must use its reaction to make a melee attack against another creature of your choice that you can see, Target takes 2d12 psychic damage. You can use this feature a number of times equal to your proficiency bonus, and you regain all expended uses when you finish a long rest.",
      }],
      LVL14: [{
        name: "Call the Hunt",
        description: "At 14th level, the beast within you grows so powerful that you can spread its ferocity to others and gain resilience from them joining your hunt. When you enter your rage, you can choose a number of other willing creatures you can see within 30 feet of you equal to your Constitution modifier (minimum of one creature). You gain 5 temporary hit points for each creature that accepts this feature. Until the rage ends, the chosen creatures can use the following benefit once on each of their turns: when the creature hits a target with an attack roll and deals damage to it, the creature can roll a d6 and gain a bonus to the damage equal to the number rolled. You can use this feature a number of times equal to your proficiency bonus, and you regain all expended uses when you finish a long rest.",
      }],
    },
    {
      name:"Path of Wild Magic",
      origin: "official",
      description: "",
      LVL3: [{
        name: "Magic Awareness",
        description: "When you choose this path at 3rd level, as an action, you can open your awareness to the presence of concentrated magic. Until the end of your next turn, you know the location of any spell or magic item within 60 feet of you that isn’t behind total cover. When you sense a spell, you learn which school of magic it belongs to. You can use this feature a number of times equal to your proficiency bonus, and you regain all expended uses when you finish a long rest.",
      }],
      LVL3: [{
        name: "Wild Surge",
        description: "Also at 3rd level, the magical energy roiling inside you sometimes erupts from you. When you enter your rage, roll on the Wild Magic table (1D8) to determine the magical effect produced. If the effect requires a saving throw, the DC equals 8 + your proficiency bonus + your Constitution modifier.",
        WildMagicTable: [{
          1: "Each creature of your choice that you can see within 30 feet of you must succeed on a Constitution saving throw or take 1d12 necrotic damage. You also gain 1d12 temporary hit points.",
          2: "You teleport up to 30 feet to an unoccupied space you can see. Until your rage ends, you can use this effect again on each of your turns as a bonus action.",
          3: "An intangible spirit, which looks like a flumph or a pixie (your choice), appears within 5 feet of one creature of your choice that you can see within 30 feet of you. At the end of the current turn, the spirit explodes, and each creature within 5 feet of it must succeed on a Dexterity saving throw or take 1d6 force damage. Until your rage ends, you can use this effect again, summoning another spirit, on each of your turns as a bonus action.",
          4: "Magic infuses one weapon of your choice that you are holding. Until your rage ends, the weapon's damage type changes to force, and it gains the light and thrown properties, with a normal range of 20 feet and a long range of 60 feet. If the weapon leaves your hand, the weapon reappears in your hand at the end of the current turn",
          5: "Whenever a creature hits you with an attack roll before your rage ends, that creature takes 1d6 force damage, as magic lashes out in retribution.",
          6: "Until your rage ends, you are surrounded by multicolored, protective lights; you gain a +1 bonus to AC, and while within 10 feet of you, your allies gain the same bonus.",
          7: "Flowers and vines temporarily grow around you; until your rage ends, the ground within 15 feet of you is difficult terrain for your enemies.",
          8: "A bolt of light shoots from your chest. Another creature of your choice that you can see within 30 feet of you must succeed on a Constitution saving throw or take 1d6 radiant damage and be blinded until the start of your next turn. Until your rage ends, you can use this effect again on each of your turns as a bonus action.",
        }]
      }],
      LVL6: [{
        name: "Bolstering Magic",
        description: "Beginning at 6th level, you can harness your wild magic to bolster yourself or a companion. As an action, you can touch one creature (which can be yourself) and confer one of the following benefits of your choice to that creature: For 10 minutes, the creature can roll a d3 whenever making an attack roll or an ability check and add the number rolled to the d20 roll, Or Roll a d3. The creature regains one expended spell slot, the level of which equals the number rolled or lower (the creature’s choice). Once a creature receives this benefit, that creature can’t receive it again until after a long rest. You can take this action a number of times equal to your proficiency bonus, and you regain all expended uses when you finish a long rest.",
      }],
      LVL10:[{
        name: "Unstable BackLash",
        description: "At 10th level, when you are imperiled during your rage, the magic within you can lash out; immediately after you take damage or fail a saving throw while raging, you can use your reaction to roll on the Wild Magic table and immediately produce the effect rolled. This effect replaces your current Wild Magic effect.",
      }],
      LVL14: [{
        name: "Controlled Surge",
        description: "At 14th level, whenever you roll on the Wild Magic table, you can roll the die twice and choose which of the two effects to unleash. If you roll the same number on both dice, you can ignore the number and choose any effect on the table",
      }]
    },
    {
      name:"Path of the Juggernaut",
      origin: "HomeBrew",
      description: "Juggernaut barbarians are siege engines in their own right, able to stand their ground and move their foes into positions of weakness. While raging, they make any battlefield their domain, shoving foes over mountainsides and destroying even the strongest structures with their attacks.",
      LVL3: [{
        name: "Thunderous Blows",
        description: "Starting when you choose this path at 3rd level, your rage instills you with the strength to batter around your foes, making any battlefield your domain. Once per turn while raging, when you damage a creature with a melee attack, you can force the target to make a Strength saving throw (DC 8 + your proficiency bonus + your Strength modifier). On a failure, you push the target 5 feet away from you, and you can choose to immediately move 5 feet into the target’s previous position.",
      }],
      LVL3: [{
        name: "Stance of the Mountain",
        description: "You harness your fury to anchor your feet to the earth, shrugging off the blows of those who wish to topple you. Upon choosing this path at 3rd level, you cannot be knocked prone while raging unless you become unconscious.",
      }],
      LVL6:[{
        name: "Demolishing Might",
        description: "Beginning at 6th level, you can muster destructive force with your assault, shaking the core of even the strongest structures. All of your melee attacks gain the siege property (your attacks deal double damage to objects and structures). Your melee attacks against creatures of the construct type deal an additional 1d8 weapon damage",
      }],
      LVL10:[{
        name: "OverWhelming Cleave",
        description: "Upon reaching 10th level, you wade into armies of foes, great swings of your weapon striking any who threaten you. When you make a weapon attack while raging, you can make another attack as a bonus action with the same weapon against a different creature that is within 5 feet of the original target and within range of your weapon.",
      }],
      LVL14: [{
        name: "Unstoppable",
        description: "Starting at 14th level, you can choose to become unstoppable when you enter a rage. If you do so, for the duration of the rage your speed cannot be reduced, and you are immune to the frightened, paralyzed, and stunned conditions. If you are frightened, paralyzed, or stunned, you can still take your bonus action to enter your rage and suspend the effects for the duration of the rage. When your rage ends, you suffer one level of exhaustion.",
      }]
    }];
  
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

const RACE_DATA = [
  { name: "Dragonborn", subraces: ["Black", "Blue", "Brass", "Bronze", "Copper", "Gold", "Green", "Red", "Silver", "White"] },
  { name: "Dwarf", subraces: ["Hill Dwarf", "Mountain Dwarf"] },
  { name: "Elf", subraces: ["Drow", "High Elf", "Wood Elf"] },
  { name: "Gnome", subraces: ["Forest Gnome", "Rock Gnome"] },
  { name: "Half-Elf", subraces: [] },
  { name: "Half-Orc", subraces: [] },
  { name: "Halfling", subraces: ["Lightfoot", "Stout"] },
  { name: "Human", subraces: [] },
  { name: "Tiefling", subraces: [] }
];

RACE_DATA.forEach((race) => {
  const option = document.createElement("option");
  option.value = race.name;
  option.textContent = race.name;
  raceSelect.appendChild(option);
});

function getSubclasses(characterClass) {
  const subclassesByName = new Map();

  function collectSubclasses(value) {
    if (!value || typeof value !== "object") return;

    const subclassName = value.SubName ?? value.name;
    if (value.origin && typeof subclassName === "string") {
      const key = subclassName.trim().toLowerCase();
      if (!subclassesByName.has(key)) subclassesByName.set(key, value);
    }

    Object.values(value).forEach(collectSubclasses);
  }

  collectSubclasses(characterClass);

  if (characterClass.ClassName === "Barbarian") {
    CLASS_DATA.filter((entry) => !entry.ClassName).forEach(collectSubclasses);
  }

  return [...subclassesByName.values()];
}

// Create Class options
CLASS_DATA.filter((characterClass) => characterClass.ClassName).forEach((characterClass) => {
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

  getSubclasses(selectedClass).forEach((subclass, index) => {
    const option = document.createElement("option");

    option.value = String(index);
    option.textContent = subclass.SubName ?? subclass.name ?? "Unnamed Subclass";

    subclassSelect.appendChild(option);
  });

  createCharacterSheet();
});

// When Subclass changes
subclassSelect.addEventListener("change", () => {
  const selectedClass = CLASS_DATA.find(
    (characterClass) => characterClass.ClassName === classSelect.value,
  );
  const selectedSubclass =
    selectedClass && subclassSelect.value !== ""
      ? getSubclasses(selectedClass)[Number(subclassSelect.value)]
      : null;

  subclassDescription.textContent =
    subclassSelect.value === ""
      ? ""
      : (selectedSubclass?.description ?? "");

  createCharacterSheet();
});

function createCharacterSheet() {
  const selectedClass = CLASS_DATA.find(
    (characterClass) => characterClass.ClassName === classSelect.value,
  );
  if (!selectedClass) {
    document.getElementById("character-sheet").replaceChildren();
    return;
  }

  const selectedSubclass =
    subclassSelect.value === ""
      ? null
      : getSubclasses(selectedClass)[Number(subclassSelect.value)];
  const sheet = document.getElementById("character-sheet");
  const name = document.getElementById("Name").value.trim();
  const level = document.getElementById("LVLSelect").value;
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
    subclassHeading.textContent =
      selectedSubclass.SubName ?? selectedSubclass.name ?? "Unnamed Subclass";
    sheet.appendChild(subclassHeading);

    const subclassDescription = document.createElement("p");
    subclassDescription.textContent = selectedSubclass.description ?? "";
    sheet.appendChild(subclassDescription);
  }

  if (raceSelect.value) {
    const raceDetails = document.createElement("p");
    const subrace = subraceSelect.value ? ` (${subraceSelect.value})` : "";
    raceDetails.textContent = `Race: ${raceSelect.value}${subrace}`;
    sheet.appendChild(raceDetails);
  }

  if (backgroundSelect.value) {
    const backgroundDetails = document.createElement("p");
    const background = backGround.find(
      (entry) => entry.name === backgroundSelect.value,
    );
    backgroundDetails.textContent = `Background: ${backgroundSelect.value}`;
    sheet.appendChild(backgroundDetails);

    if (background) {
      const backgroundSkills = document.createElement("p");
      backgroundSkills.textContent = `Background Skills: ${background.skills}`;
      sheet.appendChild(backgroundSkills);

      const backgroundEquipment = document.createElement("p");
      backgroundEquipment.textContent = `Equipment: ${background.equipment}`;
      sheet.appendChild(backgroundEquipment);

      const backgroundGold = document.createElement("p");
      backgroundGold.textContent = `Additional Gold: ${background.additionalGold}`;
      sheet.appendChild(backgroundGold);
    }
  }

  if (alignmentSelect.value) {
    const alignmentDetails = document.createElement("p");
    alignmentDetails.textContent = `Alignment: ${alignmentSelect.value}`;
    sheet.appendChild(alignmentDetails);
  }
}
const backGround = [
  {
    name: "Acolyte",
    skills: "Insight (Wis), Religion (Int)",
    equipment: "none",
    additionalGold: "15 gp"
  },
  {
    name: "Anthropologist",
    skills: "Insight (Wis), Religion (Int)",
    equipment: "none",
    additionalGold: "10 gp"
  },
  {
    name: "Archaeologist",
    skills: "History (Int), Survival (Wis)",
    equipment: "Any x1, Choose 1: cartographers tools, navigators tools",
    additionalGold: "25 gp"
  },
  {
    name: "Athlete",
    skills: "Acrobatics (Dex), Athletics (Str)",
    equipment: "Any x1, Vehicles (Land)",
    additionalGold: "10 gp"
  },
  {
    name: "Azorius Functionary",
    skills: "Insight (Wis), Intimidation (Cha)",
    equipment: "Any x2, None",
    additionalGold: "10 gp"
  },
  {
    name: "Black Fist Double Agent",
    skills: "Deception (Cha), Insight (Wis)",
    equipment: "Any x2, Disguise kit, Choose 1: artisans tools x1, gaming set x1",
    additionalGold: "15 gp"
  },
  {
    name: "Boros Legionnaire",
    skills: "Athletics (Str), Intimidation (Cha)",
    equipment: "Choose 1: Celestial, Draconic, Goblin, Minotaur; Choose 1: cartographers tools, navigators tools",
    additionalGold: "2 gp"
  },
  {
    name: "Caravan Specialist",
    skills: "Animal Handling (Wis), Survival (Wis)",
    equipment: "Any x1, Vehicles (land)",
    additionalGold: "10 gp"
  },
  {
    name: "Celebrity Adventurers Scion",
    skills: "Perception (Wis), Performance (Cha)",
    equipment: "Any x2, Disguise kit",
    additionalGold: "30 gp"
  },
  {
    name: "Charlatan",
    skills: "Deception (Cha), Sleight of Hand (Dex)",
    equipment: "Disguise kit, forgery kit",
    additionalGold: "15 gp"
  },
  {
    name: "City Watch",
    skills: "Athletics (Str), Insight (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Clan Crafter",
    skills: "History (Int), Insight (Wis)",
    equipment: "Any x1, Artisans tools",
    additionalGold: "15 gp"
  },
  {
    name: "Cloistered Scholar",
    skills: "History (Int), Choose 1: Arcana (Int), Nature (Int), Religion (Int)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Cormanthor Refugee",
    skills: "Nature (Int), Survival (Wis)",
    equipment: "Artisans tools",
    additionalGold: "5 gp"
  },
  {
    name: "Courtier",
    skills: "Insight (Wis), Persuasion (Cha)",
    equipment: "None",
    additionalGold: "5 gp"
  },
  {
    name: "Criminal",
    skills: "Deception (Cha), Stealth (Dex)",
    equipment: "Gaming set x1, thieves tools",
    additionalGold: "15 gp"
  },
  {
    name: "Dimir Operative",
    skills: "Deception (Cha), Stealth (Dex)",
    equipment: "None",
    additionalGold: "Special"
  },
  {
    name: "Dragon Casualty",
    skills: "Intimidation (Cha), Survival (Wis)",
    equipment: "Special (see page)",
    additionalGold: "5 gp"
  },
  {
    name: "Earthspur Miner",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "None",
    additionalGold: "5 gp"
  },
  {
    name: "Entertainer",
    skills: "Acrobatics (Dex), Performance (Cha)",
    equipment: "Disguise kit, musical instrument x1",
    additionalGold: "15 gp"
  },
  {
    name: "Faceless",
    skills: "Deception (Cha), Intimidation (Cha)",
    equipment: "Disguise kit",
    additionalGold: "10 gp"
  },
  {
    name: "Faction Agent",
    skills: "Insight (Wis), Choose 1: special (see page)",
    equipment: "None",
    additionalGold: "15 gp"
  },
  {
    name: "Failed Merchant",
    skills: "Investigation (Int), Persuasion (Cha)",
    equipment: "Artisans tools x1",
    additionalGold: "10 gp"
  },
  {
    name: "Far Traveler",
    skills: "Insight (Wis), Perception (Wis)",
    equipment: "Choose 1: musical instrument x1, gaming set x1",
    additionalGold: "5 gp"
  },
  {
    name: "Feylost",
    skills: "Deception (Cha), Survival (Wis)",
    equipment: "Musical instrument x1",
    additionalGold: "8 gp"
  },
  {
    name: "Fisher",
    skills: "History (Int), Survival (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Folk Hero",
    skills: "Animal Handling (Wis), Survival (Wis)",
    equipment: "Artisans tools x1, vehicles (land)",
    additionalGold: "10 gp"
  },
  {
    name: "Gambler",
    skills: "Deception (Cha), Insight (Wis)",
    equipment: "Gaming set x1",
    additionalGold: "15 gp"
  },
  {
    name: "Gate Urchin",
    skills: "Deception (Cha), Sleight of Hand (Dex)",
    equipment: "Musical instrument x1, thieves tools",
    additionalGold: "10 gp"
  },
  {
    name: "Gate Warden",
    skills: "Persuasion (Cha), Survival (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Giant Foundling",
    skills: "Intimidation (Cha), Survival (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Golgari Agent",
    skills: "Nature (Int), Survival (Wis)",
    equipment: "Poisoners Kit",
    additionalGold: "10 gp"
  },
  {
    name: "Grinner",
    skills: "Deception (Cha), Performance (Cha)",
    equipment: "Musical instrument x1, thieves tools",
    additionalGold: "15 gp"
  },
  {
    name: "Gruul Anarch",
    skills: "Animal Handling (Wis), Athletics (Str)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Guild Artisan",
    skills: "Insight (Wis), Persuasion (Cha)",
    equipment: "Artisans tools x1",
    additionalGold: "15 gp"
  },
  {
    name: "Harborfolk",
    skills: "Athletics (Str), Sleight of Hand (Dex)",
    equipment: "Gaming set x1, vehicles (water)",
    additionalGold: "5 gp"
  },
  {
    name: "Haunted One",
    skills: "Choose 2: Arcana (Int), Investigation (Int), Religion (Int), Survival (Wis)",
    equipment: "None",
    additionalGold: "1 sp"
  },
  {
    name: "Hermit",
    skills: "Medicine (Wis), Religion (Int)",
    equipment: "Herbalism kit",
    additionalGold: "5 gp"
  },
  {
    name: "Hillsfar Merchant",
    skills: "Insight (Wis), Persuasion (Cha)",
    equipment: "Vehicles (land), vehicles (water)",
    additionalGold: "25 gp"
  },
  {
    name: "Hillsfar Smuggler",
    skills: "Perception (Wis), Stealth (Dex)",
    equipment: "Forgery kit",
    additionalGold: "5 gp"
  },
  {
    name: "House Agent",
    skills: "Investigation (Int), Persuasion (Cha)",
    equipment: "None",
    additionalGold: "20 gp"
  },
  {
    name: "Inheritor",
    skills: "Survival (Wis), Choose 1: Arcana (Int), History (Int), Religion (Int)",
    equipment: "Gaming set x1, musical instrument x1",
    additionalGold: "15 gp"
  },
  {
    name: "Initiate",
    skills: "Athletics (Str), Intimidation (Cha)",
    equipment: "Gaming set x1, vehicles (land)",
    additionalGold: "15 gp"
  },
  {
    name: "Inquisitor",
    skills: "Investigation (Int), Religion (Int)",
    equipment: "Artisans tools x1, thieves tools",
    additionalGold: "15 gp"
  },
  {
    name: "Investigator",
    skills: "Choose 2: Insight (Wis), Investigation (Int), Perception (Wis)",
    equipment: "Disguise kit, thieves tools",
    additionalGold: "10 gp"
  },
  {
    name: "Iron Route Bandit",
    skills: "Animal Handling (Wis), Stealth (Dex)",
    equipment: "Gaming set x1, vehicles (land)",
    additionalGold: "5 gp"
  },
  {
    name: "Izzet Engineer",
    skills: "Arcana (Int), Investigation (Int)",
    equipment: "Artisans tools x1",
    additionalGold: "5 gp"
  },
  {
    name: "Knight of the Order",
    skills: "Persuasion (Cha)",
    equipment: "Choose 1: gaming set x1, musical instrument",
    additionalGold: "10 gp"
  },
  {
    name: "Knight of Solamnia",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Lorehold Student",
    skills: "History (Int), Religion (Int)",
    equipment: "None",
    additionalGold: "15 gp"
  },
  {
    name: "Mage of High Sorcery",
    skills: "Arcana (Int), History (Int)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Marine",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "Vehicles (water, land)",
    additionalGold: "10 gp"
  },
  {
    name: "Mercenary Veteran",
    skills: "Athletics (Str), Persuasion (Cha)",
    equipment: "Gaming set x1, vehicles (land)",
    additionalGold: "10 gp"
  },
  {
    name: "Mulmaster Aristocrat",
    skills: "Deception (Cha), Performance (Cha)",
    equipment: "Artisans tools x1, musical instrument x1",
    additionalGold: "10 gp"
  },
  {
    name: "Noble",
    skills: "History (Int), Persuasion (Cha)",
    equipment: "Gaming set x1",
    additionalGold: "25 gp"
  },
  {
    name: "Orzhov Representative",
    skills: "Intimidation (Cha), Religion (Int)",
    equipment: "None",
    additionalGold: "1 pp"
  },
  {
    name: "Outlander",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "Any x1, Musical instrument",
    additionalGold: "10 gp"
  },
  {
    name: "Phlan Insurgent",
    skills: "Stealth (Dex), Survival (Wis)",
    equipment: "Artisans tools x1, vehicles (land)",
    additionalGold: "5 gp"
  },
  {
    name: "Phlan Refugee",
    skills: "Athletics (Str), Insight (Wis)",
    equipment: "Artisans tools",
    additionalGold: "15 gp"
  },
  {
    name: "Plaintiff",
    skills: "Medicine (Wis), Persuasion (Cha)",
    equipment: "Artisans tools",
    additionalGold: "20 gp"
  },
  {
    name: "Planar Philosopher",
    skills: "Arcana (Int), Persuasion (Cha)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Prismari Student",
    skills: "Acrobatics (Dex), Performance (Cha)",
    equipment: "Choose 1: musical instrument x1, artisans tools x1",
    additionalGold: "10 gp"
  },
  {
    name: "Quandrix Student",
    skills: "Arcana (Int), Nature (Int)",
    equipment: "Artisans tools x1",
    additionalGold: "15 gp"
  },
  {
    name: "Rakdos Cultist",
    skills: "Acrobatics (Dex), Performance (Cha)",
    equipment: "Musical instrument x1",
    additionalGold: "10 gp"
  },
  {
    name: "Rival Intern",
    skills: "History (Int), Investigation (Int)",
    equipment: "Artisans tools x1",
    additionalGold: "10 gp"
  },
  {
    name: "Rune Carver",
    skills: "History (Int), Perception (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Sage",
    skills: "Arcana (Int), History (Int)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Sailor",
    skills: "Athletics (Str), Perception (Wis)",
    equipment: "Navigators tools, vehicles (water)",
    additionalGold: "10 gp"
  },
  {
    name: "Secret Identity",
    skills: "Deception (Cha), Stealth (Dex)",
    equipment: "Disguise kit, forgery kit",
    additionalGold: "5 gp"
  },
  {
    name: "Selesnya Initiate",
    skills: "Nature (Int), Persuasion (Cha)",
    equipment: "Choose 1: artisans tools x1, musical instrument x1",
    additionalGold: "5 gp"
  },
  {
    name: "Shade Fanatic",
    skills: "Deception (Cha), Intimidation (Cha)",
    equipment: "Forgery kit",
    additionalGold: "15 gp"
  },
  {
    name: "Shipwright",
    skills: "History (Int), Perception (Wis)",
    equipment: "Carpenters tools, vehicles (water)",
    additionalGold: "10 gp"
  },
  {
    name: "Silverquill",
    skills: "Intimidation (Cha), Persuasion (Cha)",
    equipment: "None",
    additionalGold: "15 gp"
  },
  {
    name: "Simic Scientist",
    skills: "Arcana (Int), Medicine (Wis)",
    equipment: "None",
    additionalGold: "10 gp"
  },
  {
    name: "Smuggler",
    skills: "Athletics (Str), Deception (Cha)",
    equipment: "Vehicles (water)",
    additionalGold: "15 gp"
  },
  {
    name: "Soldier",
    skills: "Athletics (Str), Intimidation (Cha)",
    equipment: "Gaming set x1, vehicles (land)",
    additionalGold: "10 gp"
  },
  {
    name: "Stojanow Prisoner",
    skills: "Deception (Cha), Perception (Wis)",
    equipment: "Gaming set x1, thieves tools",
    additionalGold: "10 gp"
  },
  {
    name: "Ticklebelly Nomad",
    skills: "Animal Handling (Wis), Nature (Int)",
    equipment: "Herbalism kit",
    additionalGold: "5 gp"
  },
  {
    name: "Trade Sheriff",
    skills: "Investigation (Int), Persuasion (Cha)",
    equipment: "Thieves tools",
    additionalGold: "17 gp"
  },
  {
    name: "Urban Bounty Hunter",
    skills: "Choose 2: Deception (Cha), Insight (Wis), Persuasion (Cha), Stealth (Dex)",
    equipment: "Choose 2: gaming set x1, musical instrument x1, thieves tools",
    additionalGold: "20 gp"
  },
  {
    name: "Urchin",
    skills: "Sleight of Hand (Dex), Stealth (Dex)",
    equipment: "Disguise kit, thieves tools",
    additionalGold: "10 gp"
  },
  {
    name: "Uthgardt Tribe Member",
    skills: "Athletics (Str), Survival (Wis)",
    equipment: "Any x1, Choose 1: artisans tools x1, musical instrument x1",
    additionalGold: "10 gp"
  },
  {
    name: "Vizier",
    skills: "History (Int), Religion (Int)",
    equipment: "Artisans tools x1, musical instrument x1",
    additionalGold: "25 gp"
  },
  {
    name: "Volstrucker Agent",
    skills: "Deception (Cha), Stealth (Dex)",
    equipment: "Poisoners kit",
    additionalGold: "10 gp"
  },
  {
    name: "Waterdhavian Noble",
    skills: "History (Int), Persuasion (Cha)",
    equipment: "Choose 1: gaming set x1, musical instrument x1",
    additionalGold: "20 gp"
  },
  {
    name: "Witchlight Hand",
    skills: "Performance (Cha), Sleight of Hand (Dex)",
    equipment: "Choose 1: disguise kit, musical instrument x1",
    additionalGold: "8 gp"
  },
  {
    name: "Witherbloom Student",
    skills: "Nature (Int), Survival (Wis)",
    equipment: "Any x1, Herbalism kit",
    additionalGold: "15 gp"
  }
];
const backgrounddisplay = document.getElementById("backgroundinput");

subraceSelect.disabled = true;

backGround
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name))
  .forEach((background) => {
    const option = document.createElement("option");
    option.value = background.name;
    option.textContent = background.name;
    backgrounddisplay.appendChild(option);
  });

raceSelect.addEventListener("change", () => {
  subraceSelect.innerHTML = `<option value="">Choose a subrace</option>`;

  const selectedRace = RACE_DATA.find((race) => race.name === raceSelect.value);
  if (selectedRace) {
    selectedRace.subraces.forEach((subrace) => {
      const option = document.createElement("option");
      option.value = subrace;
      option.textContent = subrace;
      subraceSelect.appendChild(option);
    });
  }

  subraceSelect.disabled = !selectedRace || selectedRace.subraces.length === 0;
  createCharacterSheet();
});

subraceSelect.addEventListener("change", createCharacterSheet);
backgrounddisplay.addEventListener("change", createCharacterSheet);
alignmentSelect.addEventListener("change", createCharacterSheet);
nameInput.addEventListener("input", createCharacterSheet);
levelInput.addEventListener("input", () => {
  if (levelInput.value !== "") {
    const level = Number(levelInput.value);
    if (Number.isFinite(level)) {
      levelInput.value = String(Math.min(20, Math.max(1, level)));
    }
  }
  createCharacterSheet();
});
