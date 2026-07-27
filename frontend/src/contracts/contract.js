import { ethers } from "ethers";
import LostFound from "./LostFound.json";

export const contractAddress = "0xd7A33CC96b2fe8d17b2a6D470cC6bbbA2DFf346A";

export async function getContract() {
    if (!window.ethereum) {
        alert("Please install MetaMask");
        return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);

    await provider.send("eth_requestAccounts", []);

    const signer = await provider.getSigner();

    return new ethers.Contract(
        contractAddress,
        LostFound.abi,
        signer
    );
}