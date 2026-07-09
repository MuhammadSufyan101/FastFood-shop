import { useState } from "react";

import ProductListing from "./components/ProductListing";
import CategoryFilter from "./components/CategoryFilter";
import RatingFilter from "./components/RatingFilter";

import { getVisibleProducts } from "./data/product-filter";


function App() {

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedRating, setSelectedRating] = useState(0);


  const onChangeCategoryHandler = (category, isChecked) => {

    if (isChecked) {
      setSelectedCategories([
        ...selectedCategories,
        category
      ]);
    } 
    else {
      setSelectedCategories(
        selectedCategories.filter(c => c !== category)
      );
    }

  };


  const products = getVisibleProducts(
    selectedCategories,
    selectedRating
  );


  return (
    <div className="grid grid-cols-12 gap-2">


      {/* Filters */}
      <div className="col-span-2 border p-3">

        <CategoryFilter
          selectedCategories={selectedCategories}
          onChangeCategoryHandler={onChangeCategoryHandler}
        />


        <div className="mt-6">
          <RatingFilter
            selectedRating={selectedRating}
            onChangeRating={setSelectedRating}
          />
        </div>

      </div>



      {/* Products */}
      <div className="col-span-10">
        <ProductListing products={products} />
      </div>


    </div>
  );
}


export default App;