export const productDTO = (product: any) => ({
  id: product._id,
  name: product.name,
  sku: product.sku,
  salePrice: product.salePrice,
  stock: product.stock,
});
