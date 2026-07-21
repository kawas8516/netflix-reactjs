import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode is used to highlight potential problems in an application. It activates additional checks and warnings for its descendants.
// App is the main component of the application that will be rendered inside the root element of the HTML document.
// createRoot is a method from the ReactDOM library that creates a root for rendering the React application. It takes a DOM element (in this case, the element with the id 'root') and prepares it for rendering the React component tree.
//Magic Of React happens here, where the App component is rendered inside the StrictMode wrapper, which helps in identifying potential issues in the application during development.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
