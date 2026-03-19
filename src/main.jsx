import {createRoot} from "react-dom/client";
import "./index.css"
createRoot(document.getElementById("root")).render(
<div className="card">
  <nav className="navv">
    <img className="logo" src="/src/assets/react.svg"/>
    <h1 className="heading">Rules of JSX</h1>
  </nav>
  <ul className="list">
    <li>Return a single parent element</li>
    <li>Always close tags</li>
    <li>Use className instead of class</li>
    <li>Use camelCase for attributes</li>
    <li>Use {} for JavaScript expressions</li>
    <li>Inline CSS must be an object</li>
  </ul>
</div>
);