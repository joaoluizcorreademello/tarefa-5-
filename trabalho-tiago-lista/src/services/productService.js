import products from "../models/products";

class ProductService {

  add(name){

    if(name.length <= 0){
      return {error: "Nome precisa ter caracteres"};
    }

    const exists = products.find(p => p.name === name);

    if(exists){
      return {error: "Produto já existe"};
    }

    const product = {
      id: Date.now(),
      name: name
    };

    products.push(product);

    return product;
  }

  list(){
    return products;
  }

  remove(id){
    const index = products.findIndex(p => p.id === id);

    if(index !== -1){
      products.splice(index, 1);
    }

    return products;
  }
}

export default new ProductService();