import { products } from "./products";

export const getVisibleProducts = (selectedCategories, selectedRating) => {
  return products.filter((product) => {
    // Category Filter
    const categoryMatch =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    // Rating Filter
    const ratingMatch =
      selectedRating === 0 ||
      product.rating >= selectedRating;

    // Dono conditions true honi chahiye
    return categoryMatch && ratingMatch;
  });
};