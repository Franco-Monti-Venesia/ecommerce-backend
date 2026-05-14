import Cart from '../../models/Cart.js';

class CartManagerMongo {
  async createCart() {
    try {
      const cart = await Cart.create({ products: [] });
      return cart.toObject();
    } catch (error) {
      throw new Error(`Error al crear carrito: ${error.message}`);
    }
  }

  async getCartById(id) {
    try {
      const cart = await Cart.findById(id).populate('products.product').lean();
      if (!cart) throw new Error(`Carrito con ID ${id} no encontrado`);
      return cart;
    } catch (error) {
      throw new Error(`Error al obtener carrito: ${error.message}`);
    }
  }

  async addProductToCart(cartId, productId) {
    try {
      const cart = await Cart.findById(cartId);
      if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);

      const existingProduct = cart.products.find(
        (p) => p.product.toString() === productId
      );

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        cart.products.push({ product: productId, quantity: 1 });
      }

      await cart.save();
      return await Cart.findById(cartId).populate('products.product').lean();
    } catch (error) {
      throw new Error(`Error al agregar producto al carrito: ${error.message}`);
    }
  }

  async removeProductFromCart(cartId, productId) {
    try {
      const cart = await Cart.findById(cartId);
      if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);

      cart.products = cart.products.filter(
        (p) => p.product.toString() !== productId
      );

      await cart.save();
      return await Cart.findById(cartId).populate('products.product').lean();
    } catch (error) {
      throw new Error(`Error al eliminar producto del carrito: ${error.message}`);
    }
  }

  async updateCart(cartId, products) {
    try {
      const cart = await Cart.findByIdAndUpdate(
        cartId,
        { products },
        { new: true, runValidators: true }
      ).populate('products.product').lean();

      if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);
      return cart;
    } catch (error) {
      throw new Error(`Error al actualizar carrito: ${error.message}`);
    }
  }

  async updateProductQuantity(cartId, productId, quantity) {
    try {
      const cart = await Cart.findById(cartId);
      if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);

      const productInCart = cart.products.find(
        (p) => p.product.toString() === productId
      );

      if (!productInCart) throw new Error(`Producto ${productId} no encontrado en el carrito`);

      productInCart.quantity = quantity;
      await cart.save();
      return await Cart.findById(cartId).populate('products.product').lean();
    } catch (error) {
      throw new Error(`Error al actualizar cantidad: ${error.message}`);
    }
  }

  async clearCart(cartId) {
    try {
      const cart = await Cart.findByIdAndUpdate(
        cartId,
        { products: [] },
        { new: true }
      ).lean();

      if (!cart) throw new Error(`Carrito con ID ${cartId} no encontrado`);
      return cart;
    } catch (error) {
      throw new Error(`Error al vaciar carrito: ${error.message}`);
    }
  }
}

export default CartManagerMongo;
