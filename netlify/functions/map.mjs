const CMC_BASE="https://pro-api.coinmarketcap.com";
async function cmc(path,params,key){const qs=new URLSearchParams(params).toString();const r=await fetch(`${CMC_BASE}${path}?${qs}`,{headers:{"X-CMC_PRO_API_KEY":key,Accept:"application/json"}});if(!r.ok)throw new Error(`CMC ${path} -> HTTP ${r.status}`);return r.json();}
const FIXTURE_LISTINGS = {
  status: { timestamp: "2026-12-06T00:00:00.000Z", error_code: 0, credit_count: 1 },
  data: [
    { id: 1, name: "Bitcoin", symbol: "BTC", cmc_rank: 1, quote: { USD: { price: 44562.10, volume_24h: 48200000000, percent_change_1h: -0.42, percent_change_24h: -3.18, percent_change_7d: -9.64, percent_change_30d: -21.30, market_cap: 878000000000 } } },
    { id: 1027, name: "Ethereum", symbol: "ETH", cmc_rank: 2, quote: { USD: { price: 2314.55, volume_24h: 21400000000, percent_change_1h: 0.31, percent_change_24h: -2.05, percent_change_7d: -7.12, percent_change_30d: -18.44, market_cap: 278000000000 } } },
    { id: 5426, name: "Solana", symbol: "SOL", cmc_rank: 3, quote: { USD: { price: 142.80, volume_24h: 3900000000, percent_change_1h: 1.12, percent_change_24h: 4.86, percent_change_7d: -5.20, percent_change_30d: -14.02, market_cap: 69000000000 } } },
    { id: 1839, name: "BNB", symbol: "BNB", cmc_rank: 4, quote: { USD: { price: 612.40, volume_24h: 1800000000, percent_change_1h: -0.18, percent_change_24h: -1.44, percent_change_7d: -4.31, percent_change_30d: -9.85, market_cap: 88000000000 } } },
    { id: 52, name: "XRP", symbol: "XRP", cmc_rank: 5, quote: { USD: { price: 2.31, volume_24h: 2600000000, percent_change_1h: 0.64, percent_change_24h: 6.92, percent_change_7d: 3.48, percent_change_30d: -6.20, market_cap: 132000000000 } } },
    { id: 74, name: "Dogecoin", symbol: "DOGE", cmc_rank: 6, quote: { USD: { price: 0.184, volume_24h: 1100000000, percent_change_1h: -1.02, percent_change_24h: -5.63, percent_change_7d: -12.40, percent_change_30d: -24.10, market_cap: 27000000000 } } },
    { id: 2010, name: "Cardano", symbol: "ADA", cmc_rank: 7, quote: { USD: { price: 0.512, volume_24h: 420000000, percent_change_1h: 0.09, percent_change_24h: 1.27, percent_change_7d: -2.84, percent_change_30d: -11.55, market_cap: 18000000000 } } },
    { id: 1975, name: "Chainlink", symbol: "LINK", cmc_rank: 8, quote: { USD: { price: 13.92, volume_24h: 380000000, percent_change_1h: 0.87, percent_change_24h: 8.41, percent_change_7d: 5.16, percent_change_30d: -3.92, market_cap: 9200000000 } } },
  ],
};
const FIXTURE_GLOBAL = {
  status: { timestamp: "2026-12-06T00:00:00.000Z", error_code: 0, credit_count: 1 },
  data: { btc_dominance: 57.4, eth_dominance: 12.1, quote: { USD: { total_market_cap: 1530000000000, total_volume_24h: 92000000000, total_market_cap_yesterday_percentage_change: -2.61 } } },
};


export function tileSize(mcap,maxMcap){return Math.max(1,Math.round(Math.sqrt(mcap/maxMcap)*10));}
export function breadthByTimeframe(listings){
  const out={};
  for(const tf of ["percent_change_1h","percent_change_24h","percent_change_7d","percent_change_30d"]){
    const up=listings.filter(c=>c.quote.USD[tf]>0).length;
    out[tf.replace("percent_change_","")]={advancers:up,total:listings.length,pct:Math.round(up/listings.length*100)};
  }return out;
}
export function buildMap(listingsRes,globalRes,mode){
  const maxMcap=Math.max(...listingsRes.data.map(c=>c.quote.USD.market_cap));
  const tiles=listingsRes.data.map(c=>{const q=c.quote.USD;return{symbol:c.symbol,name:c.name,rank:c.cmc_rank,price:q.price,change_24h:q.percent_change_24h,change_7d:q.percent_change_7d,market_cap:q.market_cap,size:tileSize(q.market_cap,maxMcap),heat:q.percent_change_24h>=5?"strong-up":q.percent_change_24h>0?"up":q.percent_change_24h<=-5?"strong-down":"down"};});
  const g=globalRes.data;
  return{tool:"HackDzatai — Market Breadth Map",mode,source:"CoinMarketCap API",endpoints_used:["/v1/cryptocurrency/listings/latest","/v1/global-metrics/quotes/latest"],breadth:breadthByTimeframe(listingsRes.data),global:{total_market_cap:g.quote.USD.total_market_cap,btc_dominance:g.btc_dominance,eth_dominance:g.eth_dominance},tiles,disclaimer:"Visual summary for information only. Not financial advice. DYOR."};
}
export default async ()=>{
  const key=process.env.CMC_API_KEY;let listings,global,mode;
  if(key){[listings,global]=await Promise.all([cmc("/v1/cryptocurrency/listings/latest",{limit:50,convert:"USD"},key),cmc("/v1/global-metrics/quotes/latest",{convert:"USD"},key)]);mode="live";}
  else{listings=FIXTURE_LISTINGS;global=FIXTURE_GLOBAL;mode="demo-fixture";}
  return new Response(JSON.stringify(buildMap(listings,global,mode),null,2),{headers:{"content-type":"application/json"}});
};
