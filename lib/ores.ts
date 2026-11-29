import data from '@/data/v20260201/ores.json';
import type { CraftingMode, Ore, OreTraits } from '@/types';

const colors: Record<string, string> = data.rarityColors;

export const MIX_AVERAGE_DESCRIPTION = 'Bismuth, Ewalkerite and Fichilliumorite count toward the recipe size and take the weighted average of the regular ores. In a mix made only from these three, Bismuth counts as 8× and each of the other two counts as 1×.';

export function traitForMode(ore: Ore, mode: CraftingMode): string | null {
    if (!ore.traits) return ore.trait;
    const effect = [ore.traits.both, ore.traits[mode]].filter(Boolean).join(' ');
    if (!effect) return null;
    return ore.location === 'Eclipse Temple' ? `Full-strength effects\n${effect}` : effect;
}

export const ALL_ORES: Ore[] = data.ores.map(raw => {
    const traits: OreTraits | undefined = raw.traits;
    const description = traits && [
        traits.both,
        traits.weapon && `Weapon: ${traits.weapon}`,
        traits.armor && `Armor: ${traits.armor}`
    ].filter(Boolean).join(' ');
    return {
        ...raw,
        rarity: raw.rarity as Ore['rarity'],
        color: colors[raw.rarity],
        trait: description || null
    };
});
