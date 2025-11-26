document.addEventListener('DOMContentLoaded',()=>{
 const form=document.querySelector('.buy-form');
 if(form){
   form.addEventListener('submit', e=>{
     e.preventDefault();
     alert('Thank you! Your order has been received.');
   });
 }
});

