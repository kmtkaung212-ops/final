"use client"
import React, {useState, useEffect} from 'react'
import Link from 'next/link'

export default function Page() {
  const [products, setProducts] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      // 1. Corrected API endpoint to fetch all products
      const res = await fetch(`/api/products`);
      
      if (!res.ok) {
        // Handle API errors gracefully
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      
      const data = await res.json();
      setProducts(data);
      setLoading(false);
    }
    
    // Using a try/catch block for better error handling during the fetch
    try {
        fetchProducts();
    } catch (error) {
        console.error("Failed to fetch products:", error);
        // You might want to set an error state here
        setLoading(false); 
    }
  }, [])

  if (loading) return <div>Loading...</div>
  // Handle case where products might be undefined or empty after loading
  if (!products || products.length === 0) return (
    <div>
        <h1>Products</h1>
        <div>
            <Link href="/products/new">Create New Product</Link>
        </div>
        <p>No products found.</p>
    </div>
  )

  return (
    <div>
      <h1>Products</h1>
     <div>
        {/* Link remains correct */}
        <Link href="/products/new">Create New Product</Link>
      </div>
      <ul>
        {products.map((item) => (
          <li key={item.id}>
            {/* 2. Updated field: item.name -> item.title */}
            <h2>{Title}</h2>
            
            {/* 3. Updated field: item.coverimage -> item.image */}
            {/* Alt text updated to item.title */}
            <img src={item.image} height={200} alt={item.title} />
            
            {/* 4. Updated field: item.detail -> item.description */}
            <p>{Description}</p>
            
            {/* Link remains correct: /products/:id */}
            <Link href={`/products/${item.id}`}>Read More</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}