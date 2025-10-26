

export type Rupiah = number
export type IdProduct = number
export type Name = string
export type Category = string

export type Pages = number 

export type SortKey = string
export type SortOrder = 'asc' | 'desc'

export type Product = {
  id: IdProduct;
  name: Name;
  price: Rupiah;
  category: Category;
  created_at: string; 
}


export type Comparable<T> = (a: T, b: T) => boolean;;
