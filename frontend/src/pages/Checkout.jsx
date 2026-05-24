import { useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Checkout = () => {

    const [address, setAddress] = useState("");

    const navigate = useNavigate();

    const placeOrder = async () => {

        try {

            await API.post(
                `/orders/place?address=${address}`
            );

            toast.success("Order Placed Successfully");

            navigate("/orders");

        } catch (error) {

            toast.error("Order Failed");
        }
    };

    return (
        <div className="min-h-screen bg-white py-20 px-6">

            <div className="max-w-5xl mx-auto">

                <h1 className="text-5xl font-bold mb-10">
                    Checkout
                </h1>

                <div className="grid md:grid-cols-2 gap-10">

                    <form className="space-y-5">

                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full border p-4 rounded-2xl"
                        />

                        <input
                            type="text"
                            placeholder="Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            className="w-full border p-4 rounded-2xl"
                        />

                        <input
                            type="text"
                            placeholder="City"
                            className="w-full border p-4 rounded-2xl"
                        />

                        <input
                            type="text"
                            placeholder="Pincode"
                            className="w-full border p-4 rounded-2xl"
                        />

                        <button
                            type="button"
                            onClick={placeOrder}
                            className="w-full bg-black text-white py-4 rounded-full hover:bg-gold transition"
                        >
                            Place Order
                        </button>

                    </form>

                    <div className="bg-softpink p-8 rounded-3xl">

                        <h2 className="text-3xl font-bold mb-6">
                            Payment Method
                        </h2>

                        <div className="space-y-4 text-lg">

                            <div className="bg-white p-4 rounded-2xl">
                                Cash On Delivery
                            </div>

                            <div className="bg-white p-4 rounded-2xl">
                                Online Payment (Coming Soon)
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Checkout;