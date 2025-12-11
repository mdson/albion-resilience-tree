import { WeaponCategory } from '../types'

const getAlbionImage = (internalName: string) =>
  `https://render.albiononline.com/v1/item/T8_${internalName}.png`

export const WEAPON_DATA: WeaponCategory[] = [
  {
    id: 'arcane_staffs',
    name: 'Arcane Staffs',
    variants: [
      {
        id: 'astral_staff',
        name: 'Astral Staff',
        penetration: 20,
        tier: 8,
        damageType: 'Magic',
        imageUrl: getAlbionImage('MAIN_ARCANESTAFF_CRYSTAL')
      }
    ]
  },
  {
    id: 'swords',
    name: 'Swords',
    variants: [
      { id: 'broadsword', name: 'Broadsword', penetration: 30, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_SWORD') },
      { id: 'claymore', name: 'Claymore', penetration: 30, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_CLAYMORE') },
      { id: 'dual_swords', name: 'Dual Swords', penetration: 25, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DUALSWORD') },
      { id: 'clarent_blade', name: 'Clarent Blade', penetration: 5, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_SCIMITAR_MORGANA') },
      { id: 'carving_sword', name: 'Carving Sword', penetration: 25, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_CLEAVER_HELL') },
      { id: 'galatine_pair', name: 'Galatine Pair', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DUALSCIMITAR_UNDEAD') },
      { id: 'kingmaker', name: 'Kingmaker', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_CLAYMORE_AVALON') },
      { id: 'infinity_blade', name: 'Infinity Blade', penetration: 15, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_IRONGAUNTLETS_CRYSTAL') }
    ]
  },
  {
    id: 'axes',
    name: 'Axes',
    variants: [
      { id: 'battleaxe', name: 'Battleaxe', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_AXE') },
      { id: 'greataxe', name: 'Greataxe', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_AXE') },
      { id: 'halberd', name: 'Halberd', penetration: 15, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_HALBERD') },
      { id: 'carrioncaller', name: 'Carrioncaller', penetration: 15, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_HALBERD_MORGANA') },
      { id: 'infernal_scythe', name: 'Infernal Scythe', penetration: 15, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_SCYTHE_HELL') },
      { id: 'bear_paws', name: 'Bear Paws', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DUALAXE_KEEPER') },
      { id: 'realmbreaker', name: 'Realmbreaker', penetration: 15, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_AXE_AVALON') },
      { id: 'crystal_reaper', name: 'Crystal Reaper', penetration: 15, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_SCYTHE_CRYSTAL') }
    ]
  },
  {
    id: 'maces',
    name: 'Maces',
    variants: [
      { id: 'mace', name: 'Mace', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_MACE') },
      { id: 'heavy_mace', name: 'Heavy Mace', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_MACE') },
      { id: 'morning_star', name: 'Morning Star', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_FLAIL') },
      { id: 'bedrock_mace', name: 'Bedrock Mace', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_ROCKMACE_KEEPER') },
      { id: 'incubus_mace', name: 'Incubus Mace', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_MACE_HELL') },
      { id: 'camlann_mace', name: 'Camlann Mace', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_MACE_MORGANA') },
      { id: 'oathkeepers', name: 'Oathkeepers', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DUALMACE_AVALON') },
      { id: 'dreadstorm_monarch', name: 'Dreadstorm Monarch', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_MACE_CRYSTAL') }
    ]
  },
  {
    id: 'hammers',
    name: 'Hammers',
    variants: [
      { id: 'hammer', name: 'Hammer', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_HAMMER') },
      { id: 'polehammer', name: 'Polehammer', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_POLEHAMMER') },
      { id: 'great_hammer', name: 'Great Hammer', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_HAMMER') },
      { id: 'tombhammer', name: 'Tombhammer', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_HAMMER_UNDEAD') },
      { id: 'forge_hammers', name: 'Forge Hammers', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DUALHAMMER_HELL') },
      { id: 'grovekeeper', name: 'Grovekeeper', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_RAM_KEEPER') },
      { id: 'hand_of_justice', name: 'Hand of Justice', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_HAMMER_AVALON') },
      { id: 'truebolt_hammer', name: 'Truebolt Hammer', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_HAMMER_CRYSTAL') }
    ]
  },
  {
    id: 'war_gloves',
    name: 'War Gloves',
    variants: [
      { id: 'brawler_gloves', name: 'Brawler Gloves', penetration: 25, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_KNUCKLES_SET1') },
      { id: 'battle_bracers', name: 'Battle Bracers', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_KNUCKLES_SET2') },
      { id: 'spiked_gauntlets', name: 'Spiked Gauntlets', penetration: 10, tier: 8, damageType: 'Magic', imageUrl: getAlbionImage('2H_KNUCKLES_SET3') },
      { id: 'ursine_maulers', name: 'Ursine Maulers', penetration: 20, tier: 8, damageType: 'Magic', imageUrl: getAlbionImage('2H_KNUCKLES_KEEPER') },
      { id: 'hellfire_hands', name: 'Hellfire Hands', penetration: 10, tier: 8, damageType: 'Magic', imageUrl: getAlbionImage('2H_KNUCKLES_HELL') },
      { id: 'ravenstrike_cestus', name: 'Ravenstrike Cestus', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_KNUCKLES_MORGANA') },
      { id: 'fists_of_avalon', name: 'Fists of Avalon', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_KNUCKLES_AVALON') },
      { id: 'forcepulse_bracers', name: 'Forcepulse Bracers', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_KNUCKLES_CRYSTAL') }
    ]
  },
  {
    id: 'spears',
    name: 'Spears',
    variants: [
      { id: 'spear', name: 'Spear', penetration: 25, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_SPEAR') },
      { id: 'pike', name: 'Pike', penetration: 30, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_SPEAR') },
      { id: 'glaive', name: 'Glaive', penetration: 30, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_GLAIVE') },
      { id: 'heron_spear', name: 'Heron Spear', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_SPEAR_KEEPER') },
      { id: 'spirithunter', name: 'Spirithunter', penetration: 5, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_HARPOON_HELL') },
      { id: 'trinity_spear', name: 'Trinity Spear', penetration: 25, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_TRIDENT_UNDEAD') },
      { id: 'daybreaker', name: 'Daybreaker', penetration: 25, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_SPEAR_LANCE_AVALON') },
      { id: 'rift_glaive', name: 'Rift Glaive', penetration: 5, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_GLAIVE_CRYSTAL') }
    ]
  },
  {
    id: 'daggers',
    name: 'Daggers',
    variants: [
      { id: 'dagger', name: 'Dagger', penetration: 40, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_DAGGER') },
      { id: 'dagger_pair', name: 'Dagger Pair', penetration: 40, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DAGGERPAIR') },
      { id: 'claws', name: 'Claws', penetration: 40, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_CLAWS') },
      { id: 'bloodletter', name: 'Bloodletter', penetration: 40, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_RAPIER_MORGANA') },
      { id: 'demonfang', name: 'Demonfang', penetration: 25, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('MAIN_DAGGER_HELL') },
      { id: 'deathgivers', name: 'Deathgivers', penetration: 40, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DUALSICKLE_UNDEAD') },
      { id: 'bridled_fury', name: 'Bridled Fury', penetration: 25, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DAGGER_KATAR_AVALON') },
      { id: 'twin_slayers', name: 'Twin Slayers', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DAGGER_CRYSTAL') }
    ]
  },
  {
    id: 'quarterstaffs',
    name: 'Quarterstaffs',
    variants: [
      { id: 'quarterstaff', name: 'Quarterstaff', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_QUARTERSTAFF') },
      { id: 'iron_clad_staff', name: 'Iron-Clad Staff', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_IRONCLADEDSTAFF') },
      { id: 'double_bladed_staff', name: 'Double Bladed Staff', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_DOUBLEBLADEDSTAFF') },
      { id: 'black_monk_stave', name: 'Black Monk Stave', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_COMBATSTAFF_MORGANA') },
      { id: 'soulscythe', name: 'Soulscythe', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_TWINSCYTHE_HELL') },
      { id: 'staff_of_balance', name: 'Staff of Balance', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_ROCKSTAFF_KEEPER') },
      { id: 'grailseeker', name: 'Grailseeker', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_QUARTERSTAFF_AVALON') },
      { id: 'phantom_twinblade', name: 'Phantom Twinblade', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_QUARTERSTAFF_CRYSTAL') }
    ]
  },
  {
    id: 'shapeshifter_staffs',
    name: 'Shapeshifter Staffs',
    variants: [
      { id: 'shadow_panther', name: 'Shadow Panther', penetration: 40, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_SHAPESHIFTER_SET1') }, // Prowling Staff
      { id: 'spirit_bear', name: 'Spirit Bear', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_SHAPESHIFTER_SET2') }, // Primal Staff
      { id: 'werewolf', name: 'Werewolf', penetration: 20, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_SHAPESHIFTER_SET3') }, // Bloodmoon Staff
      { id: 'runestone_golem', name: 'Runestone Golem', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_SHAPESHIFTER_MORGANA') }, // Hellspawn Staff
      { id: 'crystal_cobra', name: 'Crystal Cobra', penetration: 10, tier: 8, damageType: 'Physical', imageUrl: getAlbionImage('2H_SHAPESHIFTER_AVALON') } // Earthrune Staff
    ]
  }
]
