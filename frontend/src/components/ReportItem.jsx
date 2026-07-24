import { useState } from "react";
import { getContract } from "../contracts/contract";

function ReportItem() {

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    async function reportItem() {

        if (!name.trim() || !description.trim()) {

            alert("Please fill in all fields.");

            return;

        }

        try {

            const contract = await getContract();

            const tx = await contract.reportLostItem(
                name,
                description
            );

            await tx.wait();

            alert("Item reported successfully!");

            setName("");
            setDescription("");

            window.location.reload();

        } catch (error) {

            console.log(error);

            alert("Transaction failed.");

        }

    }

    return (

        <div>

            <h2>📝 Report Lost Item</h2>

            <input
                type="text"
                placeholder="Enter Item Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="text"
                placeholder="Enter Item Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button onClick={reportItem}>
                🚀 Report Item
            </button>

        </div>

    );

}

export default ReportItem;