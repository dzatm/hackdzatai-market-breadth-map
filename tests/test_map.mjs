import {buildMap,breadthByTimeframe,tileSize} from "../netlify/functions/map.mjs";
import assert from "node:assert";
const L={data:[{symbol:"AAA",name:"A",cmc_rank:1,quote:{USD:{price:1,percent_change_1h:1,percent_change_24h:6,percent_change_7d:2,percent_change_30d:-1,market_cap:4e11}}},{symbol:"BBB",name:"B",cmc_rank:2,quote:{USD:{price:2,percent_change_1h:-1,percent_change_24h:-6,percent_change_7d:-2,percent_change_30d:-3,market_cap:1e11}}}]};
const G={data:{btc_dominance:55,eth_dominance:12,quote:{USD:{total_market_cap:2e12}}}};
assert.equal(tileSize(4e11,4e11),10);
assert.equal(breadthByTimeframe(L.data)["24h"].pct,50);
const m=buildMap(L,G,"demo-fixture");assert.equal(m.tiles[0].heat,"strong-up");assert.equal(m.tiles[1].heat,"strong-down");
console.log("4/4 tests pass");
