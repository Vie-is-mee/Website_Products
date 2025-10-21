import { fetchApiu } from "./fetch-function.js";
import { Path_category } from "./constant.js";
import { para } from "./variable.js";
import { drawProducts } from "./drawProducts.js";

const cate = document.querySelector("#category");

fetchApiu(Path_category)
.then(data => {
    let htmls = data.map(item => {
        return `
            <div class="category_items" data-category="${item}">
                ${item}
            </div>
        `;
    });
    cate.innerHTML = htmls.join("");

    //click
    const listCategories = document.querySelectorAll(".category_list .category_items");
    console.log(listCategories);

    listCategories.forEach(item => {
        item.addEventListener("click", function() {
            para.category = item.getAttribute("data-category");
            drawProducts();
        });
    });
    //end click
});
