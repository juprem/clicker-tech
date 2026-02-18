import React from 'react'
import { Card, Button, Typography, Space, Switch, Tooltip, Badge } from 'antd'
import { PRODUCERS } from '../logic/constants'
import { formatBytes } from '../logic/formulas'
import { Cpu, Power, PowerOff, Zap, ShieldCheck } from 'lucide-react'

const { Text, Title } = Typography

interface AutomationTabProps {
    currentBytes: number
    autoBuyUnlocked: string[]
    autoBuyEnabled: string[]
    onUnlock: (producerId: string, cost: number) => void
    onToggle: (producerId: string) => void
}

export const AutomationTab: React.FC<AutomationTabProps> = ({
    currentBytes,
    autoBuyUnlocked,
    autoBuyEnabled,
    onUnlock,
    onToggle
}) => {
    return (
        <div className="flex flex-col gap-4 p-2 h-full overflow-y-auto">
            <div className="bg-terminal-accent/5 border border-terminal-accent/20 rounded p-4 mb-2">
                <Title level={5} className="text-terminal-text m-0 flex items-center gap-2">
                    <Cpu size={18} /> Subroutine Automation
                </Title>
                <Text className="text-[10px] text-terminal-text/50 uppercase">Auto-purchase protocols for programming tech</Text>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-8">
                {PRODUCERS.map((p, index) => {
                    const isUnlocked = autoBuyUnlocked.includes(p.id)
                    const isEnabled = autoBuyEnabled.includes(p.id)
                    // Price formula: base * 10 * 2^n
                    const unlockCost = p.baseCost * 10 * Math.pow(2, index)
                    const canAfford = currentBytes >= unlockCost

                    return (
                        <Card
                            key={p.id}
                            size="small"
                            className={`transition-all ${isUnlocked ? 'border-terminal-accent shadow-[0_0_8px_rgba(0,143,17,0.1)]' : 'opacity-60 grayscale'}`}
                        >
                            <div className="flex items-center justify-between mb-3">
                                <Space>
                                    <div className={`p-1.5 rounded ${isUnlocked ? 'bg-terminal-accent/10' : 'bg-terminal-dim/10'}`}>
                                        <Zap size={14} className={isUnlocked ? 'text-terminal-text' : 'text-terminal-dim'} />
                                    </div>
                                    <Text className={`font-bold text-xs ${isUnlocked ? 'text-terminal-text' : 'text-terminal-text/70'}`}>
                                        AUTO: {p.name}
                                    </Text>
                                </Space>
                                {isUnlocked && (
                                    <Switch
                                        size="small"
                                        checked={isEnabled}
                                        onChange={() => onToggle(p.id)}
                                        className={isEnabled ? 'bg-terminal-accent' : 'bg-terminal-dim'}
                                    />
                                )}
                            </div>

                            {!isUnlocked ? (
                                <div className="flex flex-col gap-2">
                                    <Text className="text-[9px] text-terminal-dim uppercase font-mono tracking-tighter">
                                        Status: Protocol Fragmented
                                    </Text>
                                    <Button
                                        size="small"
                                        type="primary"
                                        disabled={!canAfford}
                                        onClick={() => onUnlock(p.id, unlockCost)}
                                        className="text-[10px] h-7 font-mono"
                                    >
                                        RESTORE [{formatBytes(unlockCost)}]
                                    </Button>
                                </div>
                            ) : (
                                <div className="flex items-center justify-between">
                                    <Text className={`text-[9px] uppercase font-mono ${isEnabled ? 'text-terminal-accent' : 'text-terminal-dim'}`}>
                                        {isEnabled ? 'Monitoring Market...' : 'Protocol Suspended'}
                                    </Text>
                                    {isEnabled ? <Power size={12} className="text-terminal-accent animate-pulse" /> : <PowerOff size={12} className="text-terminal-dim" />}
                                </div>
                            )}
                        </Card>
                    )
                })}
            </div>
        </div>
    )
}
