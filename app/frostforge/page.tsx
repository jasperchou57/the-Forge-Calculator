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
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className={cardBody}>
              <h3 id="daily-gifts" className={`scroll-mt-24 ${cardHeading}`}>Daily Gifts</h3>
              <p>
                Open <strong>Events → Frostforge → Daily Gifts</strong>.
                A new gift arrives each day, and you have two days to open it.
              </p>
            </Card>
            <Card className={cardBody}>
              <h3 id="event-shop" className={`scroll-mt-24 ${cardHeading}`}>Event Shop</h3>
              <p>Exchange Snow Stars for rewards in the Frostforge Shop.</p>
              <table aria-labelledby="event-shop" className="w-full text-left text-sm">
                <thead className="border-b border-white/10 text-gray-300">
                  <tr>
                    <th scope="col" className="pb-2 pr-3">Item</th>
                    <th scope="col" className="pb-2">Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  <tr>
                    <th scope="row" className="py-2 pr-3 font-medium text-gray-100">Weapon Mold</th>
                    <td className="py-2">400 Snow Stars</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-2 pr-3 font-medium text-gray-100">Armor Mold</th>
                    <td className="py-2">400 Snow Stars</td>
                  </tr>
                  <tr>
                    <th scope="row" className="py-2 pr-3 font-medium text-gray-100">Golem Name Tag</th>
                    <td className="py-2">150 Snow Stars (limit 2)</td>
                  </tr>
                </tbody>
              </table>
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
      </main>
      <Footer />
    </div>
  );
}
