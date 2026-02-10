import { Marketplace, SkinListing } from "../types";

export async function aggregatePrices(
    skinName: string,
    marketplaces: Marketplace[]
): Promise<SkinListing[]> {
    const results = await Promise.allSettled(
        marketplaces.map(m => m.fetchPrices(skinName))
    );

    return results
        .filter(r => r.status === "fulfilled")
        .flatMap(r => (r as PromiseFulfilledResult<SkinListing[]>).value);
}