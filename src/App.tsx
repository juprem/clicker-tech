import { Layout, Tabs, ConfigProvider, theme } from 'antd'
import { useGameStore } from './hooks/useGameStore'
import { ResourceBar } from './components/ResourceBar'
import { MainTerminal } from './components/MainTerminal'
import { ProducerList } from './components/ProducerList'
import { AutomationTab } from './components/AutomationTab'
import { BonusTab } from './components/BonusTab'
import { TechTree } from './components/TechTree'
import { PrestigePanel } from './components/PrestigePanel'
import { LexicalTab } from './components/LexicalTab'
import { Terminal, Zap, GitBranch, History, Sparkles, Book } from 'lucide-react'

const { Content } = Layout

function App() {
    const {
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
    } = useGameStore()

    const items = [
        {
            key: '1',
            label: <span className="flex items-center gap-2"><Terminal size={14} /> CONSOLE</span>,
            children: <MainTerminal onClock={handleClick} />,
        },
        {
            key: '2',
            label: <span className="flex items-center gap-2"><Zap size={14} /> AUTOMATION</span>,
            children: (
                <AutomationTab
                    currentBytes={state.bytes}
                    autoBuyUnlocked={state.autoBuyUnlocked}
                    autoBuyEnabled={state.autoBuyEnabled}
                    onUnlock={unlockAutoBuy}
                    onToggle={toggleAutoBuy}
                />
            ),
        },
        {
            key: 'bonus',
            label: <span className="flex items-center gap-2"><Sparkles size={14} /> BONUS</span>,
            children: <BonusTab activeTiers={state.automationTiers} currentBytes={state.bytes} onUnlock={unlockAutomation} />,
        },
        {
            key: '3',
            label: <span className="flex items-center gap-2"><GitBranch size={14} /> RESEARCH</span>,
            children: <TechTree currentBytes={state.bytes} unlockedIds={state.techUnlocked} onUnlock={unlockTech} />,
        },
        {
            key: '4',
            label: <span className="flex items-center gap-2"><History size={14} /> PRESTIGE</span>,
            children: (
                <PrestigePanel
                    state={state}
                    onSoftReset={softReset}
                    onHardReset={hardReset}
                    onUseCoffee={useCoffee}
                />
            ),
        },
        {
            key: 'lexical',
            label: <span className="flex items-center gap-2"><Book size={14} /> LEXICAL</span>,
            children: <LexicalTab />,
        },
    ]

    return (
        <ConfigProvider
            theme={{
                algorithm: theme.darkAlgorithm,
                components: {
                    Tabs: {
                        itemColor: '#003b00',
                        itemSelectedColor: '#00ff41',
                        inkBarColor: '#00ff41',
                        itemActiveColor: '#00ff41',
                        itemHoverColor: '#008f11',
                        titleFontSize: 12,
                    },
                    Card: {
                        colorBgContainer: 'rgba(0, 59, 0, 0.05)',
                        colorBorderSecondary: '#003b00',
                    }
                }
            }}
        >
            <Layout className="h-screen bg-terminal-bg overflow-hidden flex flex-col">
                <ResourceBar state={state} />

                <Content className="p-4 pt-0 flex gap-4 overflow-hidden flex-1">
                    <div className="flex-1 flex flex-col min-w-0">
                        <Tabs
                            defaultActiveKey="1"
                            items={items}
                            className="h-full custom-tabs"
                        />
                    </div>
                    <ProducerList
                        state={state}
                        onBuy={buyProducer}
                    />
                </Content>

                <footer className="px-4 py-1 bg-terminal-bg border-t border-terminal-accent/10 flex justify-between items-center text-[10px] font-mono text-terminal-dim">
                    <div className="flex gap-4">
                        <span>SESSION: {Math.floor(state.timePlayed)}s</span>
                        <span>LIFE_BYTES: {state.bytesLife.toExponential(2)}</span>
                    </div>
                    <span>BUILD_VERSION: 1.1.0-STABLE</span>
                    <span>SYSLOG: OK</span>
                </footer>
            </Layout>

            <style>{`
                .custom-tabs { height: 100%; display: flex; flex-direction: column; }
                .custom-tabs .ant-tabs-content-holder { flex: 1; overflow: hidden; }
                .custom-tabs .ant-tabs-content { height: 100%; overflow: hidden; }
                .custom-tabs .ant-tabs-tabpane { height: 100%; overflow: hidden; }
                .ant-tabs-nav { margin-bottom: 8px !important; }
            `}</style>
        </ConfigProvider>
    )
}

export default App
