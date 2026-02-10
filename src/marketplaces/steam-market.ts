import { Marketplace, SkinListing } from '../types';

export class SteamMarket implements Marketplace {
    name = "steam";

    async fetchPrices(skinName: string): Promise<SkinListing[]> {
        return [
            {
                marketplace: this.name,
                itemName: skinName,
                price: 12.5,
                currency: "USD",
                url: "https://steamcommunity.com/market",
                lastUpdated: new Date().toISOString()
            }
        ];
    }
}