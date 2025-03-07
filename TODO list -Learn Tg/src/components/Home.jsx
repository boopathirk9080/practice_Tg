import useFetch from "./custom-Hook/useFetch"

function Home() {

  const {products}=useFetch('http://localhost:5000/products')
  return (
    <div>
      Home - Total Products {products.length}
    </div>
  )
}

export default Home
