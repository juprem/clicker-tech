import React from 'react'
import { Card, Typography, Space, Badge, Button, Tooltip } from 'antd'
import { GitBranch, Box, Layers, Zap, Info, CheckCircle2 } from 'lucide-react'
import { formatBytes } from '../logic/formulas'

const { Text, Title } = Typography

const TECH_NODES = [
    { id: 'git', name: 'Version Control', cost: 50, description: 'Reduces click decay impact by 10%.', icon: GitBranch },
    { id: 'docker', name: 'Containerization', cost: 1000, description: 'Increases all production by 15%.', icon: Box },
    { id: 'ci_cd', name: 'CI/CD Pipelines', cost: 10000, description: 'Automates reputation gain over time.', icon: Layers },
    { id: 'serverless', name: 'Serverless Arch', cost: 100000, description: 'Reduces entropy generation rate.', icon: Zap },
]

interface TechTreeProps {
    currentBytes: number
    unlockedIds: string[]
    onUnlock: (id: string, cost: number) => void
}

export const TechTree: React.FC<TechTreeProps> = ({ currentBytes, unlockedIds, onUnlock }) => {
    return (
        <div className="flex flex-col gap-4 p-2 h-full overflow-y-auto">
            <div className="bg-terminal-accent/5 border border-terminal-accent/20 rounded p-4 mb-2">
                <Title level={5} className="text-terminal-text m-0">Technology Tree</Title>
                <Text className="text-[10px] text-terminal-text/50 uppercase">Research permanent architectural upgrades</Text>
            </div>

            <div className="flex flex-col gap-4 relative pb-8">
                <div className="absolute left-6 top-4 bottom-4 w-0.5 bg-terminal-accent/10" />

                {TECH_NODES.map((node, index) => {
                    const isUnlocked = unlockedIds.includes(node.id)
                    const canAfford = currentBytes >= node.cost

                    return (
                        <div key={node.id} className="flex gap-4 relative z-10">
                            <div className="flex flex-col items-center">
                                <div className={`w-12 h-12 rounded-full bg-terminal-bg border-2 flex items-center justify-center transition-colors ${isUnlocked ? 'border-terminal-accent text-terminal-text shadow-[0_0_8px_rgba(0,255,65,0.3)]' : 'border-terminal-dim text-terminal-dim'
                                    }`}>
                                    <node.icon size={20} />
                                </div>
                                {index < TECH_NODES.length - 1 && <div className="w-0.5 flex-1 bg-terminal-accent/10 my-1" />}
                            </div>

                            <Card
                                size="small"
                                className={`flex-1 transition-all ${isUnlocked ? 'border-terminal-accent/50 bg-terminal-accent/5' : 'opacity-80'}`}
                            >
                                <div className="flex justify-between items-start">
                                    <Space direction="vertical" size={0}>
                                        <div className="flex items-center gap-2">
                                            <Text className={`font-bold ${isUnlocked ? 'text-terminal-text' : 'text-terminal-text/70'}`}>{node.name}</Text>
                                            {isUnlocked && <CheckCircle2 size={12} className="text-terminal-accent" />}
                                        </div>
                                        <Text className="text-[10px] text-terminal-text/60 italic">{node.description}</Text>
                                    </Space>
                                    {!isUnlocked && (
                                        <Badge count={`LOCKED`} style={{ backgroundColor: '#001a00', color: '#008f11', border: '1px solid #003b00', fontSize: '8px' }} />
                                    )}
                                </div>

                                <div className="mt-3 flex justify-between items-center">
                                    <Text className="text-[10px] font-mono text-terminal-dim">REQ: {formatBytes(node.cost)}</Text>
                                    {!isUnlocked ? (
                                        <Button
                                            size="small"
                                            type="primary"
                                            disabled={!canAfford}
                                            onClick={() => onUnlock(node.id, node.cost)}
                                            className="text-[10px] h-6 px-4"
                                        >
                                            RESEARCH
                                        </Button>
                                    ) : (
                                        <Text className="text-[10px] text-terminal-accent font-bold tracking-tighter uppercase">Integrated</Text>
                                    )}
                                </div>
                            </Card>
                        </div>
                    )
                })}
            </div>

            <div className="mt-auto p-3 bg-terminal-accent/5 rounded flex items-center gap-3 border border-terminal-accent/10">
                <Info size={16} className="text-terminal-accent" />
                <Text className="text-[10px] text-terminal-accent/70">
                    Advanced research nodes provide permanent multipliers that persist through Soft Resets.
                </Text>
            </div>
        </div>
    )
}
