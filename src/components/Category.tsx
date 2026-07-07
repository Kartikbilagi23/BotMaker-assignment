import { categories } from "../data/category";
import CategoryCard from "./CategoryCard";

const Category = () => {
  return (
    <div>
        <h2>Categories</h2>
        <div className="flex justify-between">
            {categories.map((item)=>(
                <CategoryCard id={item.id} {...item}/>
            ))}
        </div>
    </div>
  )
}

export default Category