const enjoy = document.getElementById('enjoy');
const fudi = document.getElementById('fudi');
const foods = document.getElementById('foods');
const enjoyed = document.getElementById('enjoyed');
const safebtn = document.getElementById('safebtn');
const secure = document.getElementById('secure');
enjoyed.addEventListener('click', function(){
  enjoy.style.display ='block';
  foods.style.display = 'none';
})
fudi.addEventListener('click', function(){
    enjoy.style.display ='none';
     secure.style.display = 'none';
  foods.style.display = 'block';
})
safebtn.addEventListener('click', function(){
  secure.style.display = 'block';
  enjoy.style.display ='none';
  foods.style.display = 'none';
});
/*
const toLogin = document.getElementById('toLogin');
const toRegister = document.getElementById('toRegister');
toLogin.addEventListener('click', function(){
  leronalogin.html.style.display = 'block';
})*/
const darkbtn = document.getElementById('darkbtn');
const dark = document.getElementById('dark');
darkbtn.addEventListener('click', function(){
  dark.style.color ='white';
  dark.style.backgroundColor ='#152036';
  dark.style.display ='flex';
  darkbtn.style.backgroundColor='white';
   darkbtn.style.Color='#152036';
})

