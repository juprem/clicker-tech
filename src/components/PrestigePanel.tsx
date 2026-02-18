import React from 'react'
import { Card, Button, Typography, Space, Tooltip, Divider, Progress } from 'antd'
import { History, Award, TrendingUp, AlertTriangle, Coffee, Zap } from 'lucide-react'
import { formatBytes, calculateInsightGain, calculateParadigmGain } from '../logic/formulas'
import { GameState } from '../hooks/useGameStore'

const { Text, Title, Paragraph } = Typography

interface PrestigePanelProps {
    state: GameState
    onSoftReset: () => void
    onHardReset: () => void
    onUseCoffee: (type: 'boost' | 'entropy') => void
}

export const PrestigePanel: React.FC<PrestigePanelProps> = ({ state, onSoftReset, onHardReset, onUseCoffee }) => {
    const pendingInsight = calculateInsightGain(state.bytesRun)
    const pendingParadigm = calculateParadigmGain(state.insight)

    const canSoftReset = pendingInsight >= 0.1
    const canHardReset = pendingParadigm >= 0.1

    return (
        <div className="flex flex-col gap-6 p-4 h-full overflow-y-auto">
            {/* Entropy Management Section */}
            <section>
                <Title level={5} className="text-terminal-text flex items-center gap-2 m-0 mb-3">
                    <AlertTriangle size={18} className="text-yellow-500" /> System Stability
                </Title>
                <Card size="small" className="bg-terminal-bg border-terminal-accent/20">
                    <div className="flex justify-between mb-2">
                        <Text className="text-terminal-text text-sm">System Entropy</Text>
                        <Text className={`font-bold ${state.entropy > 0.5 ? 'text-red-500' : 'text-terminal-accent'}`}>
                            {(state.entropy * 100).toFixed(1)}%
                        </Text>
                    </div>
                    <Progress
                        percent={state.entropy * 100}
                        showInfo={false}
                        strokeColor={state.entropy > 0.5 ? '#ff4d4f' : '#008f11'}
                        trailColor="#001a00"
                    />
                    <Paragraph className="text-[10px] text-terminal-text/50 mt-2 mb-4 uppercase">
                        Incidents occur randomly and increase entropy, penalizing total production.
                    </Paragraph>
                    <Button
                        block
                        icon={<Coffee size={14} />}
                        disabled={state.coffee < 1}
                        onClick={() => onUseCoffee('entropy')}
                        className="text-xs h-8"
                    >
                        USE COFFEE TO STABILIZE (-25% Entropy)
                    </Button>
                </Card>
            </section>

            <Divider className="border-terminal-accent/10 m-0" />

            {/* Soft Reset (Insight) */}
            <section>
                <Title level={5} className="text-terminal-text flex items-center gap-2 m-0 mb-3">
                    <TrendingUp size={18} /> Vertical Scaling (Soft Reset)
                </Title>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card size="small" className="bg-terminal-bg">
                        <div className="flex flex-col items-center text-center p-2">
                            <Award size={24} className="text-terminal-accent mb-2" />
                            <Text className="text-xs text-terminal-text/60 uppercase">Current Insight</Text>
                            <Text className="text-xl font-bold text-terminal-text">{state.insight.toFixed(2)} I</Text>
                            <Text className="text-[10px] text-terminal-accent mt-1">Multiplier: x{(1 + state.insight * 0.05).toFixed(2)}</Text>
                        </div>
                    </Card>
                    <Card size="small" className="bg-terminal-accent/5 border-terminal-accent/30">
                        <div className="flex flex-col items-center text-center p-2">
                            <History size={24} className="text-terminal-text/50 mb-2" />
                            <Text className="text-xs text-terminal-text/60 uppercase">Pending Gain</Text>
                            <Text className="text-xl font-bold text-terminal-accent">+{pendingInsight.toFixed(2)} I</Text>
                            <Button
                                type="primary"
                                size="small"
                                className="mt-2 text-[10px] w-full"
                                disabled={!canSoftReset}
                                onClick={onSoftReset}
                            >
                                RE-EXECUTE FROM SCRATCH
                            </Button>
                        </div>
                    </Card>
                </div>
                <Paragraph className="text-[10px] text-terminal-dim mt-3 uppercase italic leading-tight">
                    Soft reset clears all bytes and producers but consumes "Bytes this run" to grant INSIGHT,
                    providing a permanent production multiplier.
                </Paragraph>
            </section>

            <Divider className="border-terminal-accent/10 m-0" />

            {/* Hard Reset (Paradigm) */}
            <section className="opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
                <Title level={5} className="text-terminal-text flex items-center gap-2 m-0 mb-3">
                    <Zap size={18} className="text-blue-400" /> Paradigm Shift (Hard Reset)
                </Title>
                <Card size="small" className="border-blue-900 bg-blue-950/20">
                    <div className="flex justify-between items-center px-2 py-1">
                        <Space direction="vertical" size={0}>
                            <Text className="text-blue-300 font-bold block">Current Paradigm: {state.paradigm.toFixed(2)} P</Text>
                            <Text className="text-[10px] text-blue-400 font-mono">Pending: +{pendingParadigm.toFixed(2)} P</Text>
                        </Space>
                        <Button
                            danger
                            size="small"
                            className="text-[10px] bg-red-900/50 border-red-500"
                            disabled={!canHardReset}
                            onClick={onHardReset}
                        >
                            SHIFT PARADIGM
                        </Button>
                    </div>
                    <Text className="text-[9px] text-blue-300/40 uppercase block mt-2 px-2 pb-1">
                        WARNING: Hard reset clears Insight and Tech Tree. Highest level of progression.
                    </Text>
                </Card>
            </section>
        </div>
    )
}
