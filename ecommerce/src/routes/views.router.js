import { Router } from 'express';
import ProductManagerMongo from '../dao/mongo/ProductManagerMongo.js';
import CartManagerMongo from '../dao/mongo/CartManagerMongo.js';

const router = Router();
const productManager = new ProductManagerMongo();
const cartManager = new CartManagerMongo();

// GET / - Home redirect to products
router.get('/', (req, res) => {
  res.redirect('/products');
});

// GET /products - Product listing with pagination
router.get('/products', async (req, res) => {
  try {
    const { limit = 10, page = 1, query, sort } = req.query;
    const result = await productManager.getProducts({ limit, page, query, sort });

    res.render('products', {
      ...result,
      query,
      sort,
      limit
    });
  } catch (error) {
    res.status(500).render('error', { message: error.message });
  }
});

// GET /products/:pid - Product detail
router.get('/products/:pid', async (req, res) => {
  try {
    const { pid } = req.params;
    const product = await productManager.getProductById(pid);
    res.render('productDetail', { product });
  } catch (error) {
    res.status(404).render('error', { message: error.message });
  }
});

// GET /carts/:cid - Cart view
router.get('/carts/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    const cart = await cartManager.getCartById(cid);

    // Calculate total
    const total = cart.products.reduce((acc, item) => {
      return acc + (item.product.price * item.quantity);
    }, 0);

    res.render('cart', { cart, total: total.toFixed(2) });
  } catch (error) {
    res.status(404).render('error', { message: error.message });
  }
});

// GET /realtimeproducts - Real-time products view
router.get('/realtimeproducts', async (req, res) => {
  try {
    const result = await productManager.getProducts({});
    res.render('realTimeProducts', { products: result.payload });
  } catch (error) {
    res.status(500).render('error', { message: error.message });
  }
});

export default router;
