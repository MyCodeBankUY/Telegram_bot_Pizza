import {
  obtenerCarrito,
  agregarAlCarrito,
  limpiarCarrito
} from '../services/carritoService.js';
import {
  obtenerClientePorTelefono,
  crearCliente
} from '../services/clientesService.js';
import { obtenerProductoPorId } from '../services/productosService.js';

export default (bot) => {

  // Middleware para obtener o crear cliente
  const findOrCreateClient = async (ctx, next) => {
    const telegramId = String(ctx.from.id);
    let cliente = await obtenerClientePorTelefono(telegramId);

    if (!cliente) {
      cliente = await crearCliente(ctx.from.first_name, telegramId);
    }

    ctx.state.cliente = cliente;
    return next();
  };

  // Comando para ver el carrito
  bot.command('carrito', findOrCreateClient, async (ctx) => {
    const clienteId = ctx.state.cliente.id;

    try {
      const carrito = await obtenerCarrito(clienteId);

      if (carrito.items?.items?.length > 0) {
        let mensaje = '🛒 Tu carrito de compras:\n';
        let total = 0;

        carrito.items.items.forEach(item => {
          mensaje += `\n- ${item.nombre} (x${item.cantidad}) - $${(item.precio * item.cantidad).toFixed(2)}`;
          total += item.precio * item.cantidad;
        });

        mensaje += `\n\n*Total: $${total.toFixed(2)}*`;
        ctx.replyWithMarkdown(mensaje);
      } else {
        ctx.reply('Tu carrito está vacío. Usa /productos para agregar productos.');
      }

    } catch (error) {
      console.error('Error al obtener el carrito:', error);
      ctx.reply('Hubo un error al obtener tu carrito.');
    }
  });

  // Función para agregar un producto
  const agregarProducto = async (ctx, productoId) => {
    try {
      const clienteId = ctx.state.cliente.id;
      const producto = await obtenerProductoPorId(productoId);

      if (!producto) return ctx.reply('Producto no encontrado.');

      await agregarAlCarrito(clienteId, productoId, 1, producto.nombre, producto.precio);

      ctx.reply(`✅ Se agregó "${producto.nombre}" al carrito.`);
    } catch (error) {
      console.error('Error al agregar al carrito:', error);
      ctx.reply('No se pudo agregar el producto al carrito.');
    }
  };

  // Captura enlaces /carrito_ID
  bot.hears(/\/carrito_(\d+)/, findOrCreateClient, async (ctx) => {
    const productoId = parseInt(ctx.match[1], 10);
    await agregarProducto(ctx, productoId);
  });

  // Comando para vaciar el carrito
  bot.command('carrito_vaciar', findOrCreateClient, async (ctx) => {
    const clienteId = ctx.state.cliente.id;

    try {
      await limpiarCarrito(clienteId);
      ctx.reply('🗑️ Tu carrito ha sido vaciado correctamente.');
    } catch (error) {
      console.error('Error al vaciar el carrito:', error);
      ctx.reply('No se pudo vaciar el carrito.');
    }
  });

};
