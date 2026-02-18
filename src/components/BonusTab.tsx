import React from 'react'
import { Card, Typography, Space, Progress, Button } from 'antd'
import { AUTOMATION_TIERS } from '../logic/constants'
import { calculateAutomationFactor } from '../logic/formulas'
import { Zap, Bot, Cpu, Box, Sparkles } from 'lucide-react'

const { Text, Title } = Typography

const ICONS: Record<number, any> = {
    1: Zap,
    2: Bot,
    3: Cpu,
    4: Box,
}

interface BonusTabProps {
    currentBytes: number
    activeTiers: number[]
    onUnlock: (tierId: number) => void
}

export const BonusTab: React.FC<BonusTabProps> = ({ currentBytes, activeTiers, onUnlock }) => {
    const automationFactor = calculateAutomationFactor(
        AUTOMATION_TIERS.filter(t => activeTiers.includes(t.id)).map((t, i) => ({ mult: t.mult, index: i + 1 }))
    )

    return (
        <div className="flex flex-col gap-4 p-2 h-full overflow-y-auto">
            <div className="bg-terminal-accent/5 border border-terminal-accent/20 rounded p-4 mb-2">
                <div className="flex justify-between items-center">
                    <Title level={5} className="text-terminal-text m-0 flex items-center gap-2">
                        <Sparkles size={18} /> Global Multipliers
                    </Title>
                    <Text className="text-terminal-accent font-bold font-mono text-lg">x{automationFactor.toFixed(2)}</Text>
                </div>
                <Text className="text-[10px] text-terminal-text/50 uppercase">Permanent boosts to overall system throughput</Text>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-8">
                {AUTOMATION_TIERS.map((tier) => {
                    const isUnlocked = activeTiers.includes(tier.id)
                    const canAfford = currentBytes >= tier.cost
                    const Icon = ICONS[tier.id] || Zap

                    return (
                        <Card
                            key={tier.id}
                            size="small"
                            className={`transition-all ${isUnlocked ? 'border-terminal-accent shadow-[0_0_10px_rgba(0,143,17,0.15)] bg-terminal-accent/5' : 'opacity-60'}`}
                        >
                            <div className="flex gap-3">
                                <div className={`p-2 rounded h-fit ${isUnlocked ? 'bg-terminal-accent/20' : 'bg-terminal-dim/20'}`}>
                                    <Icon size={20} className={isUnlocked ? 'text-terminal-text' : 'text-terminal-dim'} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between">
                                        <Text className={`font-bold ${isUnlocked ? 'text-terminal-text' : 'text-terminal-text/70'}`}>{tier.name}</Text>
                                        {isUnlocked && <Text className="text-[9px] text-terminal-accent font-bold bg-terminal-accent/10 px-1 rounded">ACTIVE</Text>}
                                    </div>
                                    <Text className="text-[11px] text-terminal-text/60 block mt-1">Production Multiplier: x{tier.mult}</Text>

                                    <div className="mt-3">
                                        {isUnlocked ? (
                                            <div className="h-1 bg-terminal-accent/30 rounded-full w-full" />
                                        ) : (
                                            <Button
                                                size="small"
                                                type="primary"
                                                block
                                                disabled={!canAfford}
                                                onClick={() => onUnlock(tier.id)}
                                                className="font-mono text-[10px] h-7"
                                            >
                                                UNLOCK [{tier.cost.toExponential(1)} B]
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
