// types/index.ts
export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    imageUrl?: string;
    inStock: boolean;
  }
   
  export interface ProductDisplayProps {
    product: Product;
    showDescription?: boolean;
    showStockStatus?: boolean;
    onAddToCart?: (productId: string) => void;
    children?: React.ReactNode;
  }

function ProductDisplay({product, showDescription, showStockStatus, onAddToCart, children}: ProductDisplayProps) {
  return(
    <div className='w-full '>
      <img className="h-70 pb-5 w-full" src={product.imageUrl} alt='product image' />
      <div className="text-black">{product.name}</div>
      <div className="text-blue-500">${product.price}</div>
      <div className="text-xs">
      {showDescription && <p className="text-gray-500"> {product.description}</p>}
      </div>
      {showStockStatus && <p className="text-[#63A361]">{product.inStock ?  'in stock': "not in stock"}</p>}
      {onAddToCart &&
      <button className="bg-blue-500 w-full rounded-sm" onClick={() => onAddToCart(product.id)}>Add to Cart</button>
}       <div className="mt-5 text-sm">
      {children}
      </div>
    </div>
  )
}

export default ProductDisplay