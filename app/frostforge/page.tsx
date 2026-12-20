import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import Card from '@/components/UI/Card';

const title = 'Frostforge Christmas Event Guide | The Forge Roblox';
const description = 'Learn how to earn Snow Stars, clear Frostbound Workshop, make ore wishes and obtain Christmas weapon recipes in The Forge.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/frostforge' },
  openGraph: { title, description, url: '/frostforge', siteName: 'ForgeCalc', type: 'article' },
  twitter: { card: 'summary_large_image', title, description },
};

const sectionHeading = 'text-center text-2xl sm:text-3xl font-bold tracking-tight text-white';
const cardBody = 'p-4 sm:p-6 space-y-3 text-gray-300 leading-relaxed';
const cardHeading = 'text-lg font-bold text-white';

const eventShopItems = [
  { name: 'Race Reroll', cost: 150, limit: 10 },
  { name: 'Christmas Potion', cost: 100, limit: 10 },
  { name: 'Luck Totem', cost: 250, limit: 3 },
  { name: 'Weapon Mold', cost: 400, limit: 10 },
  { name: 'Armor Mold', cost: 400, limit: 10 },
  { name: 'XP Totem', cost: 50, limit: 3 },
  { name: 'Warrior Totem', cost: 50, limit: 3 },
  { name: 'Vitality Totem', cost: 50, limit: 3 },
  { name: 'Santa Hat', cost: 800, limit: 1 },
  { name: 'Golem Name Tag', cost: 150, limit: 2 },
];

const forgemassRaces = [
  {
    id: 'krampus',
    name: 'Krampus',
    rarity: 'Relic',
    chance: '0.1%',
    perks: [
      { name: 'Greedy Collector', description: '+35% Luck, +15% Raid Luck, and +30% gold from enemies and selling weapons and armor.' },
      { name: 'Naughty List', description: 'Heavy attacks summon an exploding gift every 10s, dealing 250% weapon damage and applying a random burn, poison, frost or lightning effect.' },
      { name: 'Chain Lash', description: 'Weapon hits have a 35% chance to deal an additional 75% weapon damage.' },
      { name: 'Punishment', description: 'Enemy hits against you reduce weapon skill cooldowns by 0.3s.' },
      { name: 'Coal of the Damned', description: 'Each kill grants a Misdeed, up to 5. Your next weapon skill consumes them in an explosion for 60% weapon damage per stack.' },
      { name: 'Krampusnacht', description: 'Once every 5 minutes, a lethal hit leaves you at 10% health. Nearby enemies are stunned for 3s. For 10s, presents rain on enemies while you gain +60% damage, +25% attack speed and +50% stun resistance.' },
      { name: 'Chain Rush', description: 'Dashing sends a chain toward the nearest enemy in front of you, dealing 250% weapon damage and stunning it for 1.5s. Cooldown: 10s.' },
    ],
  },
  {
    id: 'frost-wyrm',
    name: 'Frost Wyrm',
    rarity: 'Relic',
    chance: '0.1%',
    perks: [
      { name: 'Free Body', description: 'Double jump to fly. In raids, dungeons and the Abyss, you gain a second air jump. Medium and Heavy armor increase flight stamina consumption and reduce flight speed.' },
      { name: 'Wyrm Scales', description: 'The race panel lists +20% damage and attack speed, both rising to +30% with Draconic weapons. Also grants +50% stamina, +75% dash distance, +15% health, +15% jump and +15% lethality.' },
      { name: 'Shattering Impact', description: 'Hitting a frozen enemy has a 50% chance to deal 100% weapon damage to it and enemies within 8 studs.' },
      { name: 'Predator of the Frozen Wastes', description: '+10% weapon damage against debuffed enemies, rising to +22% against slowed, frozen or stunned enemies.' },
      { name: 'Glacial Breath', description: 'Every 10s, your next heavy attack releases a freezing cone for 175% weapon damage. Applies Frostbite for 75% damage per second over 3s, with a 15% chance to freeze each second.' },
      { name: 'Frozen Rebirth', description: 'Once every 5 minutes, a lethal hit encases you in ice for 3s. Revive with 25% health and freeze enemies within 40 studs. For 10s, gain +75% damage and movement speed, with no cooldown on Glacial Breath or Shattering Impact.' },
      { name: 'Serpentine Lunge', description: 'Dashing through enemies freezes them for 1.5s and deals 125% weapon damage. Cooldown: 10s.' },
      { name: 'Icebreak Quake', description: 'Landing from flight or a second air jump creates a 3s ground effect. Enemies inside have a 50% chance of receiving Frostbite each second. Cooldown: 12s.' },
    ],
  },
  {
    id: 'dragon',
    name: 'Dragon',
    rarity: 'Mythic',
    chance: '0.25%',
    perks: [
      { name: 'Free Body', description: 'Double jump to fly. In raids, dungeons and the Abyss, you gain a second air jump. Medium and Heavy armor increase flight stamina consumption and reduce flight mobility.' },
      { name: 'Masterful Fangs', description: '+10% damage with all weapons. Colossal weapons gain an additional +15% damage and +10% attack speed.' },
      { name: 'Primordial Scales', description: '+20% health, +7.5% jump, +60% dash distance, +20% stamina and immunity to lava.' },
      { name: 'Primal Fire', description: 'Hits have a 75% chance to deal fire damage equal to 45% weapon damage per second for 5s.' },
      { name: 'Draconic Resentment', description: 'When health drops below 35%, gain +25% damage for 10s and burn enemies within 10 studs for 20% weapon damage per second for 3s. Cooldown: 30s.' },
      { name: 'Volcano Quake', description: 'Landing from flight or a second air jump creates a 3s ground effect. Enemies inside have a 50% chance of receiving Burn each second. Cooldown: 12s.' },
    ],
  },
  {
    id: 'wendigo',
    name: 'Wendigo',
    rarity: 'Mythic',
    chance: '0.25%',
    perks: [
      { name: 'Insatiable Hunger', description: '+5% lifesteal and +10% lethality, both doubled with a full Light armor set. Each kill grants +5% attack speed for 5s, stacking up to 5 times.' },
      { name: 'Fur Coat', description: '+40% health for each Light armor piece equipped.' },
      { name: "Winter's Howl", description: 'Parrying deals 100% weapon damage and slows enemies within 18 studs by 20% for 5s. One enemy is stunned for 3s.' },
      { name: 'Blood Scent', description: '+14% weapon damage against enemies below 50% health.' },
      { name: 'Hunting Trail', description: 'Dashing through enemies marks them for 4s, increasing damage taken from everyone by 15%. Cooldown: 12s.' },
    ],
  },
  {
    id: 'ice-dwarf',
    name: 'Ice Dwarf',
    rarity: 'Mythic',
    chance: '0.25%',
    perks: [
      { name: 'Frost Armor', description: 'Every 15s without taking damage, gain a shield worth 5% of maximum health, up to 50%.' },
      { name: 'Icy Tank', description: '+20% physical damage, +25% health and −20% height.' },
      { name: 'Permafrost', description: 'Weapon hits have a 15% chance to freeze enemies for 2s, up to once every 4s. Hits that do not freeze have a 50% chance to slow enemies by 30% for 3s.' },
      { name: 'Dwarven Might', description: '+10% damage and +10% attack speed with Great Axes.' },
      { name: 'Glacial Impact', description: 'Dashing creates ice pillars that deal 110% weapon damage and stun enemies for 1s. Each enemy hit restores one Frost Armor stack, up to 5. Cooldown: 12s.' },
    ],
  },
];

