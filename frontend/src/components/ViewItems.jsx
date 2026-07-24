import { useEffect, useState } from "react";
import { getContract } from "../contracts/contract";

function ViewItems() {

    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");

    const [stats, setStats] = useState({
        total: 0,
        lost: 0,
        found: 0,
        returned: 0
    });

    async function loadItems() {

        try {

            const contract = await getContract();

            const total = Number(await contract.itemCount());

            const list = [];

            for (let i = 1; i <= total; i++) {

                const item = await contract.getItem(i);

                list.push(item);

            }

            setItems(list);

            let lost = 0;
            let found = 0;
            let returned = 0;

            list.forEach((item) => {

                if (Number(item.status) === 0)
                    lost++;
                else if (Number(item.status) === 1)
                    found++;
                else
                    returned++;

            });

            setStats({
                total: list.length,
                lost,
                found,
                returned
            });

        } catch (error) {

            console.log(error);

        }

    }

    useEffect(() => {

        loadItems();

    }, []);

    async function markFound(id) {

        try {

            const contract = await getContract();

            const tx = await contract.markItemFound(id);

            await tx.wait();

            loadItems();

        } catch (error) {

            console.log(error);

        }

    }

    async function confirmReturned(id) {

        try {

            const contract = await getContract();

            const tx = await contract.confirmReturn(id);

            await tx.wait();

            loadItems();

        } catch (error) {

            console.log(error);

        }

    }

    function badge(status) {

        if (Number(status) === 0)
            return <span className="status lost">🔴 Lost</span>;

        if (Number(status) === 1)
            return <span className="status found">🟡 Found</span>;

        return <span className="status returned">🟢 Returned</span>;

    }

    const filtered = items.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    return (

        <div>

            <h2>📊 Dashboard</h2>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
                    gap: "15px",
                    marginBottom: "25px"
                }}
            >

                <div className="item-card">
                    <h3>📦 Total</h3>
                    <h1>{stats.total}</h1>
                </div>

                <div className="item-card">
                    <h3>🔴 Lost</h3>
                    <h1>{stats.lost}</h1>
                </div>

                <div className="item-card">
                    <h3>🟡 Found</h3>
                    <h1>{stats.found}</h1>
                </div>

                <div className="item-card">
                    <h3>🟢 Returned</h3>
                    <h1>{stats.returned}</h1>
                </div>

            </div>

            <input
                type="text"
                placeholder="🔍 Search by Item Name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "25px",
                    marginBottom: "20px"
                }}
            >

                <h2>📋 Reported Items</h2>

                <button onClick={loadItems}>
                    🔄 Refresh
                </button>

            </div>

            {

                filtered.length === 0 ?

                    <div
                        className="item-card"
                        style={{ textAlign: "center" }}
                    >

                        <h2>📦 No Items Found</h2>

                        <p>
                            Try another search or report a new lost item.
                        </p>

                    </div>

                    :

                    filtered.map((item, index) => (

                        <div
                            key={item.id.toString()}
                            className="item-card"
                        >

                            <h2>

                                #{index + 1} 📦 {item.name}

                            </h2>

                            <br />

                            <p>

                                <strong>Description:</strong> {item.description}

                            </p>

                            <br />

                            <p>

                                <strong>Owner:</strong>

                            </p>

                            <small>{item.owner}</small>

                            <br /><br />

                            {badge(item.status)}

                            <br /><br />

                            {

                                Number(item.status) === 0 &&

                                <button onClick={() => markFound(item.id)}>

                                    🔍 Mark Found

                                </button>

                            }

                            {

                                Number(item.status) === 1 &&

                                <button onClick={() => confirmReturned(item.id)}>

                                    ✅ Confirm Return

                                </button>

                            }

                        </div>

                    ))

            }

        </div>

    );

}

export default ViewItems;