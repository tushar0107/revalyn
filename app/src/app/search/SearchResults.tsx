// app/search/SearchResults.tsx
'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { apiurl } from '@/components/Utilities';
import Image from 'next/image';

const SearchResults = () => {
  const searchParams = useSearchParams();
  const term = searchParams.get('term'); // e.g., ?term=laptop
  const sort = searchParams.get('sort');
  const [products, setProducts] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

    const searchProduct = ()=>{
        setLoading(true);
        console.log('in search page');
        axios.post(apiurl+'/products/search',{'text':term,'limit':10,'offset':0}).then((res)=>{
            setProducts(res.data.result);
        }).catch((error)=>{
            console.log(error);
        }).finally(()=>{
            setLoading(false);
        });
    }
  useEffect(() => {
    // Simulate fetching from API
    console.log('in search paage');
    searchProduct();
  }, [term, sort]);

  return (
    <div id="products-container">
      {products?.map((prod:any, ind:any) => (
        <Link
          href={{ pathname: `/product/${prod.id}`, query: { fromSearch: 'true' } }}
          className="product-card"
          key={ind}
        >
          <img src={prod.image} className="product-img" alt={prod.name} />
          <div className="product-details">
            <span className="price">{prod.price}/-</span>
            <span className="product-name">{prod.name}</span>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default SearchResults;
