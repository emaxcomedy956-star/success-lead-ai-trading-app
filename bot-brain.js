// SUCCESS LEAD AI - Robot Brain v1
export const BOT_CONFIG = {
  markets: ["XAU/USD", "EUR/USD", "USD/JPY", "GBP/USD"],
  maxTradesAtOnce: 1,
  minConfidence: 75,
  lotSize: 0.01,
  dailyTarget: 15,
  dailyLossLimit: 5,
  accountBalance: 30
};

export function pickBestMarket(signals) {
  const good = signals
    .filter(s => BOT_CONFIG.markets.includes(s.market))
    .filter(s => s.confidence >= BOT_CONFIG.minConfidence)
    .sort((a, b) => b.confidence - a.confidence);
  return good[0] || null;
}

export function canBotTrade(todayProfit, openTrades) {
  if (openTrades >= 1) return {ok:false, reason:"1 trade already open"};
  if (todayProfit >= 15) return {ok:false, reason:"Daily target hit"};
  if (todayProfit <= -5) return {ok:false, reason:"Daily loss limit hit"};
  return {ok:true, reason:"Bot can trade"};
}
