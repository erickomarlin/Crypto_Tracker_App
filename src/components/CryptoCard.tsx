import { Link } from "react-router";
import { formatPrice, formatMarketCap } from "../utils/formatter";

const CryptoCard = ({ crypto }: any) => {
  const isPositive = crypto.price_change_percentage_24h >= 0;

  return (
    <Link to={`/coin/${crypto.id}`}>
      <div>
        <div className=" flex flex-col m-4 p-4 border border-gray-700 rounded-3xl items-center transition-all hover:-translate-y-1 hover:border-[#757575] md:pl-2">
          <div className="flex flex-row justify-between w-full pb-2 mb-2  border-b border-gray-800">
            <div className="p-2 w-full">
              <div className="flex">
                <img
                  src={crypto.image}
                  alt={crypto.name}
                  className="w-16 h-16 mr-4 my-auto md:w-8 md:h-8 md:mr-2"
                />
                <div>
                  <h3 className="font-bold md:text-sm">{crypto.name}</h3>
                  <p className="text-gray-500 md: text-sm">
                    {crypto.symbol.toUpperCase()}
                  </p>
                  <span className="text-black font-bold px-2 rounded-lg md:text-xs bg-sky-300">
                    #{crypto.market_cap_rank}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right whitespace-nowrap  pt-2">
              <p className="font-semibold md: text-sm">
                {formatPrice(crypto.current_price)}
              </p>
              <p
                className={`inline-block px-2 py-1 text-xs font-semibold rounded-md mt-1 border ${isPositive ? "bg-green-50 text-green-700 border-green-200" : "bg-red-50 text-red-700 border-red-200"} md:text-[10px] w-16`}
              >
                {isPositive ? "+ " : "- "}
                {Math.abs(crypto.price_change_percentage_24h).toFixed(2)}%
              </p>
            </div>
          </div>

          <div className="flex flex-row justify-between w-full">
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">Market Cap</span>
              <span>{formatMarketCap(crypto.market_cap)}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-gray-500">Volume</span>
              <span>{formatMarketCap(crypto.total_volume)}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CryptoCard;
