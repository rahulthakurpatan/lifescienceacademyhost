function render(posts,categories){
 const root="https://lifescienceacademy.org.in",out={},org={"@type":"Organization",name:"Life Science Academy",url:root+"/about/",logo:{"@type":"ImageObject",url:root+"/assets/life-science-academy-logo.webp"}};
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const slugOk=s=>typeof s==="string"&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
 const validDate=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&!Number.isNaN(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
 const url=p=>"/blog/"+p.slug+"/",cat=c=>"/blog/category/"+c+"/",date=d=>d.split("-").reverse().join(" / ");
 const link=(p,t)=>`<a href="${esc(p)}">${esc(t)}</a>`,fmt=p=>p==="/"?"index.html":p.endsWith("/")?p.slice(1)+"index.html":p.slice(1);
 const seen=new Set();for(const c of Object.keys(categories))if(!slugOk(c))throw Error("Invalid category");
 for(const p of posts){if(!slugOk(p.slug)||["category","page"].includes(p.slug)||seen.has(p.slug)||!Object.hasOwn(categories,p.category)||!validDate(p.published)||!validDate(p.updated)||p.updated<p.published||!p.title?.trim()||!p.description?.trim()||!p.body?.trim()||!/^\/assets\/[a-zA-Z0-9._/-]+\.(webp|png|jpe?g|svg)$/.test(p.image)||p.image.includes("..")||!p.imageAlt?.trim())throw Error("Invalid or duplicate post: "+p.slug);if(/<\s*(script|iframe|object|embed|form)\b|\son\w+\s*=|javascript:/i.test(p.body))throw Error("Unsupported article markup: "+p.slug);seen.add(p.slug)}
 posts=[...posts].sort((a,b)=>b.published.localeCompare(a.published)||a.slug.localeCompare(b.slug));
 const active=Object.keys(categories).filter(c=>posts.some(p=>p.category===c));
 const header='<div id="site-header" class="shared-fallback"><a href="/">Life Science Academy</a> · <a href="/blog/">Blog</a> · <a href="/#download">Download App</a></div><script src="/assets/js/header.js"></script>';
 const footer='<div id="site-footer" class="shared-fallback"><a href="/">Home</a> · <a href="/blog/">Blog</a> · <a href="/about/">About</a> · <a href="/editorial-policy/">Editorial Policy</a> · <a href="/contact/">Contact</a> · <a href="/privacy-policy.html">Privacy policy</a></div><script src="/assets/js/footer.js"></script>';
 const crumbs=items=>`<nav class="crumb" aria-label="Breadcrumb">${items.map(([p,t],i)=>i===items.length-1?`<span aria-current="page">${esc(t)}</span>`:link(p,t)).join(" / ")}</nav>`;
 const bcSchema=items=>({"@type":"BreadcrumbList",itemListElement:items.map(([p,t],i)=>({"@type":"ListItem",position:i+1,name:t,item:root+p}))});
 const page=(path,title,desc,body,schemas,opts={})=>`<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="index, follow, max-image-preview:large"><link rel="canonical" href="${root+path}"><meta name="theme-color" content="#082445"><link rel="icon" href="/assets/life-science-academy-logo.webp" type="image/webp"><link rel="stylesheet" href="/assets/css/common.css"><link rel="stylesheet" href="/assets/css/blog.css"><meta property="og:type" content="${opts.article?"article":"website"}"><meta property="og:site_name" content="Life Science Academy"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${root+path}"><meta property="og:image" content="${root+(opts.image||"/assets/life-science-academy-logo.webp")}"><meta name="twitter:card" content="${opts.image?"summary_large_image":"summary"}">${opts.article?`<meta property="article:published_time" content="${opts.article.published}"><meta property="article:modified_time" content="${opts.article.updated}">`:""}<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":schemas}).replace(/</g,"\\u003c")}</script></head><body><a class="skip-link" href="#main">Skip to main content</a>${header}${body}${footer}</body></html>\n`;
 const card=p=>`<article class="post-card"><a href="${url(p)}"><img src="${esc(p.image)}" alt="${esc(p.imageAlt)}" width="${p.imageWidth||1439}" height="${p.imageHeight||810}" loading="lazy" decoding="async"></a><div class="post-card-body"><p class="eyebrow">${link(cat(p.category),categories[p.category])}</p><h2>${link(url(p),p.title)}</h2><p class="meta"><time datetime="${p.published}">${date(p.published)}</time> · Study guide</p><p>${esc(p.description)}</p><a class="read-link" href="${url(p)}">Read study guide →</a></div></article>`;
 const nav=`<nav class="topic-nav" aria-label="Blog categories">${link("/blog/","All guides")}${active.map(c=>link(cat(c),categories[c])).join("")}</nav>`;
 const size=12;
 function listing(base,label,desc,items,category){
   const total=Math.max(1,Math.ceil(items.length/size)),pathFor=n=>n===1?base:base+"page/"+n+"/";
   for(let n=1;n<=total;n++){const path=pathFor(n),slice=items.slice((n-1)*size,n*size),bc=[["/","Home"],["/blog/","Blog"]];if(category)bc.push([base,label]);if(n>1)bc.push([path,"Page "+n]);
   const pager=total>1?`<nav class="topic-nav" aria-label="Pagination">${n>1?link(pathFor(n-1),"Previous"):""}<span>Page ${n} of ${total}</span>${n<total?link(pathFor(n+1),"Next"):""}</nav>`:"";
   out[fmt(path)]=page(path,label+(n>1?" – Page "+n:"")+" | Life Science Academy",desc+(n>1?" Page "+n+".":""),`<main class="blog-main" id="main">${crumbs(bc)}<div class="blog-intro"><p class="eyebrow">Life Science Academy Blog</p><h1>${esc(category?label:"Study smarter. Understand science deeply.")}${n>1?" – Page "+n:""}</h1><p>${esc(desc)}</p></div>${nav}<div class="blog-grid">${slice.map(card).join("")}</div>${pager}</main>`,[{"@type":"CollectionPage",name:label,url:root+path,mainEntity:{"@type":"ItemList",itemListElement:slice.map((p,i)=>({"@type":"ListItem",position:(n-1)*size+i+1,url:root+url(p)}))}},bcSchema(bc)]);
   }
 }
 listing("/blog/","CSIR NET & State SET Study Guides","Explore life sciences concept guides, exam preparation, question practice and revision strategies.",posts,false);
 for(const c of active)listing(cat(c),categories[c],"Explore published "+categories[c].toLowerCase()+" study guides from Life Science Academy.",posts.filter(p=>p.category===c),true);
 for(const p of posts){const path=url(p),bc=[["/","Home"],["/blog/","Blog"],[cat(p.category),categories[p.category]],[path,p.title]];
 const related=posts.filter(q=>q.slug!==p.slug).sort((a,b)=>Number(b.category===p.category)-Number(a.category===p.category)).slice(0,3);
 const relatedBlock=related.length?`<aside class="related"><h2>Related study guides</h2><ul>${related.map(q=>`<li>${link(url(q),q.title)}</li>`).join("")}</ul></aside>`:"";
 const wc=p.body.replace(/<[^>]+>/g," ").trim().split(/\s+/).length;
 out[fmt(path)]=page(path,p.title+" | Life Science Academy",p.description,`<main class="blog-main" id="main"><article class="article">${crumbs(bc)}<p class="eyebrow">${link(cat(p.category),categories[p.category])}</p><h1>${esc(p.title)}</h1><p class="meta">By ${link("/about/","Life Science Academy")} · <time datetime="${p.published}">${date(p.published)}</time>${p.updated!==p.published?` · Updated <time datetime="${p.updated}">${date(p.updated)}</time>`:""} · ${Math.max(1,Math.ceil(wc/220))} min read</p>${p.body}<div class="article-cta"><h2>Explore Life Science Academy</h2><p>Explore available Unit 1 study material without signing in. Premium access applies to available premium chapters in the installed app.</p><a href="/#download">Explore the Android app →</a></div>${relatedBlock}<p class="note">Independent educational content. Check our ${link("/editorial-policy/","editorial policy")} or ${link("/contact/","report a correction")}.</p><p>${link("/blog/","← Back to all study guides")}</p></article></main>`,[{"@type":"BlogPosting",headline:p.title,description:p.description,datePublished:p.published,dateModified:p.updated,mainEntityOfPage:root+path,author:org,publisher:org,image:root+p.image,articleSection:categories[p.category],wordCount:wc},bcSchema(bc)],{article:p,image:p.image});
 }
 const info=[
 ["/about/","About Life Science Academy","Learn about the independent educational platform, its purpose and study resources.","<p>Life Science Academy is an independent educational learning platform focused on Life Sciences, Biotechnology and State SET preparation. Our purpose is to make structured scientific study resources accessible and to support independent learning.</p><h2>What we offer</h2><p>The Android app provides available topic-wise notes, illustrations, practice questions and revision resources. Unit 1 is available for exploration without signing in. Content availability depends on the installed release.</p><h2>Who operates the platform?</h2><p>Life Science Academy is operated by Rahul Singh Thakur. Blog articles are attributed to the platform unless a verified individual author is explicitly credited. We do not claim accreditation or affiliation with examination authorities.</p><p>Read our <a href=\"/editorial-policy/\">editorial policy</a> or <a href=\"/contact/\">contact support</a>.</p>"],
 ["/editorial-policy/","Editorial Policy","Our standards for useful science education, sources, accuracy, corrections and transparent authorship.","<p>Our goal is to publish educational guides that help students understand science and prepare independently. This policy sets the standards we aim to apply to new and updated articles; it does not imply that every existing article has undergone independent expert review.</p><h2>Accuracy and sources</h2><p>Scientific claims should be checked against suitable textbooks, primary research or authoritative educational sources. Exam-specific dates, eligibility and rules should be checked against official notices. References should be included when material claims require them.</p><h2>Authorship and review</h2><p>Articles identify the responsible platform or a confirmed individual author. AI-assisted drafting may be used; content should be checked for accuracy, clarity and originality before publication. We do not invent credentials, reviewers or testimonials.</p><h2>Corrections and updates</h2><p>Report errors using our <a href=\"/contact/\">contact page</a>. Substantive corrections should be reflected in the article and its updated date; dates should not be changed solely to suggest freshness.</p><h2>Commercial transparency</h2><p>Life Science Academy offers its own Android app. App links are promotional; educational guidance should remain useful independently of purchase. No exam results are guaranteed.</p>"],
 ["/contact/","Contact & Support","Contact Life Science Academy for app installation, membership, privacy or educational content corrections.","<p>For app installation, membership questions and educational content corrections, use the following support channels.</p><h2>WhatsApp support</h2><p><a href=\"https://wa.me/917999145352\" rel=\"noopener noreferrer\">+91 79991 45352</a></p><h2>Email support</h2><p><a href=\"mailto:rahulthakurpatan@gmail.com\">rahulthakurpatan@gmail.com</a></p><p>For account or privacy requests, see our <a href=\"/privacy-policy.html\">privacy policy</a>. Do not send passwords, OTPs, card details or UPI PINs. For article corrections, include the article URL and the specific issue.</p>"]
 ];
 for(const [path,title,desc,body] of info){const bc=[["/","Home"],[path,title]];out[fmt(path)]=page(path,title+" | Life Science Academy",desc,`<main class="blog-main" id="main"><article class="article">${crumbs(bc)}<h1>${esc(title)}</h1>${body}</article></main>`,[{"@type":path==="/about/"?"AboutPage":path==="/contact/"?"ContactPage":"WebPage",name:title,url:root+path,about:org},bcSchema(bc)]);}
 const locs=[["/",null],["/privacy-policy.html",null],...Object.keys(out).filter(x=>x.endsWith("index.html")).sort().map(x=>["/"+x.replace(/index\.html$/,""),posts.find(p=>fmt(url(p))===x)?.updated||null]),["/download/",null],["/units/",null]];
 out["sitemap.xml"]='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+locs.map(([p,d])=>`  <url><loc>${root+p}</loc>${d?`<lastmod>${d}</lastmod>`:""}</url>`).join("\n")+"\n</urlset>\n";
 return out;
}

import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"));
const categories=read("_blog/categories.json");
const posts=fs.readdirSync(path.join(root,"_blog/posts")).filter(x=>x.endsWith(".json")).sort().map(x=>read("_blog/posts/"+x));
for(const p of posts)if(!fs.existsSync(path.join(root,p.image.slice(1))))throw Error("Missing image: "+p.image);
const outputs=render(posts,categories);
// Validate generated page links and metadata before writing anything.
for(const [file,html] of Object.entries(outputs)){
 if(!file.endsWith(".html"))continue;
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
 if(!canonical||!outputs["sitemap.xml"].includes("<loc>"+canonical+"</loc>"))throw Error("Canonical missing from sitemap: "+file);
 if((html.match(/<h1(?:\s[^>]*)?>/gi)||[]).length!==1)throw Error("Expected one H1: "+file);
 const schema=html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
 if(!schema)throw Error("Missing schema: "+file);JSON.parse(schema[1]);
 for(const m of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)){
  const [pathname,anchor]=m[1].split("#");const local=pathname.split("?")[0];if(!local||local.includes(".."))throw Error("Unsafe local link: "+m[1]);
  const target=local.endsWith("/")?local.slice(1)+"index.html":local.slice(1);
  if(!Object.hasOwn(outputs,target)&&!fs.existsSync(path.join(root,target)))throw Error("Broken local link: "+file+" -> "+m[1]);
  if(anchor&&target.endsWith(".html")){const linked=outputs[target]??fs.readFileSync(path.join(root,target),"utf8");if(!linked.includes('id="'+anchor+'"')&&!linked.includes("id='"+anchor+"'"))throw Error("Missing anchor: "+file+" -> "+m[1]);}
 }
 for(const m of html.matchAll(/href="#([^"]+)"/g))if(!html.includes('id="'+m[1]+'"')&&!html.includes("id='"+m[1]+"'"))throw Error("Broken same-page anchor: "+file+" #"+m[1]);
}
const manifest="_blog/generated.json";
outputs[manifest]=JSON.stringify(Object.keys(outputs).sort(),null,2)+"\n";
const prior=fs.existsSync(path.join(root,manifest))?read(manifest):[];
const check=process.argv.includes("--check");
for(const p of prior.filter(p=>!Object.hasOwn(outputs,p))){
 if(!/^blog\/[a-z0-9/-]+index\.html$/.test(p)||p.includes(".."))throw Error("Refusing unsafe stale path: "+p);
 if(check){if(fs.existsSync(path.join(root,p)))throw Error("Stale page: "+p)}else fs.rmSync(path.join(root,p),{force:true});
}
for(const [p,content] of Object.entries(outputs)){
 const file=path.join(root,p);
 if(check){if(!fs.existsSync(file)||fs.readFileSync(file,"utf8")!==content)throw Error("Generated file out of date: "+p)}
 else{fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,content)}
}
console.log((check?"Verified ":"Generated ")+Object.keys(outputs).length+" files from "+posts.length+" posts.");
