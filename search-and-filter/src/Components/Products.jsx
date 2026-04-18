import React, { useState } from 'react'
import Search from './Search';
import Filter from './Filter';
import ProductList from './ProductList';
import NotFound from './NotFound';


const islamicProducts = [
    {
        id: 1,
        name: "Quran Sharif",
        category: "Book",
        price: 1200,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&auto=format&fit=crop",
        stock: 25,
        rating: 4.9,
        description: "Arabic Quran with Bangla translation"
    },
    {
        id: 2,
        name: "Prayer Mat (Jainamaz)",
        category: "Prayer",
        price: 500,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&auto=format&fit=crop",
        stock: 40,
        rating: 4.7,
        description: "Soft and comfortable prayer mat"
    },
    {
        id: 3,
        name: "Tasbih",
        category: "Accessories",
        price: 150,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&auto=format&fit=crop",
        stock: 100,
        rating: 4.5,
        description: "33 beads wooden tasbih"
    },
    {
        id: 4,
        name: "Islamic Wall Clock",
        category: "Home Decor",
        price: 800,
        image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&auto=format&fit=crop",
        stock: 15,
        rating: 4.6,
        description: "Azan supported wall clock"
    },
    {
        id: 5,
        name: "Hijab",
        category: "Clothing",
        price: 300,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&auto=format&fit=crop",
        stock: 60,
        rating: 4.4,
        description: "Premium cotton hijab"
    },
    {
        id: 6,
        name: "Thobe (Jubba)",
        category: "Clothing",
        price: 1500,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&auto=format&fit=crop",
        stock: 20,
        rating: 4.8,
        description: "Elegant men's Islamic dress"
    },
    {
        id: 7,
        name: "Attar Perfume",
        category: "Fragrance",
        price: 600,
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&auto=format&fit=crop",
        stock: 35,
        rating: 4.6,
        description: "Long lasting alcohol-free attar"
    },
    {
        id: 8,
        name: "Digital Tasbih Counter",
        category: "Accessories",
        price: 250,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&auto=format&fit=crop",
        stock: 50,
        rating: 4.3,
        description: "Portable electronic tasbih counter"
    },
    {
        id: 9,
        name: "Hadith Book",
        category: "Book",
        price: 900,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&auto=format&fit=crop",
        stock: 30,
        rating: 4.7,
        description: "Collection of authentic Hadith"
    },
    {
        id: 10,
        name: "Qibla Compass",
        category: "Tools",
        price: 400,
        image: "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?w=400&auto=format&fit=crop",
        stock: 45,
        rating: 4.5,
        description: "Find accurate Qibla direction easily"
    }
];


function Products() {
    const [products, setProducts] = useState(islamicProducts);
    const [searchInp, SetSearchInp] = useState("");


    const handleSearch = (text) => {
        SetSearchInp(text);

        const searchText = text.toLowerCase();

        const expectedProducts = islamicProducts.filter(p =>
            p.name.toLowerCase().includes(searchText) ||
            p.category.toLowerCase().includes(searchText) ||
            p.description.toLowerCase().includes(searchText) ||
            p.price.toString().includes(searchText)
        );

        setProducts(expectedProducts);
    };



    return (
        <div className='py-16  px-4 md:px-16'>
            <div className='flex justify-between items-center'>
                <Search handleSearch={handleSearch} searchInp={searchInp} SetSearchInp={SetSearchInp} />
                <Filter />
            </div>


            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-10'>
                {
                    products.length === 0 ? (
                        <NotFound />
                    ) : (
                        products.map(p => (
                            <ProductList key={p.id} product={p} />
                        ))
                    )
                }
            </div>

        </div>
    );
}



export default Products