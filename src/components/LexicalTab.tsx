import React from 'react'
import { Typography, Table, Card, Space } from 'antd'
import { Info, BarChart3, Binary } from 'lucide-react'

const { Text, Title, Paragraph } = Typography

const UNIT_DATA = [
    { unit: 'Byte', abbr: 'B', exp: '10^0', value: '1' },
    { unit: 'KiloByte', abbr: 'KB', exp: '10^3', value: '1,000' },
    { unit: 'MegaByte', abbr: 'MB', exp: '10^6', value: '1,000,000' },
    { unit: 'GigaByte', abbr: 'GB', exp: '10^9', value: '1,000,000,000' },
    { unit: 'TeraByte', abbr: 'TB', exp: '10^12', value: '1,000,000,000,000' },
    { unit: 'PetaByte', abbr: 'PB', exp: '10^15', value: '1,000,000,000,000,000' },
    { unit: 'ExaByte', abbr: 'EB', exp: '10^18', value: '1,000,000,000,000,000,000' },
    { unit: 'ZettaByte', abbr: 'ZB', exp: '10^21', value: '...' },
    { unit: 'YottaByte', abbr: 'YB', exp: '10^24', value: '...' },
]

export const LexicalTab: React.FC = () => {
    const columns = [
        {
            title: 'Unit',
            dataIndex: 'unit',
            key: 'unit',
            render: (text: string) => <Text className="text-terminal-text font-bold">{text}</Text>
        },
        {
            title: 'Abbreviation',
            dataIndex: 'abbr',
            key: 'abbr',
            render: (text: string) => <Text className="text-terminal-accent font-mono">{text}</Text>
        },
        {
            title: 'Exponent',
            dataIndex: 'exp',
            key: 'exp',
            render: (text: string) => <Text className="text-terminal-dim font-mono">{text}</Text>
        },
        {
            title: 'Decimal Value',
            dataIndex: 'value',
            key: 'value',
            render: (text: string) => <Text className="text-terminal-text/70 font-mono text-xs">{text}</Text>
        }
    ]

    return (
        <div className="flex flex-col gap-4 p-2 h-full overflow-y-auto">
            <div className="bg-terminal-accent/5 border border-terminal-accent/20 rounded p-4 mb-2">
                <Title level={5} className="text-terminal-text m-0 flex items-center gap-2">
                    <Info size={18} /> Documentation: Suffix Lexical
                </Title>
                <Text className="text-[10px] text-terminal-text/50 uppercase">Reference for system-wide resource measurements</Text>
            </div>

            <div className="grid grid-cols-1 gap-4 pb-8">
                <Card size="small" className="bg-terminal-bg border-terminal-accent/10">
                    <div className="p-2">
                        <Title level={5} className="text-terminal-text text-sm mb-4 flex items-center gap-2">
                            <Binary size={14} /> Data Scale (Base 10)
                        </Title>
                        <Table
                            dataSource={UNIT_DATA}
                            columns={columns}
                            pagination={false}
                            size="small"
                            className="terminal-table"
                            rowKey="unit"
                        />
                    </div>
                </Card>

                <Card size="small" className="bg-terminal-accent/5 border-terminal-accent/20">
                    <Title level={5} className="text-terminal-text text-sm mb-2 flex items-center gap-2">
                        <BarChart3 size={14} /> Multiplication Logic
                    </Title>
                    <Paragraph className="text-[11px] text-terminal-text/80 font-mono leading-relaxed">
                        The system uses a standard SI decimal scaling (1000-based) for readability.
                        <br /><br />
                        <Text className="text-terminal-accent font-bold underline">B_life (Lifetime Bytes)</Text>
                        <br />
                        Total bytes produced across all sessions and resets. This value never decreases and is used to calculate system efficiency.
                        <br /><br />
                        <Text className="text-terminal-accent font-bold underline">Global Efficiency Formula</Text>
                        <br />
                        Efficiency = <Text className="bg-terminal-text/10 px-1 rounded">1.0 - (log10(B_life)/3 × 0.05)</Text>
                        <br />
                        Reduction: <Text className="text-terminal-accent">Progressive -5%</Text> per every 1,000x increase in scale.
                        <br />
                        At start (0 Bytes): <Text className="text-terminal-accent">100%</Text>
                        <br />
                        Note: Performance decreases asymptotically as knowledge base (B_life) grows.
                        <br /><br />
                        <Text className="text-terminal-accent font-bold">1 KB = 1,000 Bytes</Text>
                        <br />
                        <Text className="text-terminal-accent font-bold">1 MB = 1,000,000 Bytes</Text>
                    </Paragraph>
                </Card>
            </div>

            <style>{`
        .terminal-table .ant-table {
          background: transparent !important;
        }
        .terminal-table .ant-table-thead > tr > th {
          background: rgba(0, 255, 65, 0.05) !important;
          color: #008f11 !important;
          border-bottom: 1px solid #003b00 !important;
          font-family: monospace;
          font-size: 10px;
          text-transform: uppercase;
        }
        .terminal-table .ant-table-tbody > tr > td {
          border-bottom: 1px solid rgba(0, 59, 0, 0.2) !important;
        }
        .terminal-table .ant-table-tbody > tr:hover > td {
          background: rgba(0, 255, 65, 0.02) !important;
        }
      `}</style>
        </div>
    )
}
