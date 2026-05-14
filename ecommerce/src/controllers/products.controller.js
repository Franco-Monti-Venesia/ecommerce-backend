import ProductManagerMongo from '../dao/mongo/ProductManagerMongo.js';

const productManager = new ProductManagerMongo();

// GET /api/products
export const getProducts = async (req, res) => {
  try {
    const { limit = 10, page = 1, query, sort } = req.query;
    const result = await productManager.getProducts({ limit, page, query, sort });
    res.json(result);
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

// GET /api/products/:pid
export const getProductById = async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await productManager.getProductById(pid);
    res.json({ status: 'success', payload: product });
  } catch (error) {
    res.status(404).json({ status: 'error', message: error.message });
  }
};

// POST /api/products
export const createProduct = async (req, res) => {
  try {
    const product = await productManager.addProduct(req.body);

    // Emit real-time update
    const result = await productManager.getProducts({});
    req.io.emit('updateProducts', result.payload);

    res.status(201).json({ status: 'success', payload: product });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
};

// PUT /api/products/:pid
export const updateProduct = async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await productManager.updateProduct(pid, req.body);

    // Emit real-time update
    const result = await productManager.getProducts({});
    req.io.emit('updateProducts', result.payload);

    res.json({ status: 'success', payload: product });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
};

// DELETE /api/products/:pid
export const deleteProduct = async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await productManager.deleteProduct(pid);

    // Emit real-time update
    const result = await productManager.getProducts({});
    req.io.emit('updateProducts', result.payload);

    res.json({ status: 'success', payload: product });
  } catch (error) {
    res.status(404).json({ status: 'error', message: error.message });
  }
};
