import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import Header from '@/components/Layout/Header';
import Footer from '@/components/Layout/Footer';
import Card from '@/components/UI/Card';
import { ALL_ORES } from '@/lib/ores';

const title = 'Eclipse Temple Guide | The Forge Dungeon Ores & Accessories';
const description = 'Find ores and accessory rewards for each Eclipse Temple difficulty in The Forge. Learn where to mine Eclipse Stones and how to upgrade and reroll accessories.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/eclipse-temple' },
  openGraph: { title, description, url: '/eclipse-temple', siteName: 'ForgeCalc', type: 'article' },
  twitter: { card: 'summary_large_image', title, description },
};

const recommendedGearScores = [
  { difficulty: 'Normal', score: '1,000' },
  { difficulty: 'Epic', score: '5,000' },
  { difficulty: 'Legendary', score: '15,000' },
  { difficulty: 'Mythic', score: '30,000' },
  { difficulty: 'Hardcore', score: '40,000' },
];
const legendaryShared = ['dustshard', 'dunewhirl-fossil', 'desert-lapis', 'ruined-mask', 'cursed-orb', 'holy-iris'];
const legendaryExtra = ['merfarukite', 'invertite', 'umutite'];
const pools = [
  { difficulty: 'Normal', shared: ['bamboo', 'root-spire', 'earthite', 'rock-seed'], extra: ['wraith'] },
  { difficulty: 'Epic', shared: ['bamboo', 'root-spire', 'dustshard'], extra: ['dunewhirl-fossil'] },
  { difficulty: 'Legendary', shared: legendaryShared, extra: legendaryExtra },
  { difficulty: 'Mythic', shared: [...legendaryShared, ...legendaryExtra], extra: ['aidaite', 'fireatacckite', 'ewalkerite'] },
];
const hardcoreOreSummary = 'The same ores as Mythic, with better odds of finding rare ores.';
const oreNames = new Map(ALL_ORES.map(ore => [ore.slug, ore.name]));

function OreLinks({ slugs }: { slugs: string[] }) {
  return slugs.map((slug, index) => (
    <Fragment key={slug}>
      {index > 0 && ', '}
      <Link href={`/ores/${slug}`} className="inline-block text-blue-300 underline decoration-blue-300/30 underline-offset-4 hover:text-white focus-visible:text-white">
        {oreNames.get(slug)}
      </Link>
    </Fragment>
  ));
}

const heading = 'text-center text-2xl sm:text-3xl font-bold tracking-tight text-white';
const cell = 'px-3 py-3 sm:px-6 sm:py-4';
const rowHeading = cell + ' font-semibold text-gray-100';
const headerRow = 'bg-white/[0.035] text-sm text-gray-300';
const table = 'w-full text-left text-sm sm:text-base';
const mobileLabel = 'block text-sm font-semibold text-gray-300 mb-1 md:hidden';

