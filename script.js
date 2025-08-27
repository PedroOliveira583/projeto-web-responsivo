const petImage = document.getElementById("petImage");

async function getCat() {
  const response = await fetch("https://api.thecatapi.com/v1/images/search");
  const data = await response.json();
  petImage.src = data[0].url;
}

async function getDog() {
  const response = await fetch("https://dog.ceo/api/breeds/image/random");
  const data = await response.json();
  petImage.src = data.message;
}
