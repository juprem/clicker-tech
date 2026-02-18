import React, { useState, useEffect, useRef } from 'react'
import { Typography } from 'antd'
import { Terminal as TerminalIcon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const { Text } = Typography

interface MainTerminalProps {
    onClock: () => void
}

const SNIPPETS = [
    'const data = await fetchData();',
    'function optimize(arr) { return arr.sort(); }',
    'import { useState } from "react";',
    'npm install project-dependencies',
    'git commit -m "Fix critical bug"',
    'docker-compose up -d',
    'kubectl apply -f deployment.yaml',
    'sudo rm -rf /cache',
    'pip install numpy pandas',
    './build.sh --release',
]

export const MainTerminal: React.FC<MainTerminalProps> = ({ onClock }) => {
    const [lines, setLines] = useState<{ id: number; text: string }[]>([
        { id: 0, text: 'System initialized...' },
        { id: 1, text: 'Awaiting input...' },
    ])
    const [inputText, setInputText] = useState('')
    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [lines])

    const handleAction = () => {
        onClock()
        const snippet = SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)]
        setLines(prev => [...prev.slice(-15), { id: Date.now(), text: `> ${snippet}` }])
    }

    return (
        <div
            className="flex-1 flex flex-col w-full h-full bg-terminal-bg rounded-lg border border-terminal-accent/20 overflow-hidden cursor-pointer selection:bg-terminal-accent/30"
            onClick={handleAction}
        >
            <div className="flex items-center gap-2 px-3 py-1.5 bg-terminal-accent/10 border-b border-terminal-accent/20">
                <TerminalIcon size={14} className="text-terminal-text" />
                <span className="text-xs font-mono text-terminal-text/70 uppercase tracking-widest">Interactive Developer Console</span>
            </div>

            <div
                ref={scrollRef}
                className="flex-1 p-4 font-mono text-sm space-y-1 overflow-y-auto scroll-smooth"
            >
                <AnimatePresence initial={false}>
                    {lines.map((line) => (
                        <motion.div
                            key={line.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-terminal-text/80"
                        >
                            {line.text}
                        </motion.div>
                    ))}
                </AnimatePresence>

                <div className="flex items-center gap-2 text-terminal-text">
                    <span>{'>'}</span>
                    <span className="animate-[pulse_1s_infinite]">_</span>
                </div>
            </div>

            <div className="p-4 bg-terminal- accent/5 border-t border-terminal-accent/10 flex justify-center items-center">
                <Text className="text-terminal-dim text-xs animate-pulse font-mono">
                    [ CLICK ANYWHERE IN THE TERMINAL TO PRODUCE BYTES ]
                </Text>
            </div>
        </div>
    )
}
