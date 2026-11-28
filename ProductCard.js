function ProductCard({ name }) {
    return (
        <div className="product-card">
            <div className="hi">This is from product card component</div>
            <h1>{name}</h1>
        </div>
    );
}

export const ProductCart = ProductCard;
export default ProductCard;
