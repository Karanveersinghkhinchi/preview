'use strict';
const accessId='Harshita';
const accessPassword='Nikhil';
const accessKey='nh2027-access-granted';
const accessScreen=document.querySelector('#access-screen');
const accessForm=document.querySelector('#access-form');
const accessError=document.querySelector('#access-error');
const book=document.querySelector('.book');
const watermark=document.querySelector('#watermark');

function unlock(){
  accessScreen.hidden=true;
  book.inert=false;
  watermark.hidden=false;
  document.documentElement.classList.add('access-granted');
  sessionStorage.setItem(accessKey,'1');
}

if(sessionStorage.getItem(accessKey)==='1'){
  unlock();
}else{
  book.inert=true;
  document.querySelector('#access-id').focus();
}

accessForm.addEventListener('submit',event=>{
  event.preventDefault();
  const form=new FormData(accessForm);
  if(form.get('username')!==accessId || form.get('password')!==accessPassword){
    accessError.hidden=false;
    document.querySelector('#access-password').select();
    return;
  }
  accessError.hidden=true;
  unlock();
});
