import { useGetTopProductsQuery } from "../../redux/api/productApiSlice";
import Message from "../../components/Message";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import moment from "moment";
import {
  FaBox,
  FaClock,
  FaShoppingCart,
  FaStar,
  FaStore,
} from "react-icons/fa";

const ProductCarousel = () => {
  const { data: products, isLoading, error } = useGetTopProductsQuery();
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 2000,
  };
  return (
    <div className="mb-4 md:block">
      {isLoading ? null : error ? (
        <Message variant="danger">
          {error?.data.message || error.message}
        </Message>
      ) : (
        <Slider
          {...settings}
          className="xl:w-[45rem]lg:w-[45rem] md:w-[45rem] sm:w-[40rem] sm:block"
        >
          {products?.map(
            ({
              image,
              _id,
              name,
              price,
              description,
              brand,
              createdAt,
              numReviews,
              rating,
              quantity,
              countInStock,
            }) => (
              <div key={_id}>
                <img
                  src={image}
                  alt={name}
                  className="w-full rounded-lg object-cover h-[30rem]"
                />
                <div className="flex justify-between w-[20rem]">
                  <div className="one">
                    <h2>{name}</h2>
                    <p>{price} VND</p> <br /> <br />
                    <p className="w-[20rem]">
                      {description.substring(0, 170)}...
                    </p>
                  </div>
                  <div className="flex justify-between w-[20rem]">
                    <div className="one">
                      <h1 className="flex items-center mb-6 w-[12rem]">
                        <FaStore className="mr-2 text-white" /> Thương hiệu:{" "}
                        {brand}
                      </h1>
                      {/* <h1 className="flex items-center mb-6 w-[15rem]">
                        <FaClock className="mr-2 text-white" /> Ngày nhập:{" "}
                        {moment(createdAt).fromNow()}
                      </h1> */}
                      <h1 className="flex items-center mb-6 w-[8rem]">
                        <FaStar className="mr-2 text-white" /> Nhận xét:{" "}
                        {numReviews}
                      </h1>
                    </div>
                    <div className="two">
                      <h1 className="flex items-center mb-6 w-[10rem]">
                        <FaStar className="mr-2 text-white " /> Đánh giá:{" "}
                        {Math.round(rating)}
                      </h1>
                      <h1 className="flex items-center mb-6 w-[10rem]">
                        <FaShoppingCart className="mr-2 text-white " />
                        Số lượng: {quantity}
                      </h1>
                      {/* <h1 className="flex items-center mb-6 w-[10rem]">
                        <FaBox className="mr-2 text-white " /> Tồn kho:{" "}
                        {countInStock}
                      </h1> */}
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </Slider>
      )}
    </div>
  );
};

export default ProductCarousel;
