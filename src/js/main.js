const charactersContainer = document.getElementById("characters-container");
fetch("https://rickandmortyapi.com/api/character")
.then(response => {
  if (!response.ok) {throw new Error (`HTTP error! status: ${response.status}`);
  }
  return response.json();
})
.then(data => {
data.results.forEach(character => {
const card = document.createElement("div");
charactersContainer.appendChild(card);
card.className = "card";
const heading = document.createElement("h2");
heading.textContent = character.name;
card.appendChild(heading);

const status = document.createElement("p");
status.textContent = character.status;
card.appendChild(status);

const species = document.createElement("p");
species.textContent = character.species;
card.appendChild(species);

const image = document.createElement("img");
image.src = character.image;
card.appendChild(image);

card.innerHTML = `
<img src="${character.image}" alt="${character.name}" class="character-image">
<p class="character-detail"><span class="attribute">Name :</span> ${character.name}</p>
<p class="character-detail"><span class="attribute">Status: </span> ${character.status}</p>
<p class="character-detail"><span class="attribute">Species: </span> ${character.species}</p>
`;

});
})
.catch(error => {
  console.error("There was a problem with the fetch operation:");
});