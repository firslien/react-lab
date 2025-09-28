# React + Vite

项目用于测试 react 组件

## 1. 初始化

```bash
npm create vite@latest react-lab -- --template react
cd react-lab
npm install
npm run dev
```

## 2. 集成 ant-design

```bash
npm install antd
```

## 3. 集成 react-router-dom

```bash
npm install react-router-dom
```

```javascript
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```
