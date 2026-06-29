import { useNavigate, useParams } from "react-router";
import { fetchCoinData, fetchChartData } from "../api/coinGecko";
import { useEffect, useState } from "react";
import { formatMarketCap, formatPrice } from "../utils/formatter";
import {
  Line,
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export interface CoinData {
  name: string;
  symbol: string;
  image: {
    small: string;
    large: string;
  };
  market_data: {
    market_cap: {
      usd: number;
    };
    market_cap_rank: number;
    current_price: {
      usd: number;
    };
    price_change_percentage_24h: number;
    high_24h: {
      usd: number;
    };
    low_24h: {
      usd: number;
    };
    total_volume: {
      usd: number;
    };
    circulating_supply: number;
    total_supply: number;
  };
}

interface ChartDataPoint {
  time: string;
  price: string;
}

const CoinDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [coin, setCoin] = useState<CoinData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {
    if (!id) return;

    loadCoinData(id);
    loadChartData(id);
  }, [id]);

  const loadCoinData = async (coinId: string) => {
    try {
      const data = await fetchCoinData(coinId);
      setCoin(data);
    } catch (err) {
      console.error("Error fetching crypto: ", err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadChartData = async (coinId: string) => {
    try {
      const data = await fetchChartData(coinId);
      const formattedData = data.prices.map((pricePoint: [number, number]) => ({
        time: new Date(pricePoint[0]).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        price: pricePoint[1],
      }));
      setChartData(formattedData);
    } catch (err) {
      console.error("Error fetching crypto: ", err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div>
        <div>
          <div></div>
          <p>Loading coin data</p>
        </div>
      </div>
    );
  }

  if (!coin) {
    return (
      <div>
        <div>
          <p>Coin not found</p>
          <button onClick={() => navigate("/")}>Go back</button>
        </div>
      </div>
    );
  }

  // Fix: Derived variables calculated from the fetched coin data
  const priceChange = coin.market_data.price_change_percentage_24h || 0;
  const isPositive = priceChange >= 0;

  return (
    <div>
      <header>
        <div>
          <div className="lg:max-w-5xl lg:mx-auto p-8">
            <h1 className="text-4xl text-sky-800 ">Crypto App</h1>
            <p className="text-gray-400 text-xs mt-2">
              Real-time Crptocurrency Data App
            </p>
          </div>
          <div className="lg:max-w-5xl lg:mx-auto p-8 ">
            <button
              className="border border-[#757575] max-w-85 rounded-full px-2 bg-gray-900 text-sm hover:cursor-pointer"
              onClick={() => navigate("/")}
            >
              Back To List
            </button>
            <div className="border border-gray-800/70 mt-4"></div>
          </div>
        </div>
      </header>

      {/* coin detail */}
      <div>
        {/* coin name */}
        {/* container */}
        <div className="lg:max-w-5xl lg:mx-auto p-8 flex flex-col justify-between bg-white/5 border border-white/10 rounded-xl mx-8 px-4 py-8 mb-15">
          {/* symbol, name, price change */}
          <div className="flex justify-between mb-4">
            <div className="flex">
              <img
                className="w-16 h-16 rounded-full mr-4 my-auto md:w-8 md:h-8 md:mr-2"
                src={coin.image.small}
                alt={coin.name}
              />
              <div>
                <h1 className="font-bold md:text-sm">{coin.name}</h1>
                <p className="text-gray-500 md: text-sm">
                  {coin.symbol.toUpperCase()}
                </p>
              </div>
            </div>
            <div>
              <h2 className="font-semibold md: text-sm">
                {formatPrice(coin.market_data.current_price.usd)}
              </h2>
              <span
                className={`inline-block px-2 py-1 text-xs font-semibold rounded-md mt-1 border ${isPositive ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"} md:text-[10px] w-16`}
              >
                {isPositive ? "+ " : "- "}
                {Math.abs(priceChange).toFixed(2)}%
              </span>
            </div>
          </div>
          {/* rank */}
          <span className=" max-w-20 text-black font-bold px-2 rounded-lg md:text-xs bg-sky-300 mb-4">
            Rank #{coin.market_data.market_cap_rank}
          </span>
          <div className="border border-white/10 mb-4"></div>
          {/* 24h data */}
          <div className="text-left whitespace-nowrap">
            <div className="grid grid-cols-3">
              <div className="flex flex-col  py-2">
                <span className="text-xs text-gray-500">24 High</span>
                <span>{formatPrice(coin.market_data.high_24h.usd)}</span>
              </div>
              <div className="flex flex-col  py-2">
                <span className="text-xs text-gray-500">24 Low</span>
                <span>{formatPrice(coin.market_data.low_24h.usd)}</span>
              </div>
              <div></div>
            </div>
          </div>
        </div>

        {/* chart */}
        <div className="lg:max-w-5xl lg:mx-auto   bg-white/5 border border-white/10 rounded-xl mx-8 px-4 py-8 mb-15">
          <h3 className="mb-8 font-bold">Price Chart (7 Days)</h3>
          <ResponsiveContainer width="100%" height={400} className="-ml-6">
            <LineChart data={chartData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255, 255, 255, 0.1)"
              />
              <XAxis
                dataKey="time"
                stroke="#9ca3af"
                style={{ fontSize: "12px" }}
              />
              <YAxis
                stroke="#9ca3af"
                style={{ fontSize: "12px" }}
                domain={["auto", "auto"]}
                tickFormatter={(value) => `$${value.toFixed(2)}`}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(20, 20, 40, 0.95)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "8px",
                  color: "#e0e0e0",
                }}
                formatter={(value: any) => {
                  const numericValue = Number(value);
                  return [
                    `$${isNaN(numericValue) ? "0.00" : numericValue.toFixed(2)}`,
                    "Price",
                  ];
                }}
              />

              <Line
                dataKey="price"
                type="monotone"
                stroke="#ADD8E6"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* chart data */}
        <div className="pb-4 lg:max-w-5xl lg:mx-auto">
          <div className="flex flex-col bg-white/5 border border-white/10 rounded-xl mx-8 px-4 py-8 mb-4">
            <span className="text-xs text-gray-500">Market Cap</span>
            <span>${formatMarketCap(coin.market_data.market_cap.usd)}</span>
          </div>
          <div className="flex flex-col bg-white/5 border border-white/10 rounded-xl mx-8 px-4 py-8 mb-4">
            <span className="text-xs text-gray-500">Volume (24h)</span>
            <span>${formatMarketCap(coin.market_data.total_volume.usd)}</span>
          </div>
          <div className="flex flex-col bg-white/5 border border-white/10 rounded-xl mx-8 px-4 py-8 mb-4">
            <span className="text-xs text-gray-500">Circulating Supply</span>
            <span>
              $
              {formatMarketCap(
                coin.market_data.circulating_supply?.toLocaleString() || "N/A",
              )}
            </span>
          </div>
          <div className="flex flex-col bg-white/5 border border-white/10 rounded-xl mx-8 px-4 py-8 mb-4">
            <span className="text-xs text-gray-500">Total Supply</span>
            <span>
              $
              {formatMarketCap(
                coin.market_data.total_supply?.toLocaleString() || "N/A",
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinDetail;
