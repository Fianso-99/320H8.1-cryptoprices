import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function Price() {
  
  const apiKey = "d57339ab-7794-430a-98b3-f28b1e810938";

  // 2. Grab the symbol (like BTC) from the URL using useParams
  const params = useParams();
  const symbol = params.symbol;

  // 3. Create the URL for the API call
  const url = `https://rest.coinapi.io/v1/exchangerate/${symbol}/USD?apikey=${apiKey}`;

  // 4. State to hold the coin data
  const [coin, setCoin] = useState(null);

  // 5. Function to fetch the data
  const getCoin = async () => {
    try {
      const response = await fetch(url);
      const data = await response.json();
      setCoin(data);
    } catch (e) {
      console.error(e);
    }
  };

  // 6. useEffect runs getCoin as soon as the component loads
  useEffect(() => {
    getCoin();
  }, []);

  // 7. Function to render if data is loaded
  const loaded = () => {
    return (
      <div>
        <h1>
          {coin.asset_id_base}/{coin.asset_id_quote}
        </h1>
        <h2>{coin.rate}</h2>
      </div>
    );
  };

  // 8. Function to render while waiting for data
  const loading = () => {
    return <h1>Loading...</h1>;
  };

  // 9. Logic: If coin data exists, show it; otherwise, show "Loading..."
  return coin && coin.rate ? loaded() : loading();
}