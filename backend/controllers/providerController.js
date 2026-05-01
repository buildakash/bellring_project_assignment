import Provider from "../models/Provider.js";

// Add provider
export const addProvider = async (req, res) => {
  try {
    const provider = new Provider(req.body);
    await provider.save();

    res.status(201).json({
      success: true,
      message: "Provider added successfully",
      data: provider
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// Get providers with filter + sort
export const getProviders = async (req, res) => {
  try {
    const { service, location, sortBy, available } = req.query;

    const filter = {};

    if (service) {
      filter.service = { $regex: service, $options: "i" };
    }

    if (location) {
      filter.location = { $regex: location, $options: "i" };
    }

    if (available === "true") {
      filter.available = true;
    }

    let query = Provider.find(filter);

    if (sortBy === "rating") {
      query = query.sort({ rating: -1 });
    }

    if (sortBy === "distance") {
      query = query.sort({ distance: 1 });
    }

    const providers = await query;

    res.status(200).json({
      success: true,
      count: providers.length,
      data: providers
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};