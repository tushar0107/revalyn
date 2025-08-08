// app/search/page.tsx (SEO-friendly)
import { Suspense } from 'react';
import SearchResults from './SearchResults';
import { apiurl } from '@/components/Utilities';
import Link from 'next/link';

export const metadata = {
  title: 'Search Products | My E-Commerce',
  description: 'Find the best products matching your search.',
};

async function fetchSearchResults(term: string | null) {
  if (!term) return [];
  const res = await fetch(`${apiurl}/products/search`, {
    method: 'POST',
    body: JSON.stringify({ text: term, limit: 10, offset: 0 }),
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
  });
  const data = await res.json();
  return data.result;
}

export default async function SearchPage({ searchParams }: { searchParams: { term: string } }) {
    const products = await fetchSearchResults(searchParams.term);
    
    return (
      <>
          <div id="products-container">
            {products?.map((prod:any, ind:any) => (
              <Link href={{ pathname: `/product/${prod.id}`, query: { fromSearch: 'true' } }} className="product-card" key={ind}>
                <img src={prod.image} className="product-img" alt={prod.name} />
                <div className="product-details">
                  <span className="price">{prod.price}/-</span>
                  <span className="product-name">{prod.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </>
      );
}