import pizza from "../assets/pizza.jpg";
import hamburger from "../assets/Hamburger.jpg";
import bread from "../assets/bread.jpg";
import cake from "../assets/Cake.jpg";
import { useDispatch } from "react-redux";
import { useState } from "react";

const data = [
  {
    id: 1,
    name: "Pizza",
    stock: 20,
    price: 30,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitisquisquam magnam magni ut deleniti!",
    image: pizza,
  },
  {
    id: 2,
    name: "Hamburger",
    stock: 10,
    price: 30,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
    image: hamburger,
  },
  {
    id: 3,
    name: "Bread",
    stock: 30,
    price: 20,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
    image: bread,
  },
  {
    id: 4,
    name: "Cake",
    stock: 6,
    price: 10,
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. At dicta asperiores veniam repellat unde debitis quisquam magnam magni ut deleniti!",
    image: cake,
  },
];

export default function ProductList() {
  const dispatch = useDispatch();
  const [quantities, setQuantities] = useState<{ [key: number]: number }>(
    () => data.reduce((acc, item) => ({ ...acc, [item.id]: 1 }), {})
  );

  const handleChangeQuantity = (id: number, value: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleAddToCart = (item: (typeof data)[0]) => {
    const quantity = quantities[item.id] || 1;

    if (quantity <= 0) {
      alert("Số lượng phải lớn hơn 0");
      return;
    }
    if (quantity > item.stock) {
      alert(`Không đủ hàng. Chỉ còn ${item.stock} sản phẩm.`);
      return;
    }

    dispatch({
      type: "ADD",
      payload: { ...item, quantity },
    });

    alert(`Đã thêm ${quantity} ${item.name} vào giỏ hàng`);
  };

  return (
    <div>
      <div className="col-xs-12 col-sm-6 col-md-6 col-lg-6">
        <div className="panel panel-primary">
          <div className="panel-heading">
            <h1 className="panel-title">List Products</h1>
          </div>
          <div className="panel-body" id="list-product">
            {data.map((item, index) => (
              <div key={index}>
                <div className="media product">
                  <div className="media-left">
                    <a href="#">
                      <img
                        className="media-object"
                        src={item.image}
                        alt={item.name}
                      />
                    </a>
                  </div>
                  <div className="media-body">
                    <h4 className="media-heading">{item.name}</h4>
                    <p>{item.description}</p>
                    <p>Còn lại: {item.stock}</p>
                    <input
                      name={`quantity-product ${index}`}
                      type="number"
                      value={quantities[item.id]}
                      min={1}
                      max={item.stock}
                      onChange={(e) =>
                        handleChangeQuantity(item.id, Number(e.target.value))
                      }
                    />
                    <a
                      className="price"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleAddToCart(item)}
                    >
                      {item.price} USD
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
