import prisma from '../prisma/client.js';

export const obtenerCarrito = async (clienteId) => {
  let carrito = await prisma.carrito.findUnique({
    where: { clienteId },
  });

  if (!carrito) {
    carrito = await prisma.carrito.create({
      data: {
        clienteId,
        items: { items: [] },
      },
    });
  }

  return carrito;
};

export const agregarAlCarrito = async (clienteId, productoId, cantidad, nombre, precio) => {
  const carrito = await obtenerCarrito(clienteId);

  const items = carrito.items?.items || [];
  const index = items.findIndex(item => item.productoId === productoId);

  if (index > -1) {
    items[index].cantidad += cantidad;
  } else {
    items.push({ productoId, cantidad, nombre, precio });
  }

  return prisma.carrito.update({
    where: { clienteId },
    data: { items: { items } },
  });
};

export const limpiarCarrito = async (clienteId) => {
  return prisma.carrito.update({
    where: { clienteId },
    data: { items: { items: [] } },
  });
};
