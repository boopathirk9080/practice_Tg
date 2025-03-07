import { Button, Grid2, Paper, TextField, Typography } from "@mui/material"
import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"

function UpdateProduct() {
    const paperStyle = {
        width: "400px",
        margin: "20px auto",
        padding: "20px"
    }
 
    const [updateProduct, setUpdateProduct] = useState(null)
    const {id} = useParams()
const navigate=useNavigate()

    console.log(id);
    useEffect(() => {

        axios.get(`http://localhost:5000/products/${id}`)
        .then(res=>{
            setUpdateProduct(res.data);
        })
    }
        , [id])

    const handleChange = (e) => {

        const { value, name } = e.target

        if (name.includes('rating.')) {
            const fieldName = name.split('rating.')[1]
            setUpdateProduct((prev) => {
                const updateddata = {
                    ...prev,
                    rating: {
                        ...prev.rating,
                        [fieldName]: value
                    }

                }
                console.log(updateddata);
                return updateddata
            }
            )

        }
        else {
            setUpdateProduct((prev) => {
                const uptadedata = {
                    ...prev,
                    [name]: value
                }
                console.log(uptadedata);
                return uptadedata
            }
            )

        }
    }
    const handleUpdate = (e) => {
        e.preventDefault()
        fetch(`http://localhost:5000/products/${id}`, {
            method: 'PUT',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updateProduct)
        })
            .then(
                () => {
                    alert(" Successfully Added")
                    navigate('/products')
                }
            )
            .catch(
                () => {
                    alert('Faild')
                }
            )

        setUpdateProduct({
            "title": "",
            "price": 500,
            "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
            "category": "",
            "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
            "rating":
            {
                "rate": 0,
                "count": 0
            }
        })


    }
    if(updateProduct!==null){
        return (
        <Paper elevation={20} style={paperStyle} >
            <Typography variant="h4" textAlign={"center"} > Update Product </Typography>
            <Grid2 component='form' style={{ display: "grid", gap: '20px' }} onSubmit={handleUpdate} >
                <TextField name="title" value={updateProduct.title} label="Title" variant="outlined" fullWidth onChange={handleChange} required />
                <TextField name="category" value={updateProduct.category} label="Category" variant="outlined" fullWidth onChange={handleChange} required />
                <Grid2 container spacing={2} >
                    <Grid2 size={6} >
                        <TextField name="rating.rate" value={updateProduct.rating.rate} type="number" label="Rate" variant="outlined" onChange={handleChange} required />
                    </Grid2>
                    <Grid2 size={6} >
                        <TextField name="rating.count" value={updateProduct.rating.count} type="number" label="Count" variant="outlined" onChange={handleChange} required />
                    </Grid2>

                </Grid2>
                <Button type="submit" variant="contained" color="success" fullWidth >Save</Button>
            </Grid2>
        </Paper>
    )
    }
    else{
        <div>
            Loading...
        </div>
    }
    
}

export default UpdateProduct
