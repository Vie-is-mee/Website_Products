import { fetchApiu } from "./fetch-function.js";
import { Path_products } from "./constant.js";
import { para } from "./variable.js";

const pro = document.querySelector("#products");


export const drawProducts = () => {
    const base = `${Path_products}`;
    const api = para.category
        ? `${base}/category/${para.category}?limit=${para.limit}&skip=${para.skip}`
        : `${base}/search?q=${para.q}&sortBy=${para.sort}&order=${para.order}&limit=${para.limit}&skip=${para.skip}`;

    fetchApiu(api)
    .then(data => {
        let htmls = data.products.map(item => {
            return `
                <div class="products_item">
                    <div class="products_image">
                        <img src="${item.thumbnail}" alt="${item.title}"/>
                        <div class="products_discount">
                        ${item.discountPercentage}%</div>
                    </div>
                    <div class="products_content">
                        <div class="products_title">${item.title}</div>
                        <div class="products_meta">
                            <div class="products_price">${item.price}$</div>
                            <div class="products_stock">Con lai: ${item.stock} sp</div>
                        </div>
                    </div>
                </div>
            `;
        });

        pro.innerHTML = htmls.join("");
    });
}