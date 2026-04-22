class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        /* buy on a day where a future price - current price is greatest
        */
        let maxProfit = 0;
        let buy = 0;
        let sell = 1;
        while (sell < prices.length) {
            if (prices[buy] < prices[sell]) {
                console.log('lower buy', prices[buy], prices[sell])
                let profit = prices[sell] - prices[buy];
                if (profit > maxProfit) {
                    maxProfit = profit;
                }
            } else {
                buy = sell;
            }
            sell++;
        }
        return maxProfit;
    }
}
