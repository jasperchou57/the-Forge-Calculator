import React from 'react';
import Header from '@/components/Layout/Header';
import Button from '@/components/UI/Button';
import { ALL_ORES as ORES_DATA, MIX_AVERAGE_DESCRIPTION, traitForMode } from '@/lib/ores';
import oresJSON from '@/data/v20260201/ores.json';
import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Share2, Sparkles, MapPin, Zap, TrendingUp } from 'lucide-react';
import { notFound } from 'next/navigation';

const RARITY_COLORS = oresJSON.rarityColors as Record<string, string>;

const SITE_URL = 'https://forgeore.com';

// Helper to get color from rarity
function getOreColor(rarity: string): string {
    return RARITY_COLORS[rarity] || '#6B7280';
}

interface PageProps {
    params: Promise<{ slug: string }>;
}

// SSG: Generate params for all ores
export async function generateStaticParams() {
    return ORES_DATA.map((ore) => ({
        slug: ore.slug,
    }));
}

// Dynamic Metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const ore = ORES_DATA.find((o) => o.slug === slug);
    if (!ore) return { title: 'Ore Not Found' };

    const title = `${ore.name} Stats, Location & Example Recipe - The Forge Calculator`;
    const description = `See where to find ${ore.name}, check its ${ore.multiplier}× multiplier and open a three-ore example recipe in the Forge Calculator.`;
    const url = `${SITE_URL}/ores/${slug}`;

    return {
        title,
        description,
        alternates: {
            canonical: `/ores/${slug}`,
        },
        openGraph: {
            title,
            description,
            url,
            siteName: 'ForgeCalc',
            type: 'website',
            locale: 'en_US',
            images: [
                {
                    url: '/opengraph-image',
                    width: 1200,
                    height: 630,
                    alt: 'ForgeCalc - The Forge Calculator',
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: ['/twitter-image'],
        },
    };
}

export default async function OreDetailPage({ params }: PageProps) {
    const { slug } = await params;
    const ore = ORES_DATA.find((o) => o.slug === slug);

    if (!ore) {
        notFound();
    }

    const mode = traitForMode(ore, 'armor') && !traitForMode(ore, 'weapon') ? 'armor' : 'weapon';
    const calculatorHref = `/?mode=${mode}&ores=${ore.slug}:3#calculator`;
    const isTempleOre = ore.location === 'Eclipse Temple';
    const traitSections = Object.entries({
        'Weapon and armor': ore.traits?.both,
        Weapon: ore.traits?.weapon,
        Armor: ore.traits?.armor
    }).filter((section): section is [string, string] => Boolean(section[1]));

    return (
        <div className="min-h-screen bg-background font-sans text-white pb-20">
            <Header />

            <main className="container mx-auto px-4 pt-24 pb-12">
                <div className="max-w-4xl mx-auto">

                    {/* Breadcrumb / Back */}
                    <Link href="/ores" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8 text-sm">
                        <ArrowLeft className="w-4 h-4" /> Back to Database
                    </Link>

                    {/* Hero Section */}
                    <div className="bg-surface border border-white/10 rounded-2xl p-8 md:p-12 relative overflow-hidden">
                        {/* Background Glow */}
                        <div
                            className="absolute top-0 right-0 w-96 h-96 bg-accent-blue/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"
                            style={{ backgroundColor: getOreColor(ore.rarity), opacity: 0.15 }}
                        ></div>

                        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">

                            {/* Ore Icon Large */}
                            <div
                                className="w-32 h-32 rounded-full border-4 border-white/10 flex items-center justify-center shadow-2xl"
                                style={{ backgroundColor: getOreColor(ore.rarity) }}
                            >
                                {/* No image asset yet, using color block */}
                            </div>

                            <div className="flex-1 space-y-4">
                                <div className="flex items-center gap-3">
                                    <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-mono uppercase tracking-wider">{ore.rarity}</span>
                                    {ore.trait && (
                                        <span className="px-3 py-1 bg-accent-blue/20 text-accent-blue rounded-full text-xs font-mono uppercase tracking-wider flex items-center gap-1">
                                            <Zap className="w-3 h-3" /> Has Trait
                                        </span>
                                    )}
                                </div>

                                <h1 className="text-5xl font-bold font-heading">{ore.name}</h1>

                                <div className="flex gap-4 pt-4">
                                    <Button asChild icon={<Sparkles className="w-4 h-4" />}>
                                        <Link href={calculatorHref}>
                                            Open in Calculator
                                        </Link>
                                    </Button>
                                    <Button variant="secondary" icon={<Share2 className="w-4 h-4" />}>
                                        Share
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                        <div className="bg-[#0B0C0E] border border-white/5 p-6 rounded-xl flex items-center gap-4">
                            <div className="p-3 bg-surface rounded-lg text-gray-400">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="text-xs text-gray-500 font-mono uppercase">{ore.usesMixAverage ? 'Solo multiplier' : 'Multiplier'}</div>
                                <div className="text-2xl font-bold text-white">{ore.multiplier}x</div>
                            </div>
                        </div>

                        <div className="bg-[#0B0C0E] border border-white/5 p-6 rounded-xl flex items-center gap-4">
                            <div className="p-3 bg-surface rounded-lg text-gray-400">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="text-xs text-gray-500 font-mono uppercase">{ore.additionalLocation ? 'Locations' : 'Location'}</div>
                                <div className="text-lg font-bold text-white">{ore.location || 'Unknown'}</div>
                                {ore.additionalLocation && <div className="text-lg font-bold text-white">{ore.additionalLocation}</div>}
                                {ore.dropCondition && (
                                    <p className="mt-2 text-sm text-gray-300">
                                        {ore.dropCondition} drop rate: <strong className="whitespace-nowrap text-white">{ore.chance}</strong>
                                    </p>
                                )}
                            </div>
                        </div>

                        <div className="bg-[#0B0C0E] border border-white/5 p-6 rounded-xl flex items-center gap-4">
                            <div className="p-3 bg-surface rounded-lg text-gray-400">
                                <Zap className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="text-xs text-gray-500 font-mono uppercase">{isTempleOre ? 'Traits apply to' : 'Trait Effect'}</div>
                                <div className="text-sm font-medium text-gray-300">
                                    {(isTempleOre ? traitSections.map(([label]) => label).join(' and ') : ore.trait) || 'No special trait'}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Body (SEO Rich Text) */}
                    <div className="mt-12 space-y-8 text-gray-300 leading-relaxed">
                        <section id={isTempleOre ? 'where-to-find' : undefined} className={isTempleOre ? 'scroll-mt-24' : undefined}>
                            <h2 className="text-2xl font-bold text-white mb-4">{isTempleOre ? 'Where to find' : 'About'} {ore.name}</h2>
                            {isTempleOre ? (
                                <p>{ore.acquisitionNote}</p>
                            ) : (
                            <p>
                                {ore.name} is a {ore.rarity} tier material in The Forge.
                                {' '}{ore.usesMixAverage
                                    ? MIX_AVERAGE_DESCRIPTION
                                    : `With a multiplier of ${ore.multiplier}x, it is considered a ${ore.multiplier > 4 ? "high-tier" : "standard"} choice for crafting.`}{' '}
                                {ore.dropCondition
                                    ? 'Lower tiers have lower drop rates. Check Possible Drops for your tier.'
                                    : ore.acquisitionNote ?? (ore.rocks.includes('Crafting') ? `You can craft this ore in ${ore.location}.` : `Players typically farm this ore in ${ore.location}.`)}
                            </p>
                            )}
                            {isTempleOre && ore.usesMixAverage && <p className="mt-3">{MIX_AVERAGE_DESCRIPTION}</p>}
                        </section>

                        {isTempleOre && traitSections.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold text-white mb-4">Traits at full strength</h2>
                                {traitSections.map(([label, details]) => (
                                    <div key={label} className="mb-4 rounded-xl border border-white/10 bg-surface p-5">
                                        <h3 className="mb-2 font-bold text-white">{label}</h3>
                                        {details.split('\n').map(line => <p key={line} className="mt-2">{line}</p>)}
                                    </div>
                                ))}
                            </section>
                        )}
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Example Recipe</h2>

                            <div className="grid gap-4">
                                <div className="bg-surface border border-white/5 p-4 rounded-lg flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-accent-blue">Triple Stack</span>
                                        <span className="text-sm text-gray-400">3x {ore.name}</span>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold">{ore.multiplier.toFixed(2)}× Multiplier</div>
                                        <Link href={calculatorHref} className="text-xs text-accent-blue hover:underline">
                                            Open in Calculator
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>

                </div>
            </main>
        </div>
    );
}
