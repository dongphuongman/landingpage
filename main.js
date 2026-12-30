(function(){
var btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
function set(open){btn.setAttribute('aria-expanded',open);btn.setAttribute('aria-label',open?'Đóng menu':'Mở menu');menu.classList.toggle('open',open)}
btn.addEventListener('click',function(){set(btn.getAttribute('aria-expanded')!=='true')});
menu.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(!menu.classList.contains('open'))return;
 if(e.key==='Escape'){set(false);btn.focus();return}
 /* Menu đang mở (dưới 960px): Tab từ mục cuối quay về nút menu, không ra phần trang nằm sau. */
 var links=menu.querySelectorAll('a');
 if(e.key==='Tab'&&!e.shiftKey&&document.activeElement===links[links.length-1]&&btn.getClientRects().length){e.preventDefault();btn.focus()}});
var form=document.getElementById('form'),done=document.getElementById('done');
var rules={
'ho-ten':function(v){return v?'':'Bạn chưa nhập tên.'},
'lien-he':function(v){if(!v)return 'Bạn chưa nhập số điện thoại hoặc email.';
 var mail=/^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/.test(v),tel=/^(\+84|84|0)\d{9,10}$/.test(v.replace(/[\s.\-()]/g,''));
 return mail||tel?'':'Bạn kiểm tra lại số điện thoại hoặc email nhé.'},
'nhu-cau':function(v){return v?'':'Bạn chưa nhập nhu cầu.'}};
function check(el){var msg=rules[el.id](el.value.trim()),out=document.getElementById(el.id+'-err');out.textContent=msg;out.hidden=!msg;
 if(msg)el.setAttribute('aria-invalid','true');else el.removeAttribute('aria-invalid');return !msg}
Object.keys(rules).forEach(function(id){var el=document.getElementById(id);el.addEventListener('input',function(){if(el.hasAttribute('aria-invalid'))check(el)})});
form.addEventListener('submit',function(e){e.preventDefault();
 var bad=Object.keys(rules).map(function(id){return document.getElementById(id)}).filter(function(el){return !check(el)});
 if(bad.length){bad[0].focus();return}
 form.reset();form.hidden=true;done.hidden=false;done.querySelector('h3').focus()});
/* Trong HTML nút là type="button" để không tải lại trang (mất nội dung) khi chưa có script này. */
form.querySelector('button').type='submit';
})();
