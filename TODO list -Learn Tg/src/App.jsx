
// import MokApi from './components/Mokapilink'
import MokTest from './components/MokTest'
import Home from './components/Home'
import Login from './components/Login'
import Products from './components/Products'
import SignUp from './components/SignUp'

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Contact from './components/Contact'
import ProductList from './components/ProductList'
import ProductDetails from './components/ProductDetails'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import NavBar from './components/NavBar'
import NotFound from './components/NotFound'
import NewProduct from './components/NewProduct'
import UpdateProduct from './components/UpdateProduct'
import WishList from './components/WishList'


function App() {

  return (
    <div>
      <Router>

        <NavBar />

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login/:NewUser' element={<Login />} />

          <Route path='/products' element={<Products />}>
            <Route index element={
              <><ProductList />
                {/* <ProductDetails /> */}
              </>
            } />
            <Route path='list' element={<ProductList />} />  {/* Fixed */}
            <Route path='details' element={<ProductDetails />} />  {/* Fixed */}
          </Route>
          <Route path='/signup' element={<SignUp />} />
          <Route path='/moktest' element={<MokTest />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/newproduct' element={<NewProduct />} />
          <Route path='/updateproduct/:id' element={<UpdateProduct />} />
          <Route path='/wishlist' element={<WishList/>}/>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router >
    </div>
  )
}

export default App
