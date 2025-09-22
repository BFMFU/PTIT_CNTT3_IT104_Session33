import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

interface Cart {
  id: number;
  name: string;
  price: number;
  quantity: number;
  stock: number;
}

export default function Cart() {
  const [message, setMessage] = useState("");
  const cart: Cart[] = useSelector((state: any) =>
    Array.isArray(state.cart.cart) ? state.cart.cart : []
  );

  const totalPrice = (result: Cart[]) =>
    result.reduce((sum, item) => sum + item.quantity * item.price, 0);

  const dispatch = useDispatch();

  const handleChange = (value: number, id: number) => {
    dispatch({
      type: "CHANGE_QUANTITY",
      payload: { id, quantity: value },
    });
    setMessage("Cập nhật số lượng thành công");
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc muốn xóa sản phẩm này không?")) {
      dispatch({
        type: "DELETE", // sửa lại cho đúng reducer
        payload: { id },
      });
      setMessage("Xóa sản phẩm thành công");
    }
  };

  return (
    <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
      <div className="panel panel-danger">
        <div className="panel-heading">
          <h1 className="panel-title">Your Cart</h1>
        </div>
        <div className="panel-body">
          <table className="table">
            <thead>
              <tr>
                <th>STT</th>
                <th>Name</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="my-cart-body">
              {cart.map((item, index) => (
                <tr key={item.id}>
                  <th scope="row">{index + 1}</th>
                  <td>{item.name}</td>
                  <td>{item.price} USD</td>
                  <td>
                    <input
                      type="number"
                      value={item.quantity}
                      min={1}
                      max={item.stock} // không cho nhập quá stock
                      onChange={(e) =>
                        handleChange(Number(e.target.value), item.id)
                      }
                    />
                    <span style={{ marginLeft: "5px", color: "gray" }}>
                      / {item.stock}
                    </span>
                  </td>
                  <td>
                    <a
                      className="label label-danger delete-cart-item"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot id="my-cart-footer">
              <tr>
                <td colSpan={4}>
                  There are <b>{cart.length}</b> items in your shopping cart.
                </td>
                <td colSpan={2} className="total-price text-left">
                  {totalPrice(cart)} USD
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      {message && <div className="alert alert-success">{message}</div>}
    </div>
  );
}
