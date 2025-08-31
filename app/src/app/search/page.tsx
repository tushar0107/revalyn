// app/search/page.tsx
import Link from 'next/link';
import Image from 'next/image';

const apiurl = 'https://tutorial-1234.netlify.app/.netlify/functions/api';

// const apiurl = process.env.API_URL; // No NEXT_PUBLIC needed since SSR

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ term?: string }> }) {
	const { term } = await searchParams;
	return {
		title: term ? `Search results for "${term}" | My E-Commerce` : 'Search Products | My E-Commerce',
		description: term
			? `Find the best "${term}" products in our store.`
			: 'Find the best products matching your search.',
	};
}

async function fetchSearchResults(term: string | null) {
	if (!term) return [];
	const res = await fetch(`${apiurl}/products/search`, {
		method: 'POST',
		body: JSON.stringify({ text: term, limit: 10, offset: 0 }),
		headers: { 'Content-Type': 'application/json' },
		cache: 'no-store', // Forces SSR
	});
	console.log('api response:', res);
	const data = await res.json();
	return data.result || [];
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ term: string }> }) {
	const { term } = await searchParams;
	const products: any = term ? await fetchSearchResults(term) : [];

	if (!term) {
		return (
			<div className="container">
				<h2>Please enter a search term.</h2>
			</div>
		);
	}

	return (
		<div id="products-container">
			{products.length === 0 && <p>No results found for "{term}"</p> ||

				products?.map((prod: any) => (
					<Link
						href={{ pathname: `/product/${prod.id}`, query: { fromSearch: 'true' } }}
						className="product-card"
						key={prod.id}>
						<Image src={prod.image} alt={prod.name} width={200} height={200} />
						<div className="product-details">
							<span className="price">{prod.price}/-</span>
							<span className="product-name">{prod.name}</span>
						</div>
					</Link>
				))}
		</div>
	);
}
