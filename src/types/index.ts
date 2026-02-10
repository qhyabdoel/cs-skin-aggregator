export interface Item {
    marketplace: string;
    item_name: string;
    price: number;
    currency: string;
    url: string;
    last_updated: Date;
}

export interface AggregatedResult {
    skin_name: string;
    total_items: number;
    items: Item[];
    cheapest: Item | null;
    best_deal: Item | null;
    errors: string[];
}