import { useGetTopProductsQuery } from "../redux/api/productApiSlice";
import Loader from "./Loader";
import SmallProduct from "../pages/Products/SmallProduct";
import ProductCarousel from "../pages/Products/ProductCarousel";

const Header = () => {
  const { data, isLoading, error } = useGetTopProductsQuery();
  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <h1>ERROR</h1>;
  }

  return (
    <>
      <div className="flex justify-around">
        <div className="lg:block hidden">
          {Array.isArray(data) && data.length > 0 ? (
            <div className="grid grid-cols-2 justify-center">
              {data.map((product) => (
                <div key={product._id}>
                  <SmallProduct product={product} />
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white">No top products available</p>
          )}
        </div>
        <ProductCarousel />
      </div>
    </>
  );
};

export default Header;
