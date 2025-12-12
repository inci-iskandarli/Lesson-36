import ReactDOM from 'react-dom/client'
import Student from "./Student"
import App from './App'
const root = ReactDOM.createRoot(document.getElementById("root")!)
root.render(
  <label>Enter your name</label>,)
const root2 = ReactDOM.createRoot(document.getElementById('root2')!)
root2.render(
  <input type='text'></input>,
)
const root3 = ReactDOM.createRoot(document.getElementById('root3')!)
root3.render(
  <p>I'm {2025-2012} years old. </p>
)

const root4 = ReactDOM.createRoot(document.getElementById("root4")!)
root4.render(<Student />);

ReactDOM.createRoot(document.getElementById("root5")!)
.render(<App />);