export default function FrostforgePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="relative flex-1 w-full max-w-5xl mx-auto px-4 pt-28 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            Frostforge Christmas Event <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-indigo">Guide</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-300 leading-relaxed">
            Frostforge is The Forge’s Christmas event for Worlds 2, 3 and 4.
            The event runs from <strong>December 19, 2026 to January 4, 2027</strong>.
            The Event Shop and Gift Pulls stay open until <strong>January 11, 2027</strong>.
          </p>
        </header>

        <section id="frostforge-event" aria-labelledby="frostforge-event-heading" className="scroll-mt-24 space-y-5">
          <h2 id="frostforge-event-heading" className={sectionHeading}>Snow Stars &amp; Forge Warmth</h2>
          <Card className={cardBody}>
            <p>
              Open <strong>Events → Frostforge</strong>. Earn Snow Stars by mining, fighting and completing Christmas activities.
            </p>
            <p>
              In Playtime, mine, forge or defeat enemies to earn a gift every seven minutes.
              Fill stockings and build Forge Warmth to unlock rewards, including the Furnace Pickaxe skin.
            </p>
          </Card>
        </section>

        <section id="frostbound-workshop" aria-labelledby="frostbound-workshop-heading" className="scroll-mt-24 space-y-5">
          <h2 id="frostbound-workshop-heading" className={sectionHeading}>Frostbound Workshop</h2>
          <Card className={cardBody}>
            <p>
              Open <strong>Events → Frostforge → Dungeon</strong> and choose Normal or Hard difficulty.
              Escort Santa’s sleigh, defend the workshop and defeat the Lava Golem.
            </p>
            <p>
              You can enter as often as you like. Your first <strong>three clears each day</strong> award bonus rewards.
            </p>
          </Card>
        </section>

        <section id="santa-gift-drop" aria-labelledby="santa-gift-drop-heading" className="scroll-mt-24 space-y-5">
          <h2 id="santa-gift-drop-heading" className={sectionHeading}>Santa’s Gift Drop</h2>
          <Card className={cardBody}>
            <p>
              Santa visits every four hours and drops presents across the island.
              Talk to him after he lands and spend Snow Stars to raise your weapon or armor quality up to <strong>100%</strong>.
            </p>
          </Card>
        </section>

        <section id="ore-wishes" aria-labelledby="ore-wishes-heading" className="scroll-mt-24 space-y-5">
          <h2 id="ore-wishes-heading" className={sectionHeading}>Christmas Ore Wishes</h2>
          <Card className={cardBody}>
            <p>
              Open <strong>Events → Frostforge → Wish</strong>, choose an available ore, and select <strong>Send Letter</strong>.
              The next rock you break awards your chosen ore. Available ores depend on your progression, and you can make a wish every three days.
            </p>
            <Link href="/ores" className="inline-block text-blue-300 underline decoration-blue-300/30 underline-offset-4 hover:text-white focus-visible:text-white">
              View ore multipliers and traits
            </Link>
          </Card>
        </section>

        <section id="christmas-rewards" aria-labelledby="christmas-rewards-heading" className="scroll-mt-24 space-y-5">
          <h2 id="christmas-rewards-heading" className={sectionHeading}>Christmas Rewards</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className={cardBody}>
              <h3 id="daily-gifts" className={`scroll-mt-24 ${cardHeading}`}>Daily Gifts</h3>
              <p>
                Open <strong>Events → Frostforge → Daily Gifts</strong>.
                A new gift arrives each day, and you have two days to open it.
              </p>
            </Card>
            <Card className={cardBody}>
              <h3 id="gift-pulls" className={`scroll-mt-24 ${cardHeading}`}>Gift Pulls</h3>
              <p>
                One pull costs <strong>100 Snow Stars</strong>, or <strong>900 for 10 pulls</strong>.
                Possible prizes include the Krampus Grim Pickaxe skin, Frostbite Frame and exclusive titles.
              </p>
            </Card>
          </div>
          <Card>
            <div className={cardBody}>
              <h3 id="event-shop" className={`scroll-mt-24 ${cardHeading}`}>Event Shop</h3>
              <p>
                Open <strong>Events → Frostforge → Shop</strong> to exchange Snow Stars for event rewards.
                Spending Snow Stars preserves your Forge Warmth.
              </p>
            </div>
            <table aria-labelledby="event-shop" className="w-full text-left text-sm sm:text-base">
              <thead className="bg-white/[0.035] text-gray-300 text-sm">
                <tr>
                  <th scope="col" className="px-3 py-3 sm:px-6">Item</th>
                  <th scope="col" className="px-3 py-3 sm:px-6 text-right">Snow Stars</th>
                  <th scope="col" className="px-3 py-3 sm:px-6 text-right">Purchase Limit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-gray-300">
                {eventShopItems.map(item => (
                  <tr key={item.name}>
                    <th scope="row" className="px-3 py-3 sm:px-6 font-semibold text-gray-100">{item.name}</th>
                    <td className="px-3 py-3 sm:px-6 text-right tabular-nums">{item.cost}</td>
                    <td className="px-3 py-3 sm:px-6 text-right tabular-nums">{item.limit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <Card>
            <h3 id="christmas-weapon-recipes" className={`scroll-mt-24 px-4 pt-4 pb-3 sm:px-6 sm:pt-6 ${cardHeading}`}>
              Christmas Weapon Recipes
            </h3>
            <table aria-labelledby="christmas-weapon-recipes" className="w-full text-left text-sm sm:text-base">
              <thead className="bg-white/[0.035] text-gray-300 text-sm">
                <tr>
                  <th scope="col" className="px-4 py-3 sm:px-6">Weapon</th>
                  <th scope="col" className="px-4 py-3 sm:px-6">Recipe Source</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-gray-300">
                <tr>
                  <th scope="row" className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-gray-100">Reindeer Katana</th>
                  <td className="px-4 py-3 sm:px-6 sm:py-4">Final Daily Gift on January 4, 2027</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-gray-100">Krampus Spear</th>
                  <td className="px-4 py-3 sm:px-6 sm:py-4">Chance to drop from Frostbound Workshop</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-gray-100">Jingle Dagger</th>
                  <td className="px-4 py-3 sm:px-6 sm:py-4">Chance to obtain from Gift Pulls</td>
                </tr>
              </tbody>
            </table>
          </Card>
          <p id="frostbound-pickaxe" className="scroll-mt-24 text-gray-300 text-sm sm:text-base leading-relaxed">
            The Frostbound Pickaxe skin arrives on December 25, 2026.
          </p>
        </section>

        <section id="forgemass-banner" aria-labelledby="forgemass-banner-heading" className="scroll-mt-24 space-y-5">
          <h2 id="forgemass-banner-heading" className={sectionHeading}>Forgemass Banner &amp; New Races</h2>
          <p className="max-w-3xl mx-auto text-center text-gray-300 leading-relaxed">
            Open <strong>Shop → Featured → Race Rerolls → Go to Race Menu</strong>, select Forgemass, and use Race Rerolls to roll for these five races.
            Each chance below applies to one reroll on the Forgemass Banner.
          </p>
          <div className="space-y-4">
            {forgemassRaces.map(race => (
              <Card key={race.id} className={cardBody}>
                <h3 id={race.id} className={`scroll-mt-24 ${cardHeading} sm:text-xl`}>
                  {race.name} <span className="text-gray-300 font-medium">— {race.rarity} ({race.chance})</span>
                </h3>
                <ul className="space-y-3 list-disc pl-5 marker:text-gray-500">
                  {race.perks.map(perk => (
                    <li key={perk.name}>
                      <strong className="text-gray-100">{perk.name}</strong> — {perk.description}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
