import { Button, Grid2, Paper, TextField, Typography } from "@mui/material"
import { useState } from "react"


function NewProduct() {
    const paperStyle = {
        width: "400px",
        margin: "20px auto",
        padding: "20px"
    }
    /*
     "id": 1,
          "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
          "price": 109.95,
          "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
          "category": "men's clothing",
          "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
          "rating": {
            "rate": 3.9,
            "count": 120
    */
    const [newProduct, setNewProduct] = useState({
        "title": "",
        "price": 500,
        "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
        "category": "",
        "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
        "rating": {
            "rate": 0,
            "count": 0
        }


    })
    const handleChange = (e) => {

        const { value, name } = e.target

        if (name.includes('rating.')) {
            const fieldName = name.split('rating.')[1]
            setNewProduct((prev) => {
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
            setNewProduct((prev) => {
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
    const handleadd = (e) => {
        e.preventDefault()
        fetch("http://localhost:5000/products", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newProduct)
        })
            .then(
                () => {
                    alert("Data Added Successfully")
                }
            )
            .catch(
                () => {
                    alert('Faild')
                }
            )

        setNewProduct({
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
    return (
        <Paper elevation={20} style={paperStyle} >
            <Typography variant="h4" textAlign={"center"} >  Create New Product </Typography>
            <Grid2 component='form' style={{ display: "grid", gap: '20px' }} onSubmit={handleadd} >
                <TextField name="title" value={newProduct.title} label="Title" variant="outlined" fullWidth onChange={handleChange} required />
                <TextField name="category" value={newProduct.category} label="Category" variant="outlined" fullWidth onChange={handleChange} required />
                <Grid2 container spacing={2} >
                    <Grid2 size={6} >
                        <TextField name="rating.rate" value={newProduct.rating.rate} type="number" label="Rate" variant="outlined" onChange={handleChange} required />
                    </Grid2>
                    <Grid2 size={6} >
                        <TextField name="rating.count" value={newProduct.rating.count} type="number" label="Count" variant="outlined" onChange={handleChange} required />
                    </Grid2>

                </Grid2>
                <Button type="submit" variant="contained" fullWidth >Add Product</Button>
                
            </Grid2>
        </Paper>
    )
}

export default NewProduct
