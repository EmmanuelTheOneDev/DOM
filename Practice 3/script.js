

const accordion = document.getElementsByClassName('content-container');

for(index = 0; index < accordion .length; index++){
    accordion[1].addEventListener('click', ()=>{

        this.classList.toggle('active')
    })
}