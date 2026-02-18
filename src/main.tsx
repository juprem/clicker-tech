import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { ConfigProvider, theme } from 'antd'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ConfigProvider
            theme={{
                algorithm: theme.darkAlgorithm,
                token: {
                    colorPrimary: '#008f11',
                    colorBgBase: '#0c0c0c',
                    colorTextBase: '#00ff41',
                    fontFamily: 'JetBrains Mono, Fira Code, monospace',
                },
            }}
        >
            <App />
        </ConfigProvider>
    </React.StrictMode>,
)
