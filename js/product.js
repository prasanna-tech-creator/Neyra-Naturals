document.addEventListener("DOMContentLoaded",()=>{
 const main=document.getElementById("mainProductImage");
 document.querySelectorAll("[data-thumb]").forEach(btn=>btn.addEventListener("click",()=>{if(main){main.src=btn.dataset.thumb;document.querySelectorAll("[data-thumb]").forEach(x=>x.classList.remove("active"));btn.classList.add("active")}}));
 if(main)main.addEventListener("click",()=>main.parentElement.classList.toggle("zoom"));
 const select=document.getElementById("variantSelect"),price=document.getElementById("variantPrice"),shipping=document.getElementById("variantShipping"),q=document.getElementById("detailQty");
 let qty=1;
 const cart=getCart(); if(select)select.value=cart.quantity?cart.variant:STORE.defaultVariant;
 function renderVariant(){const v=selectedVariant(select.value);if(price)price.textContent=money(v.pricePaise);if(shipping){shipping.textContent="";shipping.classList.add("hidden")}setCartVariant(select.value)}
 select?.addEventListener("change",renderVariant);renderVariant();
 document.getElementById("qtyMinus")?.addEventListener("click",()=>{qty=Math.max(1,qty-1);q.textContent=qty});
 document.getElementById("qtyPlus")?.addEventListener("click",()=>{qty=Math.min(20,qty+1);q.textContent=qty});
 document.getElementById("detailAdd")?.addEventListener("click",()=>addToCart(qty,select.value));
 document.getElementById("detailBuy")?.addEventListener("click",()=>{addToCart(qty,select.value);location.href="checkout.html"});
 document.getElementById("productWhatsApp")?.addEventListener("click",()=>{const v=selectedVariant(select.value);openWhatsApp(`Hello, I am interested in ${STORE.productName}.\nSelected size: ${v.size}\nQuantity: ${qty}\nProduct price: ${money(v.pricePaise)}${v.shippingPaise==null?"\nShipping: Extra (amount to be confirmed)":""}\nTotal: ${v.shippingPaise===0?money(v.pricePaise*qty):"To be confirmed"}`)});
 const ingredients=document.getElementById("ingredientList");if(ingredients)ingredients.innerHTML=STORE.ingredients.map(x=>`<div class="ingredient">${x}</div>`).join("");
 const benefits=document.getElementById("benefitList");if(benefits)benefits.innerHTML=STORE.benefits.map(x=>`<div class="info-card"><div class="info-icon">✦</div><p>${x}</p></div>`).join("");
});
