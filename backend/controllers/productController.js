const Product = require("../models/Product");

exports.getProducts = async (req, res, next) => {
  try {
    let { search, category, size, minPrice, maxPrice, page = 1, limit = 10 } = req.query;
    page = parseInt(page);
    limit = parseInt(limit);

    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }
    if (category && category !== "All") query.category = category;
    if (size) query.sizes = size;

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ products, total, page, pages: Math.ceil(total / limit) });
  } catch (err) { next(err); }
};

exports.getProduct = async (req, res, next) => {
  try {
    res.json(await Product.findById(req.params.id));
  } catch (err) { next(err); }
};
