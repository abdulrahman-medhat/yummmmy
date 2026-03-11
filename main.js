let row = document.getElementById('row');
let secDetals = document.getElementById('secDetals');
let pagemeals = document.getElementById('pagemeals');
let Searntch = document.getElementById('Search');
let inputs = document.getElementById('inputs');
let categories = document.getElementById('categories');
let CategoriesLink = document.getElementById('CategoriesLink');
let secCategories = document.getElementById('secCategories');
let secArea = document.getElementById('secArea');
let areaLink = document.getElementById('areaLink');
let rowarea = document.getElementById('Rowarea');
let ingredientsLink = document.getElementById('ingredientsLink');
let RowIngredient = document.getElementById('RowIngredient');
let secingredient = document.getElementById('secingredient');
let searchName = document.getElementById('searchName');
let searchrow = document.getElementById('searchrow');
let searchLetter = document.getElementById('searchLetter');




let allMeals = []




async function getallmeals() {

    try {
        let response = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');
        let data = await response.json();
        allMeals = data.meals;
        allMeals.forEach(meal => {
            if (meal.strMeal && meal.strMealThumb) {
                row.innerHTML += ` <div class="col-lg-3 col-sm-12 ">
                        <div class="ineer  position-relative">
                            <img src="${meal.strMealThumb}" alt="">

                            <div   class="caption">
                                <h1>${meal.strMeal}</h1>
                            </div>
                        </div>
                    </div>
                   `
            }
        });

    }
    catch (error) {
        console.log('Error:', error);
    }


}

getallmeals();



function showDetails(mealname) {



    let details = allMeals.find(meal => meal.strMeal === mealname)

    secDetals.classList.remove("d-none");


    secDetals.innerHTML = `          <div class="container ">
                <div class="row align-items-center">
                    <div class="col-3">
                        <div  class="innner">
                            <img src="${details.strMealThumb}" alt="">
                            <h1 class="text-white" >${details.strMeal}</h1>
                        </div>

                    </div>

                    <div class="col-9">
                        
                        <div class="text-white" >
                            <h1>Instructions</h1>
                            <p>${details.strInstructions}</p>
                            <h3>Area : ${details.strArea}</h3>
                            <h3>Category : ${details.strCategory}</h3>
                            <h3>Recipes : </h3>
                            <div class=" details d-flex gap-3">
                                <span>${details.strMeasure1}</span>
                                <span>${details.strMeasure2}</span>
                                <span>${details.strMeasure3}</span>
                            
                            </div>
                            <h3>Tags:</h3>
                            <div class=" links d-flex gap-3">
                                <span class="bg-secondary" > <a  class="text-black text-decoration-none" href="${details.strSource}">Source</a></span>
                                <span class="bg-danger"> <a  class="text-black text-decoration-none" href="${details.strYoutube}">Youtube</a></span>
                            </div>
                        

                            
                        </div>
                    </div>
                   
                </div>
                <div class="text-center mt-3">

                    <button id="back" class="btn  btn-danger text-dark">Back</button>
                </div>
            </div>
`

}


async function getcategories() {

    try {
        let categoriesresponse = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
        let dataCategories = await categoriesresponse.json();
        let allcategories = dataCategories.categories;


        allcategories.forEach(categorie => {


            categories.innerHTML += ` <div class="col-lg-3 col-sm-12 ">
                        <div class="ineer  position-relative">
                            <img src="${categorie.strCategoryThumb}" alt="">

                            <div id="captionDescription" class="captionDescription">
                                <h1>${categorie.strCategory}</h1>
                                <p>${categorie.strCategoryDescription} </P>
                            </div>
                        </div>
                    </div>
                   `


        })



    }
    catch (error) {
        console.log('Error:', error);
    }


}
getcategories()







async function getAllArea() {

    try {
        let areaResponse = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list')
        let areaData = await areaResponse.json()
        let allDataArea = areaData.meals

        allDataArea.forEach(nameArea => {
            rowarea.innerHTML += `
    <div class="col-lg-3">
        <div class="text-center my-5 area-item" data-area="${nameArea.strArea}">
            <span><i class="fa-solid fa-house-laptop fa-2xl" style="color: #fafafa; font-size: 100px;"></i></span>
            <h1 class="text-light p-5">${nameArea.strArea}</h1>
        </div>
    </div>`;
        })


    }

    catch (error) {
        console.log('Error:', error);
    }



}
getAllArea()



