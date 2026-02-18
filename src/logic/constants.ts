export const TICK_RATE = 100 // 10 ticks per second (100ms)

export const UNITS = ['Byte', 'KB', 'MB', 'GB', 'TB', 'PB']

export const PRODUCERS = [
    { id: 'assembly', name: 'Assembly', baseCost: 10, baseProduction: 0.1, description: 'Low-level manual labor.' },
    { id: 'cobol', name: 'COBOL', baseCost: 100, baseProduction: 1, description: 'Maintaining the legacy.' },
    { id: 'c', name: 'C', baseCost: 1000, baseProduction: 8, description: 'Efficiency at its finest.' },
    { id: 'java', name: 'Java', baseCost: 12000, baseProduction: 47, description: 'Write once, run anywhere... hopefully.' },
    { id: 'python', name: 'Python', baseCost: 130000, baseProduction: 260, description: 'There is a library for that.' },
    { id: 'js', name: 'JavaScript', baseCost: 1400000, baseProduction: 1400, description: 'The engine of the web.' },
    { id: 'dist_systems', name: 'Distributed Systems', baseCost: 20000000, baseProduction: 12000, description: 'Complexity squared.' },
]

export const AUTOMATION_TIERS = [
    { id: 1, name: 'Scripts', mult: 1.5, cost: 500 },
    { id: 2, name: 'Bots', mult: 2.5, cost: 5000 },
    { id: 3, name: 'AI', mult: 4.0, cost: 50000 },
    { id: 4, name: 'Self-optimizing AI', mult: 6.5, cost: 1000000 },
]

export const COFFEE_BOOST_DURATION = 30000 // 30 seconds
export const COFFEE_BOOST_MULT = 2
export const ENTROPY_REMOVAL_COFFEE = 0.25
