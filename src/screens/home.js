import React from 'react'
import Navbar from '../components/navbar';
import Footer from '../components/footer';
import Card from '../components/card';
import { useEffect } from 'react';

export default function Home() {

    const [search, setSearch] = React.useState("");
    const [foodCat, setFoodCat] = React.useState([]);
    const [foodItem, setFoodItem] = React.useState([]);

    const loadData = async () => {
        let response = await fetch("http://localhost:5000/api/foodData", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            }
        });
        response = await response.json();

        setFoodItem(response.food_items);
        setFoodCat(response.foodCategory);
    };

    useEffect(() => {
        loadData();
    }, []);


    return (
        <div>
            <div>
                <Navbar />
            </div>
            <div>
                <div id="carouselExampleFade" className="carousel slide carousel-fade" style={{ objectFit: "contain" }} data-bs-ride="carousel !important">
                    <div className="carousel-inner">
                        <div className="carousel-caption" style={{ zIndex: "10" }}>
                            <div className="d-flex justify-content-center" role="search" >
                                <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" value={search} onChange={(e) => { setSearch(e.target.value) }} />
                                {/* <button className="btn btn-outline-success text-white bg-success" type="submit">Search</button> */}
                            </div>
                        </div>
                        <div className="carousel-item active">
                            <img src="https://media.istockphoto.com/id/1473220324/photo/spot-lit-fresh-red-apple-stands-out-among-generic-hamburger-soda-and-fries-fast-food-menu.webp?a=1&b=1&s=612x612&w=0&k=20&c=B2L4fVH0_eWJO7rc78MxWxHvm6YKNqJfRbGbPgIYzOc=" className="w-100 mt-2" style={{ filter: "brightness(30%)", height: "500px" }} alt="..." />
                        </div>
                        <div className="carousel-item">
                            <img src="https://media.istockphoto.com/id/1865899734/photo/man-dipping-momo-in-chutney-at-a-nepalese-restaurant-in-sydney.jpg?s=612x612&w=0&k=20&c=bUjoydrOkL_sHeyr66lrb_PDGQpLY8BLs7-_746NSOQ=" className="d-block w-100 mt-2" style={{ filter: "brightness(30%)", height: "500px" }} alt="..." />
                        </div>
                        <div className="carousel-item">
                            <img src="https://media.istockphoto.com/id/1465213648/photo/food-photography-of-tasty-samosa.jpg?s=612x612&w=0&k=20&c=1lX8HyaM2_iRXHBXWnmoKcP2utyUshj-yKWHxmvyHuo=" className="d-block w-100 mt-2" style={{ filter: "brightness(30%)", height: "500px" }} alt="..." />
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Next</span>
                    </button>
                </div>
            </div>
            <div className='container'>
                {
                    foodCat.length > 0 ? foodCat.map((data) => (
                        <div className='row mb-3' key={data._id}>
                            <div className='fs-3 m-3'>{data.CategoryName}</div>
                            <hr />

                            {foodItem.length > 0 ? (
                                foodItem
                                    .filter(item =>
                                        item.CategoryName === data.CategoryName &&
                                        item.name.toLowerCase().includes(search.toLowerCase())
                                    )
                                    .map(filterItems => (
                                        <div key={filterItems._id} className='col-12 col-md-6 col-lg-3 m-4'>
                                            <Card
                                                foodItem={filterItems}
                                                options={filterItems.options?.[0] || {}} // Guard against undefined
                                            />
                                        </div>
                                    ))
                            ) : (
                                <div>No such Data Found</div>
                            )}
                        </div>
                    )) : <div>Loading Categories...</div>
                }
            </div>
            <div>
                <Footer />
            </div>

        </div>
    )
}
