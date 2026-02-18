import { useState, useEffect, useCallback, useRef } from 'react'
import {
    calculateClickDecay,
    calculateGlobalSlowdown,
    calculateReputationMult,
    calculateEntropy,
    calculateUnitMultiplier,
    calculateCost,
    calculateInsightGain,
    calculateSoftResetMult,
    calculateParadigmGain,
    calculateHardResetMult,
    calculateMultipliers
} from '../logic/formulas'
import { TICK_RATE, PRODUCERS, COFFEE_BOOST_DURATION, COFFEE_BOOST_MULT, AUTOMATION_TIERS } from '../logic/constants'

export interface GameState {
    bytes: number
    bytesRun: number
    bytesLife: number
    reputation: number
    coffee: number
    insight: number
    paradigm: number
    entropy: number // This is the calculated value, but we store incidentCount
    incidentCount: number
    timePlayed: number
    producers: Record<string, number>
    automationTiers: number[]
    techUnlocked: string[]
    autoBuyUnlocked: string[]
    autoBuyEnabled: string[]
    lastUpdate: number
    coffeeBoostUntil: number
    clicksHistory: { time: number }[]
    bytesPerSecond: number
}

const INITIAL_STATE: GameState = {
    bytes: 0,
    bytesRun: 0,
    bytesLife: 0,
    reputation: 0,
    coffee: 0,
    insight: 0,
    paradigm: 0,
    entropy: 0,
    incidentCount: 0,
    timePlayed: 0,
    producers: {},
    automationTiers: [],
    techUnlocked: [],
    autoBuyUnlocked: [],
    autoBuyEnabled: [],
    lastUpdate: Date.now(),
    coffeeBoostUntil: 0,
    clicksHistory: [],
    bytesPerSecond: 0,
}

