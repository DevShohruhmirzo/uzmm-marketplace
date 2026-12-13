import React from 'react'
import Banner from '../components/banner/Banner'
import Catalog from '../components/catalog/Catalog'
import Product from '../components/products/Product'

function Home() {
  return (
    <div>
        <Banner/>
        <Catalog/>
        <Product/>
        
    </div>
  )
}

export default Home