import { drawProducts } from "./drawProducts.js";
import { para } from "./variable.js";

drawProducts();


//search
const inputSearch = document.querySelector("#search .input_search");
const buttonSearch = document.querySelector("#search .button_search");

const search = () => {
    para.q = inputSearch.value;
    drawProducts();
}

buttonSearch.addEventListener("click", function() {
    search();
});

inputSearch.addEventListener("keydown", function(e) {
    if(e.key === "Enter"){
        search();
    }
});

inputSearch.addEventListener("keyup", function(e) {
    if(e.key === "Backspace"){
        search();
    }
});
//end search


//filter
const filterChange = document.querySelector("#filter .sap_xep");
filterChange.addEventListener("change", function(e) {
    console.log(e);
    switch(e.target.value){
        case "Mac dinh":
            para.sort = "";
            para.order = "";
            break;
        case "Gia thap den cao":
            para.sort = "price";
            para.order = "asc";
            break;
        case "Gia cao den thap":
            para.sort = "price";
            para.order = "desc";
            break;
        case "Giam gia nhieu":
            para.sort = "discountPercentage";
            para.order = "desc";
            break;
        default:
            break;
    }
    drawProducts();
});
//end filter




//pagination
const pagiPrev = document.querySelector("#paginationPrev");
const pagiNext = document.querySelector("#paginationNext");
const pagiNum = document.querySelector("#paginationNum");

var count = 1;
pagiPrev.addEventListener("click", function() {
    if(para.skip > 0) {
        para.skip -= 10;
        count -= 1;
        pagiNum.innerHTML = count;
        drawProducts();
    }
});

const product = document.querySelector("#products");
pagiNext.addEventListener("click", function() {
    para.skip += 10;
    if(product.innerHTML === ""){
        para.skip -= 10;
    }
    else{
        count += 1;
        pagiNum.innerHTML = count;
        drawProducts();
    }
    console.log(para.skip);
});
//end pagination