// app/search/page.tsx (SEO-friendly)
import Link from 'next/link';
import Product from './product';
import Image from 'next/image';

const apiurl = 'http://localhost:8888/.netlify/functions/api';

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


export default async function SearchPage({ searchParams }: { searchParams: Promise<{ term: string }> }) {
	const params = await searchParams;
	const products = await fetchSearchResults(params.term);

	return (
		<>
			<div id="products-container">
				{products?.map((product: any, ind: number) => (
					<Link href={{ pathname: `/product/${product.id}`, query: { fromSearch: 'true' } }} className="product-card" key={ind}>
						<div className="product-image">
							<img src={product.image} className="product-img" alt={product.name}></img>
							<div className="product-badge">New</div>
							<button className="wishlist-btn">
								<img src="/images/heart.png" alt=""></img>
							</button>
						</div>
						<div className="product-info">
							<h3 className="product-title">{product.name.slice(0,23)}...</h3>
							<div className="product-price">
								<span className="price">{product.price}/-</span>
							</div>
							<button className="add-to-cart">Add to Cart</button>
						</div>
					</Link>
				))}
			</div>
		</>
	);
}