searchLetter.addEventListener('input', async () => {
    let letterResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${searchLetter.value}`);
    let letterData = await letterResponse.json();
    let letterMeals = letterData.meals || [];
    searchrow.innerHTML = "";
    letterMeals.forEach(meal => {
        searchrow.innerHTML += `
        <div class="col-lg-3 col-sm-12">
            <div class="ineer position-relative" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" alt="">
                <div class="caption">
                    <h1>${meal.strMeal}</h1>
                </div>
            </div>
        </div>`;
    });
    document.getElementById('secsearch').classList.remove('d-none');
    pagemeals.classList.add('d-none');
})

searchName.addEventListener('input', async () => {
    let searchResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchName.value}`);
    let searchData = await searchResponse.json();
    let searchMeals = searchData.meals || [];
    searchrow.innerHTML = "";
    searchMeals.forEach(meal => {
        searchrow.innerHTML += `
        <div class="col-lg-3 col-sm-12">
            <div class="ineer position-relative" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" alt="">
                <div class="caption">
                    <h1>${meal.strMeal}</h1>
                </div>
            </div>
        </div>`;
    });
    document.getElementById('secsearch').classList.remove('d-none');
    pagemeals.classList.add('d-none');
})






rowarea.addEventListener("click", async (e) => {
    let clicked = e.target.closest(".area-item");
    if (clicked) {
        let areaName = clicked.dataset.area;

        let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`);
        let data = await response.json();
        let meals = data.meals.slice(0, 20);
        row.innerHTML = "";
        meals.forEach(meal => {
            row.innerHTML += `
            <div class="col-lg-3 col-sm-12">
                <div class="ineer position-relative" data-id="${meal.idMeal}">
                    <img src="${meal.strMealThumb}" alt="">
                    <div class="caption">
                        <h1>${meal.strMeal}</h1>
                    </div>
                </div>
            </div>`;
        });
        pagemeals.classList.remove("d-none");
        secCategories.classList.add("d-none");
        secDetals.classList.add("d-none");
        secArea.classList.add("d-none");
    }
});


ingredientsLink.addEventListener('click', async (e) => {

    try {
        let ingrediesResponse = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list');
        let ingrediesData = await ingrediesResponse.json();
        let allIngredies = ingrediesData.meals;
        RowIngredient.classList.remove('d-none');
        pagemeals.classList.add('d-none');
        inputs.classList.add('d-none');
        secCategories.classList.add('d-none');
        secArea.classList.add('d-none');
        secDetals.classList.add('d-none');
        allIngredies.slice(0, 20).forEach(nameingredies => {
            let shortText = nameingredies.strDescription
                ? nameingredies.strDescription.split(" ").slice(0, 20).join(" ")
                : "No Description";

            RowIngredient.innerHTML +=

                ` <div class="col-lg-3 col-sm-12 ">
                        <div class="ineer  position-relative">
                            <img src="${nameingredies.strThumb}" alt="">

                            <div   class="caption">
                                <p>${shortText}</p>
                            </div>
                        </div>
                    </div>
                   `
        })


    }
    catch (error) {
        console.log('Error:', error);
    }
})








row.addEventListener("click", (e) => {
    let clickCaption = e.target.closest('.caption');



    if (clickCaption) {

        let mealname = clickCaption.querySelector("h1").innerHTML;

        showDetails(mealname)

        pagemeals.classList.add("d-none")



    }
});


secDetals.addEventListener("click", (e) => {
    if (e.target.id === "back") {

        pagemeals.classList.remove('d-none')
        secDetals.classList.add('d-none')
        secDetals.classList.add("d-none");

    }

})



Search.addEventListener("click", (e) => {
    pagemeals.classList.add('d-none')
    inputs.classList.remove('d-none')
    secCategories.classList.add("d-none")
    secArea.classList.add("d-none")
    secDetals.classList.add("d-none");
    secingredient.classList.add("d-none");

})



CategoriesLink.addEventListener("click", (e) => {
    pagemeals.classList.add('d-none')
    inputs.classList.add('d-none')
    secCategories.classList.remove("d-none")
    secDetals.classList.add("d-none");

})



areaLink.addEventListener("click", (e) => {
    pagemeals.classList.add('d-none')
    inputs.classList.add('d-none')
    secCategories.classList.add("d-none")
    secArea.classList.remove("d-none")
    secDetals.classList.add("d-none");


})