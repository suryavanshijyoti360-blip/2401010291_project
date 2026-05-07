const searchBox = document.getElementById("searchBox");

if(searchBox){
  searchBox.addEventListener("keyup", function(){
    let filter = searchBox.value.toLowerCase();
    let items = document.querySelectorAll(".food-card");

    items.forEach(item => {
      let text = item.innerText.toLowerCase();
      item.style.display = text.includes(filter) ? "block" : "none";
    });
  });
}
