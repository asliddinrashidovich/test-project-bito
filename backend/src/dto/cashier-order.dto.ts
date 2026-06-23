export const cashierOrderDTO = (order: any) => ({
  id: order._id,
  status: order.status,
  total: order.total,
  createdAt: order.createdAt,
  items: order.items.map((item: any) => ({
    productId: item.productId,
    name: item.name,
    quantity: item.quantity,
    salePrice: item.salePrice,
    lineTotal: item.salePrice * item.quantity,
  })),
});
