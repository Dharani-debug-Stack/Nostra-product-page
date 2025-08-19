//top notification
let topNotification=document.querySelector(".notify")
let closeNotify=document.querySelector(".close")
closeNotify.addEventListener("click",function(){
    topNotification.style.display="none"
})

//side nav
let toggle=document.querySelector(".toggle")
let sideNav=document.getElementById("side-Nav")
const closeNavbar=document.querySelector(".closeNav")
toggle.addEventListener("click",function(){
    sideNav.style.right="0"
})
closeNavbar.addEventListener("click",function()
{
    sideNav.style.right="-50%" 
})


// search functionality
  let search = document.getElementById("search");
let photoContainer = document.getElementById("container");
let productList = photoContainer.querySelectorAll(".photo");

search.addEventListener("keyup", function(event) {
  let enteredValue = event.target.value.toUpperCase();

  for (let i = 0; i < productList.length; i++) {
    let productName = productList[i].querySelector("h2").textContent;

    if (!productName.toUpperCase().includes(enteredValue)) {
      productList[i].style.display = "none";
    } else {
      productList[i].style.display = "block";
    }
  }
});

//checkbox
 const checkboxes = document.querySelectorAll(".filter-checkbox");
    const products = document.querySelectorAll(".product-card");

    checkboxes.forEach(cb => {
      cb.addEventListener("change", filterProducts);
    });

    function filterProducts() {
      // collect all selected filters
      let activeFilters = [];
      checkboxes.forEach(cb => {
        if (cb.checked) activeFilters.push(cb.value);
      });

      products.forEach(product => {
        const matches = activeFilters.every(f => product.classList.contains(f));
        if (activeFilters.length === 0 || matches) {
          product.style.display = "block";
        } else {
          product.style.display = "none";
        }
      });
    }


