import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
// Aşağıdaki importlar ÇOK ÖNEMLİ
import { BrowserRouter } from 'react-router-dom' 
import { Provider } from 'react-redux'
import { store } from './redux/store.js'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      {/* İŞTE BURASI EKSİK: App bileşenini BrowserRouter içine alıyoruz */}
      <BrowserRouter> 
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)