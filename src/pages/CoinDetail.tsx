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
        price: pricePoint[1].toFixed(2),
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
          <div>
            <h1>Crypto App</h1>
            <p>Real-time Crptocurrency Data App</p>
          </div>
          <div>
            <button onClick={() => navigate("/")}>Go back</button>
          </div>
        </div>
      </header>

      {/* coin detail */}
      <div>
        <div>
          <div>
            <img src={coin.image.small} alt={coin.name} />
            <div>
              <h1>{coin.name}</h1>
              <p>{coin.symbol.toUpperCase()}</p>
            </div>
          </div>
          <span className="border border-white">
            Rank #{coin.market_data.market_cap_rank}
          </span>
        </div>

        <div className="text-right whitespace-nowrap">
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

          <div>
            <div>
              <span>24 High</span>
              <span>{formatPrice(coin.market_data.high_24h.usd)}</span>
            </div>
            <div>
              <span>24 Low</span>
              <span>{formatPrice(coin.market_data.low_24h.usd)}</span>
            </div>
          </div>
        </div>

        <div>
          <h3>Price Chart (7 Days)</h3>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255, 255, 255, 0.1))"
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
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(20, 20, 40, 0.95)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "8px",
                  color: "#e0e0e0",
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

        <div>
          <div>
            <span>Market Cap</span>
            <span>${formatMarketCap(coin.market_data.market_cap.usd)}</span>
          </div>
          <div>
            <span>Volume (24h)</span>
            <span>${formatMarketCap(coin.market_data.total_volume.usd)}</span>
          </div>
          <div>
            <span>Circulating Supply</span>
            <span>
              {coin.market_data.circulating_supply?.toLocaleString() || "N/A"}
            </span>
          </div>
          <div>
            <span>Total Supply</span>
            <span>
              {coin.market_data.total_supply?.toLocaleString() || "N/A"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinDetail;
