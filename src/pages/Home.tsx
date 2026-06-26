import { useEffect, useState } from "react";
import { fetchCryptos } from "../api/coinGecko";
import CryptoCard from "../components/CryptoCard";

interface CryptoItem {
  name: string;
  symbol: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap: number;
  market_cap_rank: number;
}

const Home = () => {
  const [cryptoList, setCryptoList] = useState<CryptoItem[]>([]);
  const [filteredList, setFilteredList] = useState<CryptoItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("market_cap_rank");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchCryptoData();
  }, []);

  useEffect(() => {
    filterAndSort();
  }, [sortBy, cryptoList, searchQuery]);

  const fetchCryptoData = async () => {
    try {
      const data = await fetchCryptos();
      setCryptoList(data);
    } catch (err) {
      console.error("Error fetching crypto: ", err);
    } finally {
      setIsLoading(false);
    }
  };

  const filterAndSort = () => {
    let filtered = cryptoList.filter(
      (crypto) =>
        crypto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        crypto.symbol.toLowerCase().includes(searchQuery.toLowerCase()),
    );
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "price":
          return a.current_price - b.current_price;
        case "price_desc":
          return b.current_price - a.current_price;
        case "change":
          return a.price_change_percentage_24h - b.price_change_percentage_24h;
        case "market_cap":
          return a.market_cap - b.market_cap;
        default:
          return a.market_cap_rank - b.market_cap_rank;
      }
    });
    setFilteredList(filtered);
  };

  return (
    <div className="lg:max-w-5xl lg:mx-auto p-8">
      <header className="flex flex-row justify-between mb-14">
        <div>
          <h1 className="text-4xl text-sky-800 ">Crypto App</h1>
          <p className="text-gray-400 text-xs mt-2">
            Real-time Cryptocurrency Data App
          </p>
        </div>
        <div className="flex flex-col-reverse">
          <input
            className="border border-[#757575] max-w-50 rounded-full pl-2 bg-gray-900 text-sm"
            type="text"
            placeholder="Search crypto"
            onChange={(e) => setSearchQuery(e.target.value)}
            value={searchQuery}
          />
        </div>
      </header>
      <div className="flex justify-between items-center mb-6">
        <div>
          <label>Sort by:</label>
          <select
            className="ml-3 border border-[#757575] max-w-85 rounded-full px-2 bg-gray-900 text-sm"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option className="bg-[#101010]" value="market_cap_rank">
              Rank
            </option>
            <option className="bg-[#101010]" value="name">
              Name
            </option>
            <option className="bg-[#101010]" value="price">
              Price (Low to High)
            </option>
            <option className="bg-[#101010]" value="price_desc">
              Price (High to Low)
            </option>
            <option className="bg-[#101010]" value="change">
              24h Change
            </option>
            <option className="bg-[#101010]" value="market_cap">
              Market Cap
            </option>
          </select>
        </div>
        <div className="hidden md:flex items-center gap-2 border border-[#757575] rounded-md p-1 bg-gray-900 text-sm h-6">
          <button
            onClick={() => setViewMode("grid")}
            className={`px-4 py-auto rounded-md text-sm font-medium transition-all ${
              viewMode === "grid"
                ? "bg-gray-500 text-black"
                : "text-gray-500 hover:text-white"
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`px-4 py-auto rounded-md text-sm font-medium transition-all ${
              viewMode === "list"
                ? "bg-white text-black shadow-sm"
                : "text-gray-500 hover:text-white"
            }`}
          >
            List
          </button>
        </div>
      </div>

      {isLoading ? (
        <p>Loading crypto data...</p>
      ) : (
        <div className="md:grid md:grid-cols-2 lg:grid-cols-3 lg:max-w-250 lg:mx-auto">
          {filteredList.map((crypto, key) => (
            <CryptoCard crypto={crypto} key={key} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
