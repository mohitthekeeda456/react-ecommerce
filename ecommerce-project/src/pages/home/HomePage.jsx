import axios from 'axios';
import { useEffect,useState } from 'react';
import { Header } from "../../components/Header";
import "./HomePage.css";
import { ProductsGrid } from './ProductsGrid';
export function HomePage({cart}) {
  const [products,setProducts]=useState([]);
  
  useEffect(()=>{
    axios.get('/api/products')
      .then((response)=>{
        setProducts(response.data);
      });

    
  },[])
  
  return (
    <>
      <Header cart={cart} />
      <title>Ecommerce Project</title>
      <ProductsGrid products={products}/>
    </>
  );
}
