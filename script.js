const _x=['Laptop','Phone','Headphones'];
const products=[
{id:1,name:_x[0],price:999,image:'https://via.placeholder.com/200?text=Laptop'},
{id:2,name:_x[1],price:599,image:'https://via.placeholder.com/200?text=Phone'},
{id:3,name:_x[2],price:199,image:'https://via.placeholder.com/200?text=Headphones'}
];

let cart=[],count=0,total=0;

const list=document.getElementById('product-list');
products.forEach(p=>{
 let d=document.createElement('div');
 d.className='product';
 d.innerHTML=`<img src="${p.image}"><h3>${p.name}</h3><p>$${p.price}</p>
 <button onclick="add(${p.id})">Add to Cart</button>`;
 list.appendChild(d);
});

function add(i){
 let p=products.find(x=>x.id===i);
 cart.push(p);count++;total+=p.price;update();
}
function update(){
 document.getElementById('cart-count').innerText=count;
 document.getElementById('cart-items').innerHTML=cart.map(x=>`<p>${x.name} - $${x.price}</p>`).join('');
 document.getElementById('cart-total').innerText=total;
}

document.querySelector('a[href="#cart"]').onclick=()=>show('cart');
document.querySelector('a[href="#products"]').onclick=()=>show('products');
document.querySelector('a[href="#login"]').onclick=()=>show('login');

function show(id){
 ['products','cart','login'].forEach(x=>document.getElementById(x).style.display='none');
 document.getElementById(id).style.display='block';
}

document.getElementById('login-form').onsubmit=e=>{e.preventDefault();alert('Logged in (demo)');};
document.getElementById('checkout-btn').onclick=()=>{alert('Total $'+total);cart=[];count=0;total=0;update();};
