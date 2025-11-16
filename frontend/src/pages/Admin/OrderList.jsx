import Message from "../../components/Message";
import Loader from "../../components/Loader";
import { Link } from "react-router-dom";
import { useGetOrdersQuery } from "../../redux/api/orderApiSlice";
import AdminMenu from "./AdminMenu";

const OrderList = () => {
  const { data: orders, isLoading, error } = useGetOrdersQuery();
  return (
    <div>
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant="danger">
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <table className="container mx-auto mt-10">
          <AdminMenu />
          <thead className="w-full border">
            <tr className="mb-[5rem]">
              <th className="text-left pl-1">Items</th>
              <th className="text-left pl-1">Id</th>
              <th className="text-left pl-1">User</th>
              <th className="text-left pl-1">Data</th>
              <th className="text-left pl-1">Total</th>
              <th className="text-left pl-1">Paid</th>
              <th className="text-left pl-1">Delivered</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <img
                  src={order.orderItems[0].image}
                  alt={order._id}
                  className="w-[5rem] pt-4"
                />
                <td>{order._id}</td>
                <td>{order.user ? order.user.username : "N/A"}</td>
                <td>
                  {order.createdAt ? order.createdAt.substring(0, 10) : "N/A"}
                </td>
                <td>$ {order.totalPrice}</td>
                <td className="py-2">
                  {order.isPaid ? (
                    <p className="text-center p-1 bg-green-400 w-[6rem] rounded-full">
                      Completed
                    </p>
                  ) : (
                    <p className="text-center p-1 bg-red-400 w-[6rem] rounded-full">
                      Pending
                    </p>
                  )}
                </td>
                <td className="px-2 py-2">
                  {order.isDelivered ? (
                    <p className="text-center p-1 bg-green-400 w-[6rem] rounded-full">
                      Delivered
                    </p>
                  ) : (
                    <p className="text-center p-1 bg-red-400 w-[6rem] rounded-full">
                      Pending
                    </p>
                  )}
                </td>
                <td>
                  <Link to={`/order/${order._id}`}>
                    <button>More</button>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OrderList;
