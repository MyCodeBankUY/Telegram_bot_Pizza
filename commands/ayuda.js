export default (bot) => {
  bot.command('ayuda', (ctx) => {
    const msg = `
📌 *Comandos disponibles:*

/productos — Lista productos disponibles.
/clientes — Lista clientes.
/materiales — Lista materiales.

/carrito [flags] — Gestiona tu carrito:
   --agregar <id>      Agrega producto por ID.
   --cantidad <num>    Cantidad al agregar (opcional, default 1).
   --vaciar            Vacía el carrito.
   --finalizar         Marca el carrito como pagado.

/buscar <texto> — Buscar en productos, clientes o materiales.

Ejemplo:
/carrito --agregar 3 --cantidad 2
/carrito --vaciar
/carrito --finalizar
`;
    ctx.replyWithMarkdown(msg);
  });
};