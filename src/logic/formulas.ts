/**
 * Programming Clicker Game Formulas
 * Based on the design & math specification.
 */

/**
 * Click Decay: Clicking asymptotically approaches zero efficiency but never reaches it.
 * 1 / (1 + ln(1 + B_life))
 */
export const calculateClickDecay = (lifetimeBytes: number): number => {
    return 1 / (1 + Math.log(1 + lifetimeBytes))
}

/**
 * Global Slowdown: Ensures infinite but slowing progression.
 * 1 / ln(e + B_life)
 */
export const calculateGlobalSlowdown = (lifetimeBytes: number): number => {
    if (lifetimeBytes <= 1) return 1.0
    // Continuous progress through magnitudes (log10(1000)=3, so /3 to get unit index)
    const progressiveUnit = Math.log10(lifetimeBytes) / 3
    // Smoothly reduce 5% per unit magnitude
    return Math.max(0.01, 1 - (progressiveUnit * 0.05))
}

/**
 * Reputation Multiplier:
 * 1 + ln(R + 1) × 0.15
 */
export const calculateReputationMult = (reputation: number): number => {
    return 1 + Math.log(reputation + 1) * 0.15
}

/**
 * Soft Reset Gain (Insight):
 * I = (B_run ^ 0.35) / 10,000
 */
export const calculateInsightGain = (runBytes: number): number => {
    return Math.pow(runBytes, 0.35) / 10000
}

/**
 * Soft Reset Multiplier:
 * 1 + (I × 0.05)
 */
export const calculateSoftResetMult = (insight: number): number => {
    return 1 + insight * 0.05
}

/**
 * Hard Reset Gain (Paradigm):
 * P = ln(TotalInsight + 1)
 */
export const calculateParadigmGain = (totalInsight: number): number => {
    return Math.log(totalInsight + 1)
}

/**
 * Hard Reset Multiplier:
 * 1 + (P ^ 1.2)
 */
export const calculateHardResetMult = (paradigm: number): number => {
    return 1 + Math.pow(paradigm, 1.2)
}

/**
 * Entropy: 1 - e^(-IncidentCount / 10)
 */
export const calculateEntropy = (incidentCount: number): number => {
    return 1 - Math.exp(-incidentCount / 10)
}

/**
 * Unit Multiplier: 1 + (UnitIndex × 0.25)
 */
export const calculateUnitMultiplier = (byteCount: number): number => {
    if (byteCount < 1) return 1
    const unitIndex = Math.floor(Math.log10(byteCount) / 3)
    return 1 + unitIndex * 0.25
}

/**
 * Coffee Generation: (Clicks_per_minute) ^ 0.8 / 60 (to get per second or tick)
 * Here we return the base gain factor.
 */
export const calculateCoffeeGain = (clicksPerMinute: number): number => {
    return Math.pow(clicksPerMinute, 0.8)
}

/**
 * Automation factor: 1 + Σ (TierMult_i × 0.6^i)
 */
export const calculateAutomationFactor = (activeTiers: { mult: number, index: number }[]): number => {
    return 1 + activeTiers.reduce((acc, tier) => acc + (tier.mult * Math.pow(0.6, tier.index)), 0)
}

/**
 * Price Scaling: baseCost * (1.15 ^ count)
 */
export const calculateCost = (baseCost: number, count: number): number => {
    return baseCost * Math.pow(1.15, count)
}

/**
 * Formatter for bytes
 */
export const formatBytes = (bytes: number): string => {
    if (!bytes || bytes <= 0 || isNaN(bytes)) return '0 B'
    const k = 1000
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
    const i = Math.max(0, Math.floor(Math.log(bytes) / Math.log(k)))
    // Ensure we don't go out of bounds for extremely large numbers
    const unitIndex = Math.min(i, sizes.length - 1)
    return parseFloat((bytes / Math.pow(k, unitIndex)).toFixed(2)) + ' ' + sizes[unitIndex]
}
/**
 * Calculate the production multipliers split by Buffs and Debuffs.
 */
export const calculateMultipliers = (state: {
    bytes: number,
    bytesLife: number,
    reputation: number,
    insight: number,
    paradigm: number,
    incidentCount: number,
    techUnlocked: string[],
    automationTiers: number[]
}, automationTiersData: { id: number, mult: number }[]): { buffMult: number, debuffMult: number, totalMult: number } => {
    // Buffs
    const unitMult = calculateUnitMultiplier(state.bytes)
    const repMult = calculateReputationMult(state.reputation)
    const resetMult = calculateSoftResetMult(state.insight) * calculateHardResetMult(state.paradigm)

    let techMult = 1
    if (state.techUnlocked.includes('docker')) techMult *= 1.15

    const activeTierData = automationTiersData
        .filter(t => state.automationTiers.includes(t.id))
        .map((t, i) => ({ mult: t.mult, index: i + 1 }))
    const automationFactor = calculateAutomationFactor(activeTierData)

    const buffMult = repMult * unitMult * resetMult * techMult * automationFactor

    // Debuffs
    const globalSlowdown = calculateGlobalSlowdown(state.bytesLife)
    const entropyFactor = Math.exp(-state.incidentCount / 10)
    const debuffMult = globalSlowdown * entropyFactor

    return {
        buffMult,
        debuffMult,
        totalMult: buffMult * debuffMult
    }
}
