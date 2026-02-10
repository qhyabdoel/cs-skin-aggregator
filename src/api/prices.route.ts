import { Router } from "express";
import { marketplaces } from "../marketplaces";
import { aggregatePrices } from "../services/aggregator";
import { findCheapest, findBestDeal } from "../services/pricing";
import { getCache, setCache } from "../services/cache";

export const pricesRouter = Router();

pricesRouter.get("/", async (req, res) => {
    const skin = req.query.skin as string;

    if (!skin) {
        return res.status(400).json({ error: "skin query param required" });
    }

    const cached = getCache(skin);
    if (cached) return res.json(cached);

    const listings = await aggregatePrices(skin, marketplaces);

    const response = {
        skin,
        listings,
        cheapest: findCheapest(listings),
        bestDeal: findBestDeal(listings)
    };

    setCache(skin, response);
    res.json(response);
});