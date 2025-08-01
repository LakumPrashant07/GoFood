import React, { useEffect, useState } from 'react';
import Footer from '../components/footer';
import Navbar from '../components/navbar';

export default function MyOrder() {
    const [orderData, setOrderData] = useState([]);

    const fetchMyOrder = async () => {
        try {
            const response = await fetch("http://localhost:5000/api/myOrderData", {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email: localStorage.getItem('userEmail') })
            });
            const json = await response.json();
            console.log(json);  // Check the actual structure
            setOrderData(json.orderData?.order_data || []);
        } catch (error) {
            console.error("Error fetching order data:", error);
        }
    };

    useEffect(() => {
        fetchMyOrder();
    }, []);

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="row">
                    {orderData.length > 0 ? (
                        [...orderData].reverse().map((orderGroup, index) => {
                            const dateObj = orderGroup.find(item => item.Order_date || item.order_date);
                            const orderDate = dateObj?.Order_date || dateObj?.order_date || 'Unknown Date';

                            return (
                                <div key={index} className="w-100">
                                    <div className="m-auto mt-5 fs-4 fw-bold">{orderDate}</div>
                                    <hr />
                                    <div className="row">
                                        {orderGroup
                                            .filter(item => item.name) // skip date object
                                            .map((item, idx) => (
                                                <div key={idx} className="col-12 col-md-6 col-lg-3">
                                                    <div className="card mt-3" style={{ width: "16rem", maxHeight: "160px" }}>
                                                        <div className="card-body">
                                                            <h5 className="card-title">{item.name}</h5>
                                                            <div className="container w-100 p-0" style={{ height: "38px" }}>
                                                                <span className="m-1">Qty: {item.qty}</span>
                                                                <span className="m-1">Size: {item.size}</span>
                                                                <div className="d-inline ms-2 h-100 w-20 fs-5">
                                                                    ₹{item.price}/-
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                    </div>
                                </div>
                            );
                        })
                    ) : (
                        <div className="fs-3 m-3">You have no orders yet.</div>
                    )}
                </div>
            </div>
            <Footer />
        </div>
    );
}


