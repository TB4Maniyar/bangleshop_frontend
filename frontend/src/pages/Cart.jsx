import { useEffect, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Cart = () => {

    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {

        fetchCart();

    }, []);

    const fetchCart = async () => {

        try {

            const response = await API.get("/cart");

            setCartItems(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const removeItem = async (id) => {

        try {

            await API.delete(`/cart/${id}`);

            toast.success("Item Removed");

            fetchCart();

        } catch (error) {

            console.log(error);
        }
    };

    const totalPrice = cartItems.reduce(
        (total, item) =>
            total + item.product.price * item.quantity,
        0
    );

    return (
        <div className="min-h-screen bg-softpink py-10 px-6">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-5xl font-bold mb-10">
                    Shopping Cart
                </h1>

                {cartItems.length === 0 ? (

                    <div className="text-2xl">
                        Your cart is empty
                    </div>

                ) : (

                    <div className="grid md:grid-cols-3 gap-10">

                        <div className="md:col-span-2 space-y-6">

                            {cartItems.map((item) => (

                                <div
                                    key={item.id}
                                    className="bg-white p-5 rounded-3xl flex gap-6 items-center"
                                >

                                    <img
                                        src={item.product.imageUrl}
                                        alt={item.product.name}
                                        className="w-32 h-32 rounded-2xl object-cover"
                                    />

                                    <div className="flex-1">

                                        <h2 className="text-2xl font-semibold">
                                            {item.product.name}
                                        </h2>

                                        <p className="text-gold text-xl mt-2">
                                            ₹ {item.product.price}
                                        </p>

                                        <p className="mt-2">
                                            Quantity: {item.quantity}
                                        </p>

                                    </div>

                                    <button
                                        onClick={() => removeItem(item.id)}
                                        className="bg-red-500 text-white px-4 py-2 rounded-xl"
                                    >
                                        Remove
                                    </button>

                                </div>
                            ))}

                        </div>

                        <div className="bg-white p-8 rounded-3xl h-fit">

                            <h2 className="text-3xl font-bold mb-6">
                                Order Summary
                            </h2>

                            <div className="flex justify-between text-xl mb-4">
                                <span>Total</span>

                                <span>₹ {totalPrice}</span>
                            </div>

                            <button
                                onClick={() => navigate("/checkout")}
                                className="w-full bg-black text-white py-4 rounded-full hover:bg-gold transition"
                            >

                                Proceed To Checkout

                            </button>

                        </div>

                    </div>

                )}

            </div>

        </div>
    );
};

export default Cart;