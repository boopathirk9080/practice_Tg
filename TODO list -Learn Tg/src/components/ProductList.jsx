
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "../index.css";
import { CardFooter } from "react-bootstrap";
import { FourSquare } from "react-loading-indicators";
import useFetch from "./custom-Hook/useFetch";
import { MdAddShoppingCart } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { useDispatch } from "react-redux";
import { addItem } from './store/cartSlice'
function ProductList() {

    const navigate = useNavigate()

    const { products, setProducts, error, isLoading } = useFetch('http://localhost:5000/products')


    const handleDelete = (id) => {
        axios.delete(`http://localhost:5000/products/${id}`)
            .then(() => {
                Swal.fire({
                    title: "Are you sure?",
                    text: "You won't be able to revert this!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#3085d6",
                    cancelButtonColor: "#d33",
                    confirmButtonText: "Yes, delete it!"
                }).then((result) => {
                    if (result.isConfirmed) {
                        Swal.fire({
                            title: "Deleted!",
                            text: "Your file has been deleted.",
                            icon: "success"
                        });
                    }
                });
                const newProductList = products.filter(products => products.id !== id)
                setProducts(newProductList)
            })
    }
    const dispatch = useDispatch()

    const addItemToCart = (product) => {
        dispatch(addItem(product))

    }
    if (isLoading) {
        return (<div className="preloader" >
            <FourSquare color="#1e7d7b" size="medium" text="Loading..." textColor="#196e72" />
        </div>)
    }


    return (
        <div>
            <article>
                <span >To Create New product</span>
                <Button onClick={() => {
                    navigate('/newproduct')
                }}>Click me!</Button>
            </article>
            <div className="productlist">

                <h1>Product List</h1>
                {products.length !== 0 && <section className="products">

                    {products.map((product) => (
                        <Card key={product.id} style={{ width: "18rem" }} className="product">
                            <center>
                                <Card.Img
                                    variant="top"
                                    src={product.image}
                                    style={{ height: "9rem", width: "9rem" }}
                                />
                            </center>
                            <Card.Body>
                                <Card.Title>{product.title}</Card.Title>
                                <Card.Text>{product.price}$</Card.Text>
                            </Card.Body>
                            <CardFooter className="card-footer">

                                <Button variant="primary" onClick={() => { addItemToCart(product) }} ><MdAddShoppingCart /></Button>
                                <Button variant="secondary" onClick={() => { navigate(`/updateproduct/${product.id}`) }} ><FaEdit /></Button>
                                <Button variant="danger" onClick={() => handleDelete(product.id)} ><MdDelete /></Button>
                            </CardFooter>
                        </Card>
                    ))}
                </section>}

                {error && <p>{error}</p>}
            </div>
        </div>
    );
}

export default ProductList;
