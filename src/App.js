import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import ListofProducts from './component/ListofProducts';
import Header from './component/Header';
import Footer from './component/Footer';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom/cjs/react-router-dom.min';
import AddProduct from './component/AddProduct';
import ViewProduct from './component/ViewProduct'
import UpdateProduct from './component/UpdateProduct';

function App() {
  return (

    <div>
      <Router>

        <div className='container'> 


          <Header/>
            <Switch>
                <div className="container">
                  <Route exact path="/" component={ListofProducts} />
                  <Route exact path="/productsList" component={ListofProducts} />
                  <Route exact path="/addproduct" component={AddProduct} />
                  <Route exact path="/viewProduct/:id" component={ViewProduct} />
                  <Route exact path="/UpdateProduct/:id" component={UpdateProduct} />

                </div>
            </Switch>


          <Footer/>
        </div> 

      </Router>
    </div>
  );
}

export default App;

