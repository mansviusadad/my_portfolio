let images = [
    {
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0DrDZTxSjqrzwpnzrnlGMDIqn7niNtdehawhdgOeXpg&s=10",
        name: "nature"
    },

    {
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9LqM2RI-cBMObJWAjM6YOz7fMH2M5A6liOSVNrPXs2CLo-uZDAVGlkOu4&s=10",
        name: "Mountain"
    },

    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXSDOiuc9UWUCD0nIci1jEJc-IXRmWVu18fPGJ7wLqfA&s=10",
        name: "Lake"
    },

    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJUEyJCJrqkVzu7QSkjFuyCsMmc9LJkzW4DkvoYCBVWw1HzApkjS5FP-8&s=10",
        name: "Forest"
    },

    {
        img: "https://images.pexels.com/photos/14942582/pexels-photo-14942582.jpeg?cs=tinysrgb&dpr=1&w=500  ",
        name: "River"
    },

    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQn94YA2M-_uM19P8IwzMU-levsLMhDOKurNVvpM560_g&s=10",
        name: "WaterFall"
    }

];

let index = 0;

function showImage() {
    document.getElementById("slider").src = images[index].img;
    document.getElementById("name").innerHTML = images[index].name;
}

function nextImage(){
    index++;

    if(index >= images.length){
        index = 0;
    }
    showImage();
}

function prevImage() {
    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    showImage();
}



