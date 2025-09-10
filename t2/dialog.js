const dialogi =document.querySelector('dialog');
const avaa = document.querySelector('#showdialog')
const suljee = document.querySelector('dialog button')


/*tolla saadaan näkyviin se avaa button*/
avaa.addEventListener('click', ()=>{
    dialogi.showModal();
});

/* sulje näppäinttä*/ 
suljee.addEventListener('click', () =>{
    dialogi.close();

});
