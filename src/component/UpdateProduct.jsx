import React, { Component } from 'react'
import ProductService from '../Service/ProductService'


 class UpdateProduct extends Component {

    constructor(props){

        super(props)
        this.state={
            id :this.props.match.params.id,
            name :'',
            price :'',
            quantity :'',
            
        }
        this.cancel = this.cancel.bind(this)
        this.changeIdHandler = this.cancel.bind(this)
        this.changeNameHandler = this.changeNameHandler.bind(this)
        this.changePriceHandler = this.changePriceHandler.bind(this)
        this.changeQuantityHandler = this.changeQuantityHandler.bind(this)
        this.update = this.update.bind(this)
    
    }
    cancel = (e) => {
    e.preventDefault();
    this.props.history.push('/');
  }
    changeIdHandler(event){
      this.setState({id : event.target.value})
    }
    changeNameHandler(event){
      this.setState({name : event.target.value})
    }
    changePriceHandler(event){
      this.setState({price : event.target.value})
    }
    changeQuantityHandler(event){
      this.setState({quantity : event.target.value})
    }
    componentDidMount(){
      ProductService.getProductById(this.state.id).then((res) =>
      {let product =  res.data; 
        this.setState ({id: product.id,
          name : product.name,
          price : product.price,
          quantity : product.quantity});
      });
    }

    update =(e) =>{
      e.preventDefault()
      let product = {id:this.state.id,name:this.state.name,price:Number(this.state.price),quantity:Number(this.state.quantity)}

      console.log(product)
      ProductService.updateProduct(product.id, product);
      this.props.history.push('/');
      
    }
  render() {
    return (
      <div className='container'>
        <h1>Update Product Pagey</h1>


        <div className='row'>
        <div className='text-center'>

        <div className="card">
        <div className="card-body">
           <form>
  <div class="form-group">

     <label for="id">Product Id</label>
    <input type="number" className="form-control" id="id" placeholder="Enter Product Id"
    value ={this.state.id} onChange ={this.changeIdHandler}
    />
        <label for="name">Product Name</label>
    <input type="text" className="form-control" id="name" placeholder="Enter Product Name"
    value ={this.state.name} onChange ={this.changeNameHandler}
    />
      <label for="price">Product Price</label>
    <input type="number" className="form-control" id="price" placeholder="Enter Product Price"
    value ={this.state.price} onChange ={this.changePriceHandler}
    />
      <label for="quantity">Product Quantity</label>
    <input type="number" className="form-control" id="quantity" placeholder="Enter Product Quantity"
    value ={this.state.quantity} onChange ={this.changeQuantityHandler}
    />
  </div>
  <button className="btn btn-success" onClick={this.update}>Update</button>
  <button className="btn btn-danger" onClick={this.cancel}>Cancel</button>
</form>




        </div>
        </div>


            
        </div>
        </div>
      </div>
    )
  }
}




export default UpdateProduct