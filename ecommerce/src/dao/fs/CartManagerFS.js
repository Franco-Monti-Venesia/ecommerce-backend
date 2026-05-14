import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FILE_PATH = path.join(__dirname, 'carts.json');

class CartManagerFS {
  constructor() {
    this.path = FILE_PATH;
    this._init();
  }

  async _init() {
    try {
      await fs.access(this.path);
    } catch {
      await fs.writeFile(this.path, JSON.stringify([], null, 2));
    }
  }

  async _readFile() {
    const data = await fs.readFile(this.path, 'utf-8');
    return JSON.parse(data);
  }

  async _writeFile(data) {
    await fs.writeFile(this.path, JSON.stringify(data, null, 2));
  }

  async createCart() {
    const carts = await this._readFile();
    const newCart = { id: Date.now().toString(), products: [] };
    carts.push(newCart);
    await this._writeFile(carts);
    return newCart;
  }

  async getCartById(id) {
    const carts = await this._readFile();
    const cart = carts.find((c) => c.id === id);
    if (!cart) throw new Error(`Carrito con ID ${id} no encontrado`);
    return cart;
  }

  async addProductToCart(cartId, productId) {
    const carts = await this._readFile();
    const cart = carts.find((c) => c.id === cartId);
    if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);

    const existing = cart.products.find((p) => p.product === productId);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    await this._writeFile(carts);
    return cart;
  }

  async removeProductFromCart(cartId, productId) {
    const carts = await this._readFile();
    const cart = carts.find((c) => c.id === cartId);
    if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);

    cart.products = cart.products.filter((p) => p.product !== productId);
    await this._writeFile(carts);
    return cart;
  }

  async updateCart(cartId, products) {
    const carts = await this._readFile();
    const cart = carts.find((c) => c.id === cartId);
    if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);

    cart.products = products;
    await this._writeFile(carts);
    return cart;
  }

  async updateProductQuantity(cartId, productId, quantity) {
    const carts = await this._readFile();
    const cart = carts.find((c) => c.id === cartId);
    if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);

    const product = cart.products.find((p) => p.product === productId);
    if (!product) throw new Error(`Producto no encontrado en el carrito`);

    product.quantity = quantity;
    await this._writeFile(carts);
    return cart;
  }

  async clearCart(cartId) {
    const carts = await this._readFile();
    const cart = carts.find((c) => c.id === cartId);
    if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);

    cart.products = [];
    await this._writeFile(carts);
    return cart;
  }
}

export default CartManagerFS;
