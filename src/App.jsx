import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button, Space, Typography } from 'antd'
const { Title, Paragraph } = Typography

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <Typography>
        <Title>Vite + React + Ant Design</Title>
        <Paragraph>
          下面是使用 Ant Design 组件的示例：
        </Paragraph>
      </Typography>
      <Space direction="vertical" style={{ width: '100%' }}>
        <div className="card">
          <Space>
            <Button type="primary" onClick={() => setCount((count) => count + 1)}>
              Count is {count}
            </Button>
            <Button onClick={() => setCount(0)}>Reset</Button>
          </Space>
          <Paragraph style={{ marginTop: '16px' }}>
            Edit <code>src/App.jsx</code> and save to test HMR
          </Paragraph>
        </div>
        <Paragraph className="read-the-docs">
          Click on the Vite and React logos to learn more
        </Paragraph>
      </Space>
    </>
  )
}

export default App