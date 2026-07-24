import { useState } from "react";
import "./App.css";

import ConnectWallet from "./components/ConnectWallet";
import ReportItem from "./components/ReportItem";
import ViewItems from "./components/ViewItems";

function App() {

  const [connected, setConnected] = useState(false);

  return (

    <div className="App">

      <header>

        <h1>🔍 Lost & Found Registry</h1>

        <p>
          Secure Blockchain-Based Lost & Found System
        </p>

      </header>

      <div className="wallet-card">

        <ConnectWallet
          onConnect={() => setConnected(true)}
        />

      </div>

      {

        connected &&

        <>

          <div className="section">

            <ReportItem />

          </div>

          <div className="section">

            <ViewItems />

          </div>

        </>

      }

      <footer>

        <hr style={{marginBottom:"15px"}}/>

        <p>

          © 2026 Lost & Found Registry

        </p>

        <p>

          Powered by Ethereum • Hardhat • React • MetaMask

        </p>

      </footer>

    </div>

  );

}

export default App;