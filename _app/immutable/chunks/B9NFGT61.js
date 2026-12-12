import{E as e,K as t,N as n,Q as r,R as i,V as a,Z as o,et as s,g as c,h as l,j as u,q as d,rt as f,t as p}from"./C461YN-N.js";var m=e=>e;function h(e,{delay:t=0,duration:n=400,easing:r=m}={}){let i=+getComputedStyle(e).opacity;return{delay:t,duration:n,easing:r,css:e=>`opacity: ${e*i}`}}var g=n(`<div><div><div class="
                absolute bg-black w-full h-full backface-hidden
                top-0 left-0 right-0 bottom-0
            "><!></div> <div class="
                absolute bg-black w-full h-full rotate-y-180 backface-hidden
                top-0 left-0 right-0 bottom-0
            "><!></div></div></div>`);function _(n,m){r(m,!0);let h=p(m,`class`,3,``),_=p(m,`autoflip`,3,!0),v=p(m,`flipped`,15,!1);d(()=>{_()&&setTimeout(()=>{v(!0)},Math.floor(Math.random()*976+25))});var y=g(),b=i(y),x=i(b),S=i(x);e(S,()=>m.bside??s),f(x);var C=a(x,2),w=i(C);e(w,()=>m.children??s),f(C),f(b),f(y),t(()=>{c(y,1,`
        relative perspective-distant overflow-visible
        ${h()??``}
    `),l(y,m.style),c(b,1,`
            absolute w-full h-full transition-transform duration-500 transform-3d
            ${v()?`rotate-y-180`:``}
        `)}),u(n,y),o()}export{h as n,_ as t};