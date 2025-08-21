import React, { Component } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import ProductService from '../Service/ProductService';

 class ListofProducts extends Component {

    constructor(props) {
    super(props);
        this.state = {
            products :[]
        }
        this.addProduct = this.addProduct.bind(this);
    }

  componentDidMount() {
    ProductService.getProducts().then((response) => {
        this.setState({ products: response.data });

    })
  }
   addProduct()  {

    this.props.history.push('/addproduct');
   }

  render() {
    return (
      <div>
        <h1 classname='text-centre'>List Of products </h1>
        <button className='btn btn-secondary' onClick={this.addProduct}>Add Product</button>
            <table class="table table-striped table-dark">
                <thead>
                    <tr>
                        <th scope="col">Product ID</th>
                        <th scope="col">Product Name</th>
                        <th scope="col">Product Price</th>
                        <th scope="col">Product Quantity</th>
                    </tr>
                </thead>
                <tbody>
                    {
                       this.state.products.map(product =>
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.price}</td>
                            <td>{product.quantity}</td>


                        </tr>
                       )
                    
                    }

              
                </tbody>
            </table>
        </div>
    )
  }
}

export default ListofProducts