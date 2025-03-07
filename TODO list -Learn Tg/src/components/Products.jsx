
import { Outlet } from "react-router-dom"

function Products() {

    return (
        <div>

            <Outlet /> {/* This renders nested routes */}
        </div>
    )
}

export default Products
