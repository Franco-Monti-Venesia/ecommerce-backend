# ShopNow – E-commerce Backend

API REST de E-commerce construida con Node.js, Express, MongoDB y WebSockets.

## Tecnologías
- Node.js + Express
- MongoDB + Mongoose + mongoose-paginate-v2
- Socket.io (WebSockets)
- Express Handlebars (vistas)
- FileSystem (persistencia alternativa)

## Instalación

```bash
npm install
npm install mongoose-paginate-v2
```

## Configuración

Crear archivo `.env` en la raíz:
```
PORT=8080
MONGO_URI=mongodb://localhost:27017/ecommerce
```

## Ejecución

```bash
npm start          # producción
npm run dev        # desarrollo con nodemon
```

## Endpoints API

### Productos – /api/products

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /api/products | Listar productos (con filtros, paginación y ordenamiento) |
| GET | /api/products/:pid | Obtener producto por ID |
| POST | /api/products | Crear producto |
| PUT | /api/products/:pid | Actualizar producto |
| DELETE | /api/products/:pid | Eliminar producto |

**Query params para GET /api/products:**
- `limit` (default: 10)
- `page` (default: 1)
- `query` (filtro por categoría o disponibilidad)
- `sort` (asc | desc – por precio)

### Carritos – /api/carts

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/carts | Crear carrito |
| GET | /api/carts/:cid | Ver carrito (con populate) |
| POST | /api/carts/:cid/products/:pid | Agregar producto |
| DELETE | /api/carts/:cid/products/:pid | Eliminar producto |
| PUT | /api/carts/:cid | Actualizar todos los productos |
| PUT | /api/carts/:cid/products/:pid | Actualizar cantidad |
| DELETE | /api/carts/:cid | Vaciar carrito |

## Vistas

| Ruta | Vista |
|------|-------|
| /products | Catálogo con paginación y filtros |
| /products/:pid | Detalle de producto + agregar al carrito |
| /carts/:cid | Vista del carrito |
| /realtimeproducts | Gestión en tiempo real vía WebSockets |

## Estructura del Proyecto

```
src/
├── app.js                    # Entrada principal
├── config/
│   ├── db.js                 # Conexión MongoDB
│   └── socket.js             # Configuración WebSockets
├── dao/
│   ├── fs/
│   │   ├── ProductManagerFS.js
│   │   └── CartManagerFS.js
│   └── mongo/
│       ├── ProductManagerMongo.js
│       └── CartManagerMongo.js
├── models/
│   ├── Product.js
│   └── Cart.js
├── controllers/
│   ├── products.controller.js
│   └── carts.controller.js
├── routes/
│   ├── products.router.js
│   ├── carts.router.js
│   └── views.router.js
├── views/
│   ├── layouts/main.handlebars
│   ├── products.handlebars
│   ├── productDetail.handlebars
│   ├── cart.handlebars
│   ├── realTimeProducts.handlebars
│   └── error.handlebars
└── public/
    ├── css/style.css
    └── js/main.js
```

## Ejemplo de Producto (POST /api/products)

```json
{
  "title": "Laptop Gaming Pro",
  "description": "Laptop de alta performance para gaming",
  "code": "LAP-001",
  "price": 1299.99,
  "status": true,
  "stock": 15,
  "category": "Tecnología",
  "thumbnails": []
}
```

## Respuesta paginada (GET /api/products)

```json
{
  "status": "success",
  "payload": [],
  "totalPages": 5,
  "prevPage": null,
  "nextPage": 2,
  "page": 1,
  "hasPrevPage": false,
  "hasNextPage": true,
  "prevLink": null,
  "nextLink": "/api/products?limit=10&page=2"
}
```
