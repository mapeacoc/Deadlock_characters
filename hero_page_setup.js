/** @format */


  const createHeroes = (index) => {
    console.log(characters[index].name);
    $(".care").eq(index).text(characters[index].name);
  };
  
  
  const showInformation = () => {
    setUpBoxes();
    // Display character names
    jQuery.each($(".box"), createHeroes);
  
    // When Mousing over a hero, the abilites are shown
    $(".box").on("mouseover", function () {
      let indexOfHeroes = $(".box").index(this);
  
      $(this).find("p.care").text(characters[indexOfHeroes].abilities);
    });
  
    // When the ability text is clicked, it'll show the current winrate of the character
    $(".box").on("click", function () {
      let indexOfHeroes = $(".box").index(this);
  
      $(this)
        .find("p.care")
        .text(
          characters[indexOfHeroes].winrate
        );
    });
  
    // When the mouse leaves the box, the hero's name is displayed again
    $(".box").on("mouseout", function () {
      let indexOfHeroes = $(".box").index(this);
  
      $(this).find("p.care").text(characters[indexOfHeroes].name);
    });
  };
  
// Creates the boxes, looks for, and places the images of the characters
// The search is looking for lowercase names png for each character
const setUpBoxes = ()=> {
    let wrapperRef = $('.wrapper');
    characters.forEach((hero)=>{
        let boxMarkup= ` <div class="box">
        <img class="hero_pic" src="./images/${hero.name.toLowerCase()}.png" />
        <p class="care"></p>
      </div>`;
      wrapperRef.append(boxMarkup);
    }
    );
}


  $(document).ready(showInformation);
  