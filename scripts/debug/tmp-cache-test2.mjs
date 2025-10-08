import { loadCacheToMemory, resolveBestTable } from "./src/cache/cacheService.js";
await loadCacheToMemory();
console.log(resolveBestTable('opera.guest').slice(0,1));
console.log(resolveBestTable('show me all tables').length);