export default function EclipseTemplePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="relative flex-1 w-full max-w-5xl mx-auto px-4 pt-28 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        <header className="text-center space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            Eclipse Temple <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-indigo">Guide</span>
          </h1>
          <p id="hardcore-unlock" className="scroll-mt-24 max-w-2xl mx-auto text-base sm:text-lg text-gray-300 leading-relaxed">
            Eclipse Temple is an Island 3 dungeon for 1–4 players. Open <strong>Events (F3) → Dungeons → Eclipse Temple</strong> to enter with your party or use <strong>Find Match</strong>.{' '}
            Hardcore unlocks after you clear Mythic.
          </p>
          <section id="gear-score" aria-labelledby="gear-score-heading" className="mx-auto max-w-2xl scroll-mt-24">
            <Card className="px-3 py-4 sm:px-6">
              <h2 id="gear-score-heading" className="mb-3 text-base font-semibold text-white">Recommended Gear Score</h2>
              <dl className="flex flex-wrap justify-center gap-x-4 gap-y-3 sm:gap-x-6">
                {recommendedGearScores.map(({ difficulty, score }) => (
                  <div key={difficulty} className="min-w-[4.25rem]">
                    <dt className="text-sm text-gray-300">{difficulty}</dt>
                    <dd className="font-semibold tabular-nums text-white">{score}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          </section>
          <p className="max-w-2xl mx-auto text-gray-400 leading-relaxed">
            Most mining spots are before the colosseum. Mine on your way to the arena, where <strong>Aurel</strong> and <strong>Selun</strong> merge into the <strong>Eclipse Sovereign</strong>.
          </p>
        </header>

        <section aria-labelledby="ores" className="space-y-5">
          <h2 id="ores" className={`scroll-mt-24 ${heading}`}>Ores by Difficulty</h2>
          <p className="max-w-2xl mx-auto text-center text-gray-300 leading-relaxed">
            Both <strong>Moon Stone</strong> and <strong>Eclipse Rock</strong> can drop <strong>Eclipse Stones</strong> for accessory upgrades.
          </p>
          <Card className="hidden md:block">
            <table aria-labelledby="ores" className={table}>
              <thead className={headerRow}><tr>
                <th scope="col" className={cell}>Difficulty</th>
                <th scope="col" className={cell}>In both rocks</th>
                <th scope="col" className={cell}>Only in Eclipse Rock on this difficulty</th>
              </tr></thead>
              <tbody className="divide-y divide-white/10">
                {pools.map(pool => (
                  <tr key={pool.difficulty} className="align-top leading-7">
                    <th scope="row" className={rowHeading}>{pool.difficulty}</th>
                    <td className={cell}><OreLinks slugs={pool.shared} /></td>
                    <td className={cell}><OreLinks slugs={pool.extra} /></td>
                  </tr>
                ))}
                <tr className="align-top leading-7">
                  <th scope="row" className={rowHeading}>Hardcore</th>
                  <td colSpan={2} className={cell}>{hardcoreOreSummary}</td>
                </tr>
              </tbody>
            </table>
          </Card>
          <div className="grid gap-3 md:hidden">
            {pools.map(pool => (
              <Card key={pool.difficulty} className="p-4 space-y-3">
                <h3 className="font-bold text-lg text-white">{pool.difficulty}</h3>
                <dl className="space-y-3 leading-7">
                  <div><dt className={mobileLabel}>In both rocks</dt><dd><OreLinks slugs={pool.shared} /></dd></div>
                  <div><dt className={mobileLabel}>Only in Eclipse Rock on this difficulty</dt><dd><OreLinks slugs={pool.extra} /></dd></div>
                </dl>
              </Card>
            ))}
            <Card className="p-4 space-y-3">
              <h3 className="font-bold text-lg text-white">Hardcore</h3>
              <p className="leading-7">{hardcoreOreSummary}</p>
            </Card>
          </div>
          <figure id="ore-pity" className="scroll-mt-20 rounded-xl border border-border bg-surface p-4 sm:p-6">
            <h3 className="mb-3 text-lg font-bold text-white">Ore Pity</h3>
            <div role="region" aria-label="Ore pity counters" tabIndex={0} className="overflow-x-auto rounded-lg">
              <Image unoptimized src="/images/eclipse-temple/ore-pity.webp" width={882} height={350}
                alt="Mythic Loot screen showing separate Merfarukite counters of 0/50 for Eclipse Rock and 0/215 for Moon Stone."
                className="mx-auto h-auto w-full min-w-[46rem] max-w-[882px]" />
            </div>
            <figcaption id="hardcore-pity" className="scroll-mt-24 mt-3 text-sm leading-relaxed text-gray-300">
              Check your pity counters in <strong>Events → Dungeons → Eclipse Temple → Loot</strong>. Moon Stone and Eclipse Rock track pity separately. You can find the ore early, or get it when its counter fills.{' '}
              Hardcore has its own ore pity counters, which fill faster.
            </figcaption>
          </figure>
        </section>

        <section aria-labelledby="accessories" className="space-y-5">
          <h2 id="accessories" className={heading}>Accessory Drops</h2>
          <Card>
            <table aria-labelledby="accessories" className={table}>
              <thead className={headerRow}><tr>
                <th scope="col" className={cell}>Difficulty</th><th scope="col" className={cell}>Accessory rewards</th>
              </tr></thead>
              <tbody className="divide-y divide-white/10">
                <tr><th scope="row" className={rowHeading}>Normal</th><td className={cell}>Farm Dawn accessories (Epic quality).</td></tr>
                <tr><th scope="row" className={rowHeading}>Epic</th><td className={cell}>Chest rewards include a Dawn Chest.</td></tr>
                <tr><th scope="row" className={rowHeading}>Legendary</th><td className={cell}>Dawn <strong>65%</strong>, Dusk <strong>30%</strong></td></tr>
                <tr><th scope="row" className={rowHeading}>Mythic</th><td className={cell}>Dawn <strong>100%</strong>, Dusk <strong>40%</strong>, Eclipse <strong>12.5%</strong></td></tr>
                <tr id="hardcore-chest" className="scroll-mt-24 align-top leading-7">
                  <th scope="row" className={rowHeading}>Hardcore</th>
                  <td className={cell}>
                    Hardcore can drop the same Dawn, Dusk, and Eclipse accessories as Mythic. Each Hardcore clear
                    also has a <strong>1 in 10</strong> chance to drop an <strong>Eclipse Accessory Chest</strong>. You can get one chest per day.
                  </td>
                </tr>
              </tbody>
            </table>
            <p className="border-t border-white/10 px-4 sm:px-6 py-4 text-gray-300 leading-relaxed">
              The percentages apply to each set. On Mythic, a Dawn drop is guaranteed. The piece can be a necklace, earring, belt, or ring.
            </p>
          </Card>
        </section>

        <section aria-labelledby="upgrades" className="space-y-5">
          <h2 id="upgrades" className={heading}>How to Upgrade Accessories</h2>
          <Card>
            <div id="runemaker" className="scroll-mt-24 space-y-3 p-4 sm:p-6 leading-relaxed text-gray-300">
              <p id="upgrade-costs" className="scroll-mt-24">
                At the <strong>Runemaker</strong>, open <strong>Accessories</strong> and select <strong>Level Up</strong>. All accessories cost gold and essences to upgrade. Dawn, Dusk, and Eclipse pieces also require <strong>Eclipse Stones</strong>. You can recycle spare accessories for more stones.{' '}
                Select an accessory in <strong>Level Up</strong> to see the gold and materials needed for its next upgrade.
              </p>
              <p>The first three upgrades are guaranteed. After +3, the success chance falls. A failed attempt keeps your current level and adds <strong>2 percentage points</strong> to your next attempt, up to a <strong>40-point bonus</strong>.</p>
            </div>
            <table aria-label="Accessory level caps and bonus stats" className={table}>
              <thead className={headerRow}><tr>
                <th scope="col" className={cell}>Accessory set</th><th scope="col" className={cell}>Max level</th><th scope="col" className={cell}>New random bonus stat at</th>
              </tr></thead>
              <tbody className="divide-y divide-white/10">
                <tr><th scope="row" className={rowHeading}>Iron</th><td className={cell}>+3</td><td className={cell}>+3</td></tr>
                <tr><th scope="row" className={rowHeading}>Silver</th><td className={cell}>+6</td><td className={cell}>+3, +6</td></tr>
                <tr><th scope="row" className={rowHeading}>Sapphire, Dawn, Dusk, Eclipse</th><td className={cell}>+9</td><td className={cell}>+3, +6, +9</td></tr>
              </tbody>
            </table>
            <p id="reroll-costs" className="scroll-mt-24 border-t border-white/10 p-4 sm:px-6 text-gray-300 leading-relaxed">
              Select <strong>Reroll</strong> to change an accessory’s bonus stats. Lock the stats you want to keep. Locking stats costs extra, and the panel shows the total before you reroll.
            </p>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  );
}
