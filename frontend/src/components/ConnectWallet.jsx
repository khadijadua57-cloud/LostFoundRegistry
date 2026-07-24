import { useState } from "react";

function ConnectWallet({ onConnect }) {

    const [account, setAccount] = useState("");

    async function connect() {

        try {

            const accounts = await window.ethereum.request({
                method: "eth_requestAccounts"
            });

            setAccount(accounts[0]);

            onConnect();

        } catch (error) {

            console.log(error);

        }

    }

    function shortAddress(address) {

        return address.substring(0, 6) + "..." + address.substring(address.length - 4);

    }

    return (

        <div>

            {

                account ?

                <>

                    <h2>✅ Wallet Connected</h2>

                    <h3>{shortAddress(account)}</h3>

                    <p>Your wallet is connected successfully.</p>

                </>

                :

                <>

                    <h2>👛 Connect Wallet</h2>

                    <p>
                        Connect MetaMask to use the Lost & Found Registry.
                    </p>

                    <br/>

                    <button onClick={connect}>
                        Connect MetaMask
                    </button>

                </>

            }

        </div>

    );

}

export default ConnectWallet;