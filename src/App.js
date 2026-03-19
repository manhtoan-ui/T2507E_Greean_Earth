import logo from './logo.svg';
import './App.css';
import React from "react";
import Header from "./components/Header";

function App() {
  return (
    <div>
      <Header />
      <div className="container mt-4">
        <h1>Test Header React</h1>
        <p>Đây là nội dung trang.</p>
      </div>
    </div>
  );
}

export default App;

    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>