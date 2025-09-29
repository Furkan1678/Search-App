const formWrapper = document.querySelector(".form-wrapper");
const form = document.querySelector("#form");
const searchInput = document.querySelector("#searchInput");
const buttonWrapper = document.querySelector(".button-wrapper")
const searchButton = document.querySelectorAll("#searchButton")[0];
const clearButton = document.querySelectorAll("#clearButton")[0];
const imagelistWrapper = document.querySelector(".imagelist-wrapper");

runEventListener()

function runEventListener() {
form.addEventListener("submit", search)
clearButton.addEventListener("click",clear)
}

function clear(){
 searchInput.value="";
 Array.from(imagelistWrapper.children).forEach((child)=>{
    child.remove()
 })
}

function search(e){

    const value = searchInput.value.trim()
    fetch(`https://api.unsplash.com/search/photos?query=${value}`,{
        method : "GET",
        headers: {
            Authorization: "Client-ID MM-iEFuzySJqBxBODI_2dJk8WcJocv-PFC4uDZlMnvs"
        }
    })
    .then((res)=>res.json())
    .then((data)=>{
       Array.from(data.results).forEach((image)=>{
        // console.log(image.urls.small)
        addImageToUI(image.urls.small)
       })
    })
    .catch((err)=>console.log(err));

e.preventDefault();
}

function addImageToUI(url){
const div = document.createElement("div");
div.className="card";

 const img = document.createElement("img");  
 img.setAttribute("src",url)
 img.height='400';
 img.width='400';
div.append(img)
imagelistWrapper.append(div)
}

