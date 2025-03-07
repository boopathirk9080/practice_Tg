
import { useDispatch, useSelector } from "react-redux"


import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { CardFooter } from "react-bootstrap";
import {  MdDelete } from "react-icons/md";
import { removeItem } from "./store/cartSlice";


function WishList() {
    const cartproduct = useSelector((state) => { return state.cart })
    console.log(cartproduct);
    //useDispatch for remove a cart details
    const dispatch=useDispatch()
    const handleDelete=(reduxItemId)=>{
        dispatch(removeItem(reduxItemId))
    }
    return (
       
            <div className="productlist">
                <br />

               
                {cartproduct.length !== 0 ? <section className="products">

                    {cartproduct.map((cartproduct) => (
                        <Card key={cartproduct.id} style={{ width: "18rem" }} className="product">
                            <center>
                                <Card.Img
                                    variant="top"
                                    src={cartproduct.image}
                                    style={{ height: "9rem", width: "9rem" }}
                                />
                            </center>

                            <CardFooter className="card-footer">

                                <Button variant="danger" onClick={() => handleDelete(cartproduct.id)} ><MdDelete /></Button>
                            </CardFooter>
                        </Card>
                    ))}
                </section> : " Please Purchase Something"}


            </div>
    
    )
}

export default WishList
