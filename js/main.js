document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll("[data-add-cart]").forEach(b=>b.addEventListener("click",()=>addToCart(1)));
  document.querySelectorAll("[data-buy-now]").forEach(b=>b.addEventListener("click",()=>{addToCart(1);location.href="checkout.html"}));
  const list=document.getElementById("reviewList"),form=document.getElementById("reviewForm");
  const read=()=>{try{return JSON.parse(localStorage.getItem("neyra_reviews")||"[]")}catch{return []}};
  function render(){if(!list)return;const reviews=read();list.innerHTML=reviews.length?reviews.map(r=>`<article class="review"><div class="rating">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div><strong>${escapeHtml(r.title)}</strong><p>${escapeHtml(r.body)}</p><small class="muted">— ${escapeHtml(r.name)} · Demo review stored in this browser</small></article>`).join(""):`<p class="muted">No customer reviews yet. Be the first to share your experience.</p>`;const avg=reviews.length?(reviews.reduce((a,b)=>a+b.rating,0)/reviews.length).toFixed(1):"—";document.querySelectorAll("[data-rating-average]").forEach(e=>e.textContent=avg);document.querySelectorAll("[data-review-count]").forEach(e=>e.textContent=reviews.length)}
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  if(form){form.addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(form);const r={name:fd.get("name").trim(),rating:Number(fd.get("rating")),title:fd.get("title").trim(),body:fd.get("body").trim()};if(!r.name||!r.title||!r.body||r.rating<1||r.rating>5)return;const reviews=read();reviews.unshift(r);localStorage.setItem("neyra_reviews",JSON.stringify(reviews.slice(0,50)));form.reset();render();toast("Your demo review has been saved in this browser.")})}
  render();
});
