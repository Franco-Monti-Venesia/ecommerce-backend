import Product from '../../models/Product.js';

class ProductManagerMongo {
  async getProducts({ limit = 10, page = 1, query, sort }) {
    try {
      const filter = {};

      if (query) {
        // Filter by category or availability
        if (query === 'true' || query === 'false') {
          filter.status = query === 'true';
        } else {
          filter.category = { $regex: query, $options: 'i' };
        }
      }

      const options = {
        limit: parseInt(limit),
        page: parseInt(page),
        lean: true
      };

      if (sort) {
        options.sort = { price: sort === 'asc' ? 1 : -1 };
      }

      const result = await Product.paginate(filter, options);

      return {
        status: 'success',
        payload: result.docs,
        totalPages: result.totalPages,
        prevPage: result.prevPage,
        nextPage: result.nextPage,
        page: result.page,
        hasPrevPage: result.hasPrevPage,
        hasNextPage: result.hasNextPage,
        prevLink: result.hasPrevPage
          ? `/api/products?limit=${limit}&page=${result.prevPage}${query ? `&query=${query}` : ''}${sort ? `&sort=${sort}` : ''}`
          : null,
        nextLink: result.hasNextPage
          ? `/api/products?limit=${limit}&page=${result.nextPage}${query ? `&query=${query}` : ''}${sort ? `&sort=${sort}` : ''}`
          : null
      };
    } catch (error) {
      throw new Error(`Error al obtener productos: ${error.message}`);
    }
  }

  async getProductById(id) {
    try {
      const product = await Product.findById(id).lean();
      if (!product) throw new Error(`Producto con ID ${id} no encontrado`);
      return product;
    } catch (error) {
      throw new Error(`Error al obtener producto: ${error.message}`);
    }
  }

  async addProduct(productData) {
    try {
      const { title, description, code, price, status = true, stock, category, thumbnails = [] } = productData;

      if (!title || !description || !code || price === undefined || stock === undefined || !category) {
        throw new Error('Faltan campos obligatorios: title, description, code, price, stock, category');
      }

      const existing = await Product.findOne({ code });
      if (existing) throw new Error(`Ya existe un producto con el código ${code}`);

      const product = await Product.create({ title, description, code, price, status, stock, category, thumbnails });
      return product.toObject();
    } catch (error) {
      throw new Error(`Error al crear producto: ${error.message}`);
    }
  }

  async updateProduct(id, updateData) {
    try {
      // Prevent ID modification
      delete updateData._id;
      delete updateData.id;

      const product = await Product.findByIdAndUpdate(id, updateData, { new: true, runValidators: true }).lean();
      if (!product) throw new Error(`Producto con ID ${id} no encontrado`);
      return product;
    } catch (error) {
      throw new Error(`Error al actualizar producto: ${error.message}`);
    }
  }

  async deleteProduct(id) {
    try {
      const product = await Product.findByIdAndDelete(id).lean();
      if (!product) throw new Error(`Producto con ID ${id} no encontrado`);
      return product;
    } catch (error) {
      throw new Error(`Error al eliminar producto: ${error.message}`);
    }
  }
}

export default ProductManagerMongo;
