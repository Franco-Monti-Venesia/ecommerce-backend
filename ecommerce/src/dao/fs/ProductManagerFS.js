import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const FILE_PATH = path.join(__dirname, 'products.json');

class ProductManagerFS {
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

  async getProducts() {
    return await this._readFile();
  }

  async getProductById(id) {
    const products = await this._readFile();
    const product = products.find((p) => p.id === id);
    if (!product) throw new Error(`Producto con ID ${id} no encontrado`);
    return product;
  }

  async addProduct(productData) {
    const products = await this._readFile();
    const { title, description, code, price, status = true, stock, category, thumbnails = [] } = productData;

    if (!title || !description || !code || price === undefined || stock === undefined || !category) {
      throw new Error('Faltan campos obligatorios');
    }

    const existing = products.find((p) => p.code === code);
    if (existing) throw new Error(`Ya existe un producto con el código ${code}`);

    const newProduct = {
      id: Date.now().toString(),
      title, description, code, price, status, stock, category, thumbnails
    };

    products.push(newProduct);
    await this._writeFile(products);
    return newProduct;
  }

  async updateProduct(id, updateData) {
    const products = await this._readFile();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error(`Producto con ID ${id} no encontrado`);

    delete updateData.id;
    products[index] = { ...products[index], ...updateData };
    await this._writeFile(products);
    return products[index];
  }

  async deleteProduct(id) {
    const products = await this._readFile();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) throw new Error(`Producto con ID ${id} no encontrado`);

    const [deleted] = products.splice(index, 1);
    await this._writeFile(products);
    return deleted;
  }
}

export default ProductManagerFS;
