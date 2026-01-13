fetch("https://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline")
  .then((response) => {
    if (!response.ok) {
      throw "HTTP ERROR";
    }
    return response.json();
  })
  .then((data) => {
    let mkupDiv = document.getElementById("ftc");

    data.forEach((product) => {
      let mkupName = document.createElement("p");
      mkupName.textContent = product.name;
      mkupDiv.appendChild(mkupName);
    });
  })
  .catch((error) => {
    console.error("Error:", error);
  });

async function mkupBrands() {
  try {
    let response = await fetch(
      "https://makeup-api.herokuapp.com/api/v1/products.json?brand=maybelline"
    );

    if (!response.ok) {
      throw "HTTP ERROR";
    }

    let data = await response.json();

    let brandDiv = document.getElementById("brand");

    let mkupBrand = document.createElement("h1");
    mkupBrand.textContent = data[0].brand;
    brandDiv.appendChild(mkupBrand);
  } catch (error) {
    console.error("Error:", error);
  }
}

mkupBrands();
