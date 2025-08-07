const menu = [
    {
      id: 1,
      title: "Omelette",
      category: "breakfast",
      price: 120.00,
      img: "./menuItems/brocolliomlette.png",
      desc: `Omelette with a side of homemade fries. `,
      rating: "★★★☆☆",
    },
    {
        id: 2,
        title: "shawrma",
        category: "lunch",
      price: 50.00,
      img: "./menuItems/chickentacos.png",
      desc: `Chicken, sun-dried tomatoes, picles, bread with a side of homemade fries and ketchup. `,
      rating: "★★★☆☆",
    },
     {
     id: 3,
        title: "latte",
        category: "drinks",
      price: 15.00,
      img: "./menuItems/drinks/latte.png",
      desc: `Milk, coffee, with a moist chocolate syrup.. `,
      rating: "★★★★☆",
    },
     {
     id: 4,
        title: "white soup",
        category: "lunch",
      price: 75.00,
      img: "./menuItems/chickensoup.png",
      desc: `a cream soup crafted carefully with chicken and love. `,
      rating: "★★★★☆",
    },
     {
     id: 5,
        title: "egg sandwhich",
        category: "breakfast",
      price: 32.50,
      img: "./menuItems/eggflorentinesand.png",
      desc: `egg, bread, lettuce with a nice add of seasme seed. `,
      rating: "★★★★☆",
    },
     {
     id: 6,
        title: "french toast",
        category: "breakfast",
      price: 15.00,
      img: "./menuItems/lotusfrenchtoast.png",
      desc: `french toast with your most liked adds on top. `,
      rating: "★★★★☆",
    },
     {
     id: 7,
        title: "beef and rice",
        category: "lunch",
      price: 180.00,
      img: "./menuItems/mongolianbeef.png",
      desc: `Rice with the luxury of mongolian beef`,
      rating: "★★★★☆",
      
    },
     {
     id: 8,
        title: "Lasagne",
        category: "lunch",
      price: 145.00,
      img: "./menuItems/pennelasagne.png",
      desc: `cheese, penne, tomato sauce. `,
      rating: "★★★★☆",
    },
     {
     id: 9,
        title: "Morocan tea",
        category: "drinks",
      price: 10.00,
      img: "./menuItems/drinks/moroccantea.png",
      desc: `tea and mint`,
      rating: "★★★★☆",
    },
     {
     id: 10,
        title: "water",
        category: "drinks",
      price: 7.00,
      img: "./menuItems/drinks/water.png",
      desc: `luxury liquid with add of its own frozen liquid. `,
      rating: "★★★★☆",
    },
]
const sectionCenter = document.querySelector(".section-center");
const btnContainter = document.querySelector(".btn-container");

window.addEventListener("DOMContentLoaded", function(){
  displayMenuItems(menu);
  displayMenuButtons();
});

function displayMenuButtons(menu) {
  let displayMenu = menu.map (function(item){
    retrun ` 
          <article class="menu-item">
          <img src="${item.img}" alt="${item.title}/>
            <header>
              <h4>${item.title}</h4>
              <h4 class="price">${item.price}</h4>
            </header>
            <p class="item-text">
                ${item.desc}
            </p>
          </div>
        </article>
        `;
  });
  displayMenu = displayMenu.join("");
  sectionCenter.innerHTML = displayMenu;
}

function displayMenuButtons(){
  const categories = menu.reduce(
    function (value , items) {
    if (!value.includes(item.category)){
      value.push(item.category);
    }
    return values;
    },
    ["all"]
  );
  const categoryBtns = categories.map(function (category){
    return `
    <button 
    type="button"
    class="filter-btn"
    data-id=${category}>
    ${category}
 </button>
`;

  })
  .join("");

  btnContainter.innerHTML = categoryBtns;
  const filterBtns = btnContainter.querySelectorAll(".filter-btn");

  filterBtns.forEach(function(btn){
    btn.addEventListener("click", function(e){
     const category = e.currentTarget.dataset.id;
     const menuCategory = menu.filter (function (menuItems){
      if (menuItem.category == category){
        return menuItem;
      }
     });
     if (category == "all"){
      displayMenuItems(menu);
     } else {
       displayMenuItems(menuCategory);
     }
    });
  });
}