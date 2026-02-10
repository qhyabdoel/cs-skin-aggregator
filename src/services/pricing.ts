import { SkinListing } from "../types";

export function findCheapest(listings: SkinListing[]) {
    return listings.reduce((min, curr) =>
        curr.price < min.price ? curr : min
    );
}

export function findBestDeal(listings: SkinListing[]) {
    return [...listings].sort((a, b) => a.price - b.price)[0];
}