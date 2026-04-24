// Ensure the script waits for the page to load
window.onload = function() {
    let fields = document.querySelector('#job');
    let index = 0;
    let myJobs = ['Developer', 'Game Modifier', 'Freelancer', 'Root Manager'];

    if (!fields) {
        console.error("Could not find an element with id='job'!");
        return;
    }

    setInterval(() => {
        index = (index + 1) % myJobs.length;
        fields.textContent = myJobs[index];
        console.log("Job changed to: " + myJobs[index]);
    }, 4000);
};






//navigation links settings


let nav = document.querySelectorAll('#nav a');

nav.forEach(link => {

    link.addEventListener('click',function() {
        
        nav.forEach(l => {
            l.classList.remove('active')
        })

        this.classList.add('active');

    })

})






let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header #nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY; 
        let offset = sec.offsetTop - 150; 
        let height = sec.offsetHeight; 
        let id = sec.getAttribute('id'); 


        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');

                document.querySelector('header #nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};














const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('#nav');

if (menuIcon) {
    menuIcon.addEventListener('click', () => {
        console.log("Menu icon clicked!"); 
        menuIcon.classList.toggle('fa-xmark');
        navbar.classList.toggle('active');
    });
}


document.querySelectorAll('#nav a').forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('fa-xmark');
        navbar.classList.remove('active');
    });
});