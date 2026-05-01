import express from "express";
import { addProvider, getProviders } from "../controllers/providerController.js";

const router = express.Router();

router.post("/add", addProvider);
router.get("/", getProviders);

export default router;