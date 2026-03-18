import productService from "../services/productService";

class ProductController {

  addProduct(name){
    return productService.add(name);
  }

  getProducts(){
    return productService.list();
  }

  removeProduct(id){
    return productService.remove(id);
  }
}

export default new ProductController();