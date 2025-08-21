import React, { Component } from 'react'
import ProductService from '../Service/ProductService'

class ViewProduct extends Component {

    constructor(props) {
        super(props)
        this.state ={
            id: this.props.match.params.id,
            products: {}

        }
        this.cancel = this.cancel.bind(this)
    }

    componentDidMount(){
        ProductService.getProductById(this.state.id).then(
            Response => {this.setState({products: Response.data});
          });
    }
    cancel(){

        this.props.history.push('/')

    }
  render() {
    return (
      <div className='container'>

        <h1>View Product Page</h1>
        <div className='card'>
           <div className='card-body'>
              <div className='row'>
                <label>Product Id </label>
                <div>{this.state.products.id}</div>
              </div>
                   <div className='row'>
                <label>Product Name </label>
                <div>{this.state.products.name}</div>
              </div>
                     <div className='row'>
                <label>Product Price </label>
                <div>{this.state.products.price}</div>
              </div>
                     <div className='row'>
                <label>Product Quantity </label>
                <div>{this.state.products.quantity}</div>
              </div>





           </div>






        </div>
        <button className="btn btn-danger" onClick={this.cancel}>Cancel</button>









      </div>




    )
  }
}



export default ViewProduct