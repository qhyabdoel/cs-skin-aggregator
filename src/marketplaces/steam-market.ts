import axios from 'axios';
import { Marketplace, SkinListing } from '../types';

export class SteamMarket implements Marketplace {
    name = 'steam';

    async fetchPrices(skinName: string): Promise<SkinListing[]> {
        try {
            const response = await axios.get(
                'https://steamcommunity.com/market/priceoverview/',
                {
                    params: {
                        appid: 730,
                        currency: 1, // USD
                        market_hash_name: skinName
                    },
                    timeout: 5000
                }
            );

            if (!response.data?.success || !response.data.lowest_price) {
                return [];
            }

            const price = this.parsePrice(response.data.lowest_price);

            return [
                {
                    marketplace: this.name,
                    itemName: skinName,
                    price,
                    currency: 'USD',
                    url: `https://steamcommunity.com/market/listings/730/${encodeURIComponent(
                        skinName
                    )}`,
                    lastUpdated: new Date().toISOString()
                }
            ];
        } catch (error) {
            // Fail gracefully — VERY important for interview
            console.error('[SteamMarket] Failed to fetch price', error);
            return [];
        }
    }

    private parsePrice(priceString: string): number {
        // "$12.45" -> 12.45
        return parseFloat(priceString.replace(/[^0-9.]/g, ''));
    }
}