document.addEventListener('DOMContentLoaded', function() {
    const carousel = document.querySelector('.carousel');
    let index = 0;
    const images = carousel.querySelectorAll('img');

    function showNextImage() {
        images[index].style.transform = `translateX(-${index * 100}%)`;
        index = (index + 1) % images.length;
        setTimeout(showNextImage, 3000); 
    }

    showNextImage();
    const searchBox = document.querySelector('.search-box input');
    searchBox.addEventListener('input', function() {
        const query = this.value.toLowerCase();
        console.log(`Search query: ${query}`);
  
    });
});
