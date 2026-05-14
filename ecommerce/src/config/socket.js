import ProductManager from '../dao/mongo/ProductManagerMongo.js';

const productManager = new ProductManager();

export const initSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`🔌 Cliente conectado: ${socket.id}`);

    // Send current products on connection
    socket.on('getProducts', async () => {
      const result = await productManager.getProducts({});
      socket.emit('updateProducts', result.payload);
    });

    // New product created
    socket.on('newProduct', async (productData) => {
      try {
        await productManager.addProduct(productData);
        const result = await productManager.getProducts({});
        io.emit('updateProducts', result.payload);
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    // Product deleted
    socket.on('deleteProduct', async (pid) => {
      try {
        await productManager.deleteProduct(pid);
        const result = await productManager.getProducts({});
        io.emit('updateProducts', result.payload);
      } catch (error) {
        socket.emit('error', { message: error.message });
      }
    });

    socket.on('disconnect', () => {
      console.log(`🔌 Cliente desconectado: ${socket.id}`);
    });
  });
};
