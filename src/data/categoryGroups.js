export const categoryGroups = [
  {
    label: "Women",
    type: "simple",
    slugs: ["womens-dresses", "tops", "womens-shoes"],
  },
  {
    label: "Men",
    type: "simple",
    slugs: ["mens-shirts", "tops", "mens-shoes"],
  },
  {
    label: "Sale",
    type: "none",
    slugs: [],
  },
];

export const subCategories = {};

export const allowedClothingSlugs = categoryGroups.flatMap(group => {
  return group.slugs;
});
