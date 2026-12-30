import { useEffect, useRef, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../redux/customerSlices/productSlice";
import ProductCard from "./ProductCard";
import ApiState from "../../common/ApiState";

// const products = [
//     {
//         id: 1,
//         name: "Aurelia 36",
//         description: "Gold · brown dial",
//         price: 1240,
//         image: "https://readymadeui.com/images/watch1.webp",
//         rating: 4.8,
//         reviews: 126,
//     },
//     {
//         id: 2,
//         name: "Pulse S",
//         description: "Rose gold · 41 mm",
//         price: 329,
//         image: "https://readymadeui.com/images/watch2.webp",
//         rating: 4.6,
//         reviews: 386,
//         badge: "New",
//     },
//     {
//         id: 3,
//         name: "Aviator Chrono",
//         description: "Olive dial · leather",
//         price: 496,
//         oldPrice: 620,
//         image: "https://readymadeui.com/images/watch3.webp",
//         rating: 4.7,
//         reviews: 212,
//         badge: "-20%",
//     },
//     {
//         id: 4,
//         name: "Riviera 38",
//         description: "Two-tone · white dial",
//         price: 890,
//         image: "https://readymadeui.com/images/watch4.webp",
//         rating: 4.9,
//         reviews: 58,
//         badge: "Only 3 left",
//     },
//     {
//         id: 5,
//         name: "Halo Classic",
//         description: "Silver · 41 mm",
//         price: 299,
//         image: "https://readymadeui.com/images/watch5.webp",
//         rating: 4.5,
//         reviews: 1204,
//     },
//     {
//         id: 6,
//         name: "Halo Core",
//         description: "Midnight · 45 mm",
//         price: 249,
//         image: "https://readymadeui.com/images/watch6.webp",
//         rating: 4.4,
//         reviews: 931,
//     },
//     {
//         id: 7,
//         name: "Ridge Pro",
//         description: "Black · 49 mm titanium",
//         price: 449,
//         image: "https://readymadeui.com/images/watch7.webp",
//         rating: 4.7,
//         reviews: 97,
//         badge: "New",
//     },
//     {
//         id: 8,
//         name: "Pulse Active",
//         description: "Black · 45 mm",
//         price: 279,
//         image: "https://readymadeui.com/images/watch8.webp",
//         rating: 4.6,
//         reviews: 640,
//     },
// ];

const ProductList = () => {
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const { data, filters, error } = useSelector((state) => state.products);
  // const limit = 20
  // const skipRef = useRef(0)
  const dispatch = useDispatch();
  const fetchData = async () => {
    try {
      await dispatch(
        fetchProducts({
          method: "get",
          url: "/products-search-new",
        }),
      ).unwrap();
    } catch (error) {
      console.log("API Error:", error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <ApiState error={""} onRetry={fetchData}>
      <ProductCard data={data.products} wishlist={wishlist} cart={cart} />
    </ApiState>
  );
};

export default ProductList;
