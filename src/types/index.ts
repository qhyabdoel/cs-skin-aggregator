export interface SkinListing {
    marketplace: string;
    itemName: string;
    price: number;
    currency: string;
    url: string;
    lastUpdated: string;
}

export interface Marketplace {
    name: string;
    fetchPrices(skinName: string): Promise<SkinListing[]>;
}