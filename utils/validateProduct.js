/**
 * Shared server-side validation for both create and update routes.
 * Returns an array of human-readable error messages.
 */
function validateProduct(formData) {
  const errors = [];
  const name = String(formData.name || '').trim();
  const sku = String(formData.sku || '').trim();
  const category = String(formData.category || '').trim();
  const priceText = String(formData.price ?? '').trim();
  const quantityText = String(formData.quantity ?? '').trim();

  if (!name) errors.push('Product name is required.');
  if (!sku) errors.push('SKU is required.');
  if (!category) errors.push('Category is required.');

  if (priceText === '') {
    errors.push('Price is required.');
  } else if (!Number.isFinite(Number(priceText)) || Number(priceText) <= 0) {
    errors.push('Price must be a number greater than 0.');
  }

  if (quantityText === '') {
    errors.push('Quantity is required.');
  } else if (!Number.isInteger(Number(quantityText)) || Number(quantityText) <= 0) {
    errors.push('Quantity must be a whole number greater than 0.');
  }

  return errors;
}

module.exports = validateProduct;
