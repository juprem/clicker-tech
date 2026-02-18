import React from 'react'
import { Card, Button, Typography, Space, Tooltip, Badge } from 'antd'
import { PRODUCERS, AUTOMATION_TIERS } from '../logic/constants'
import {
    calculateCost,
    formatBytes,
    calculateGlobalSlowdown,
    calculateReputationMult,
    calculateUnitMultiplier,
    calculateMultipliers
} from '../logic/formulas'
import { Code2, Hash, Terminal, Box, Database, Globe, Network, Info } from 'lucide-react'

const { Text, Title } = Typography

const ICONS: Record<string, any> = {
    assembly: Terminal,
    cobol: Hash,
    c: Code2,
    java: Box,
    python: Database,
    js: Globe,
    dist_systems: Network,
}

import { GameState } from '../hooks/useGameStore'

interface ProducerListProps {
    state: GameState
    onBuy: (id: string) => void
}

export const ProducerList: React.FC<ProducerListProps> = ({ state, onBuy }) => {
    // Calculate global factors for display
    const { buffMult, totalMult, debuffMult } = calculateMultipliers(state, AUTOMATION_TIERS)
    const efficiency = debuffMult // This now includes entropy too

    return (
        <div className="w-80 flex flex-col gap-3 h-full overflow-y-auto pr-2">
            <div className="flex justify-between items-center px-2 mb-2">
                <Title level={5} className="text-terminal-text m-0 flex items-center gap-2">
                    <Code2 size={18} /> Languages & Tech
                </Title>
                <Tooltip title={
                    <div className="text-[10px] font-mono">
                        <p className="font-bold border-b border-terminal-accent/30 mb-1">GLOBAL EFFICIENCY</p>
                        <p>Total production is scaled by efficiency.</p>
                        <p>Decreases smoothly as scale (B_life) grows.</p>
                        <p className="mt-1 text-terminal-accent">Rate: -5% per 1,000x increase</p>
                    </div>
                }>
                    <Badge
                        count={`${(efficiency * 100).toFixed(1)}%`}
                        size="small"
                        style={{ backgroundColor: '#003b00', color: '#00ff41', fontSize: '10px', boxShadow: 'none', border: '1px solid #008f11', cursor: 'help' }}
                    />
                </Tooltip>
            </div>

            {PRODUCERS.map((p) => {
                const count = state.producers[p.id] || 0
                const cost = calculateCost(p.baseCost, count)
                const canAfford = state.bytes >= cost
                const Icon = ICONS[p.id] || Code2
                const effectiveProd = p.baseProduction * totalMult

                return (
                    <Card
                        key={p.id}
                        size="small"
                        className={`transition-all duration-200 ${canAfford ? 'opacity-100' : 'opacity-40 grayscale hover:grayscale-0'}`}
                    >
                        <div className="flex justify-between items-start mb-2">
                            <Space>
                                <div className="p-1.5 bg-terminal-accent/10 rounded">
                                    <Icon size={16} className="text-terminal-text" />
                                </div>
                                <div>
                                    <div className="text-terminal-text font-bold text-sm">{p.name}</div>
                                    <div className="text-[10px] text-terminal-text/50 uppercase">{p.description}</div>
                                </div>
                            </Space>
                            <div className="text-terminal-accent text-xs font-bold">x{count}</div>
                        </div>

                        <div className="flex justify-between items-center mt-3">
                            <div className="flex flex-col">
                                <div className="flex items-center gap-1">
                                    <Text className="text-[10px] text-terminal-text/60 font-mono">PRODUCTION</Text>
                                    <Tooltip title={
                                        <div className="text-[10px] font-mono">
                                            <p className="border-b border-terminal-accent/30 mb-1">MATH BREAKDOWN</p>
                                            <p>RAW BASE: {p.baseProduction}/s</p>
                                            <p className="text-terminal-accent">BONUSES: x{buffMult.toFixed(2)}</p>
                                            <p>EFFICIENCY: {(efficiency * 100).toFixed(1)}%</p>
                                            <div className="border-t border-terminal-accent/30 mt-1 pt-1 text-terminal-accent">
                                                TOTAL MULT: x{totalMult.toFixed(2)}
                                            </div>
                                        </div>
                                    }>
                                        <Info size={10} className="text-terminal-dim cursor-help" />
                                    </Tooltip>
                                </div>
                                <div className="flex flex-col">
                                    <Text className="text-xs font-mono text-terminal-accent">
                                        +{formatBytes(effectiveProd)}/s
                                    </Text>
                                </div>
                            </div>
                            <Button
                                size="small"
                                type="primary"
                                disabled={!canAfford}
                                onClick={() => onBuy(p.id)}
                                className="font-mono text-[10px]"
                            >
                                BUY [{formatBytes(cost)}]
                            </Button>
                        </div>
                    </Card>
                )
            })}
        </div>
    )
}
