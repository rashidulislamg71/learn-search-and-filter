const ProductCard = ({ product }) => {
    return (
        <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

            {/* Image */}
            <div className="h-48 overflow-hidden">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition duration-300"
                />
            </div>

            {/* Content */}
            <div className="p-4 space-y-2">
                <h2 className="text-lg font-semibold text-gray-800">
                    {product.name}
                </h2>

                <p className="text-sm text-gray-500">
                    {product.category}
                </p>

                <p className="text-gray-600 text-sm line-clamp-2">
                    {product.description}
                </p>

                {/* Price + Rating */}
                <div className="flex justify-between items-center pt-2">
                    <span className="text-green-600 font-bold">
                        ৳{product.price}
                    </span>

                    <span className="text-yellow-500 text-sm">
                        ⭐ {product.rating}
                    </span>
                </div>

                {/* Button */}
                <button className="w-full mt-3 bg-green-600 text-white py-2 rounded-xl hover:bg-green-700 transition">
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductCard;