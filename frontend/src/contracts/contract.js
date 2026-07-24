import { ethers } from "ethers";
import LostFound from "./LostFound.json";


export const contractAddress = "0xDc64a140Aa3E981100a9becA4E685f962f0cF6C9";


export async function getContract(){

    const provider = new ethers.BrowserProvider(
        window.ethereum
    );

    const signer = await provider.getSigner();


    const contract = new ethers.Contract(
        contractAddress,
        LostFound.abi,
        signer
    );


    return contract;
}