export function useGameStore() {
    const [state, setState] = useState<GameState>(() => {
        const saved = localStorage.getItem('clicker_tech_save')
        if (saved) {
            try {
                const parsed = JSON.parse(saved)
                return { ...INITIAL_STATE, ...parsed, lastUpdate: Date.now() }
            } catch (e) {
                return INITIAL_STATE
            }
        }
        return INITIAL_STATE
    })

    const stateRef = useRef(state)
    stateRef.current = state

    // Persistence
    useEffect(() => {
        const interval = setInterval(() => {
            localStorage.setItem('clicker_tech_save', JSON.stringify(stateRef.current))
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    const tick = useCallback(() => {
        const now = Date.now()
        const dt = (now - stateRef.current.lastUpdate) / 1000
        if (dt <= 0) return

        setState((prev) => {
            // 1. Calculate Multipliers
            const globalSlowdown = calculateGlobalSlowdown(prev.bytesLife)
            const repMult = calculateReputationMult(prev.reputation)
            const unitMult = calculateUnitMultiplier(prev.bytes)

            const currentEntropy = calculateEntropy(prev.incidentCount)
            const entropyFactor = 1 - currentEntropy

            const softResetMult = calculateSoftResetMult(prev.insight)
            const hardResetMult = calculateHardResetMult(prev.paradigm)
            const resetMult = softResetMult * hardResetMult

            // Tech Tree Bonuses (Simple mapping)
            let techMult = 1
            if (prev.techUnlocked.includes('docker')) techMult *= 1.15

            // 2. Base Production from Producers
            let passiveProduction = 0
            PRODUCERS.forEach((p: any) => {
                const count = prev.producers[p.id] || 0
                passiveProduction += p.baseProduction * count
            })

            // 3. Final Production
            const { totalMult } = calculateMultipliers(prev, AUTOMATION_TIERS)
            let totalProduction = passiveProduction * totalMult

            if (isNaN(totalProduction) || totalProduction < 0) totalProduction = 0

            const bytesGained = totalProduction * dt

            // 4. Incident Generation (Random Events)
            let newIncidentCount = prev.incidentCount
            // Min chance 2% after some time, based on formula: min(0.2, ln(t + 1) / 1000)
            const eventChance = Math.min(0.2, Math.log(prev.timePlayed + 1) / 1000)
            if (Math.random() < eventChance * dt * 0.1) { // scaled down for tick freq
                newIncidentCount += 1
            }

            // 5. Update Time and State
            const newTimePlayed = prev.timePlayed + dt
            const oneMinuteAgo = now - 60000
            const newClicksHistory = prev.clicksHistory.filter(c => c.time > oneMinuteAgo)
            const cpm = newClicksHistory.length
            const coffeeGain = (Math.pow(cpm, 0.8) / 60) * dt

            // Auto-Reputation if tech unlocked
            let newReputation = prev.reputation
            if (prev.techUnlocked.includes('ci_cd')) {
                newReputation += 0.01 * dt * (1 + prev.bytesLife / 1e6)
            }

            // --- Auto-purchase Logic ---
            let currentBytes = prev.bytes + bytesGained
            const newProducers = { ...prev.producers }

            // Iterate through producers and buy if auto-buy is enabled and affordable
            PRODUCERS.forEach((p) => {
                if (prev.autoBuyEnabled.includes(p.id)) {
                    const count = newProducers[p.id] || 0
                    const cost = calculateCost(p.baseCost, count)
                    if (currentBytes >= cost) {
                        currentBytes -= cost
                        newProducers[p.id] = count + 1
                    }
                }
            })

            return {
                ...prev,
                bytes: currentBytes,
                bytesRun: prev.bytesRun + bytesGained,
                bytesLife: prev.bytesLife + bytesGained,
                coffee: prev.coffee + coffeeGain,
                reputation: newReputation,
                incidentCount: newIncidentCount,
                entropy: currentEntropy,
                timePlayed: newTimePlayed,
                lastUpdate: now,
                clicksHistory: newClicksHistory,
                bytesPerSecond: totalProduction,
                producers: newProducers,
            }
        })
    }, [])

    useEffect(() => {
        const interval = setInterval(tick, TICK_RATE)
        return () => clearInterval(interval)
    }, [tick])

    const handleClick = useCallback(() => {
        const now = Date.now()
        setState((prev) => {
            let clickDecay = calculateClickDecay(prev.bytesLife)
            if (prev.techUnlocked.includes('git')) clickDecay = calculateClickDecay(prev.bytesLife * 0.9)

            const isCoffeeBoosted = now < prev.coffeeBoostUntil
            const coffeeMult = isCoffeeBoosted ? COFFEE_BOOST_MULT : 1

            const clickValue = 1 * clickDecay * coffeeMult

            return {
                ...prev,
                bytes: prev.bytes + clickValue,
                bytesRun: prev.bytesRun + clickValue,
                bytesLife: prev.bytesLife + clickValue,
                clicksHistory: [...prev.clicksHistory, { time: now }]
            }
        })
    }, [])

    const buyProducer = useCallback((id: string) => {
        const producer = PRODUCERS.find((p: any) => p.id === id)
        if (!producer) return

        setState((prev) => {
            const count = prev.producers[id] || 0
            const cost = calculateCost(producer.baseCost, count)

            if (prev.bytes < cost) return prev

            return {
                ...prev,
                bytes: prev.bytes - cost,
                producers: {
                    ...prev.producers,
                    [id]: count + 1
                }
            }
        })
    }, [])

    const unlockAutomation = useCallback((tierId: number) => {
        const tier = AUTOMATION_TIERS.find(t => t.id === tierId)
        if (!tier) return

        setState(prev => {
            if (prev.bytes < tier.cost || prev.automationTiers.includes(tierId)) return prev
            return {
                ...prev,
                bytes: prev.bytes - tier.cost,
                automationTiers: [...prev.automationTiers, tierId]
            }
        })
    }, [])

    const unlockAutoBuy = useCallback((producerId: string, cost: number) => {
        setState(prev => {
            if (prev.bytes < cost || prev.autoBuyUnlocked.includes(producerId)) return prev
            return {
                ...prev,
                bytes: prev.bytes - cost,
                autoBuyUnlocked: [...prev.autoBuyUnlocked, producerId],
                autoBuyEnabled: [...prev.autoBuyEnabled, producerId] // Enable by default when bought
            }
        })
    }, [])

    const toggleAutoBuy = useCallback((producerId: string) => {
        setState(prev => {
            if (!prev.autoBuyUnlocked.includes(producerId)) return prev
            const isEnabled = prev.autoBuyEnabled.includes(producerId)
            return {
                ...prev,
                autoBuyEnabled: isEnabled
                    ? prev.autoBuyEnabled.filter(id => id !== producerId)
                    : [...prev.autoBuyEnabled, producerId]
            }
        })
    }, [])

    const unlockTech = useCallback((techId: string, cost: number) => {
        setState(prev => {
            if (prev.bytes < cost || prev.techUnlocked.includes(techId)) return prev
            return {
                ...prev,
                bytes: prev.bytes - cost,
                techUnlocked: [...prev.techUnlocked, techId]
            }
        })
    }, [])

    const softReset = useCallback(() => {
        setState(prev => {
            const insightGain = calculateInsightGain(prev.bytesRun)
            if (insightGain < 0.1) return prev // Min threshold for reset

            return {
                ...INITIAL_STATE,
                bytesLife: prev.bytesLife,
                insight: prev.insight + insightGain,
                paradigm: prev.paradigm,
                techUnlocked: prev.techUnlocked,
                timePlayed: prev.timePlayed,
                lastUpdate: Date.now()
            }
        })
    }, [])

    const hardReset = useCallback(() => {
        setState(prev => {
            const paradigmGain = calculateParadigmGain(prev.insight)
            if (paradigmGain < 0.1) return prev

            return {
                ...INITIAL_STATE,
                paradigm: prev.paradigm + paradigmGain,
                lastUpdate: Date.now()
            }
        })
    }, [])

    const useCoffee = useCallback((type: 'boost' | 'entropy') => {
        setState(prev => {
            if (prev.coffee < 1) return prev

            if (type === 'boost') {
                return {
                    ...prev,
                    coffee: prev.coffee - 1,
                    coffeeBoostUntil: Date.now() + COFFEE_BOOST_DURATION
                }
            } else {
                // Remove 25% entropy (incident count reduction)
                return {
                    ...prev,
                    coffee: prev.coffee - 1,
                    incidentCount: Math.max(0, prev.incidentCount - 2.5) // reduction of incident count reduces entropy exponentially
                }
            }
        })
    }, [])

    return {
        state,
        handleClick,
        buyProducer,
        unlockAutomation,
        unlockAutoBuy,
        toggleAutoBuy,
        unlockTech,
        softReset,
        hardReset,
        useCoffee
    }
}
