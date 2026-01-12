import { defineQuery } from "next-sanity";

export const AI_SEARCH_PRODUCTS_QUERY = defineQuery(`*[
  _type == "product"
  && ($searchQuery == "" || name match $searchQuery + "*" || description match $searchQuery + "*")
  && ($categorySlug == "" || category->slug.current == $categorySlug)
  && ($material == "" || material == $material)
  && ($color == "" || color == $color)
  && ($minPrice == 0 || price >= $minPrice)
  && ($maxPrice == 0 || price <= $maxPrice)
] | order(name asc) {
  _id,
  name,
  "slug": slug.current,
  description,
  price,
  category->{
    title,
    "slug": slug.current
  },
  material,
  color,
  dimensions,
  stock,
  featured,
  assemblyRequired,
  "image": images[0] {
    asset->{
      url
    }
  }
}`);
