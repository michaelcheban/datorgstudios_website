import { products, publishedNews, docs } from '../content/products';
const pages=[
 {title:'Datorg Studios',url:'/',description:'Independent software company. Software with a purpose.',category:'Company'},
 {title:'Products',url:'/products',description:'Explore software from Datorg Studios.',category:'Products'},
 {title:'About',url:'/about',description:'Our approach to useful software.',category:'Company'},
 {title:'Downloads',url:'/downloads',description:'Product availability and download information.',category:'Downloads'},
 {title:'Support',url:'/support',description:'Product help and support.',category:'Support'},
 {title:'Documentation',url:'/support/docs',description:'Verified product support documentation.',category:'Documentation'},
 {title:'Contact support',url:'/support/contact',description:'Support contact availability and form status.',category:'Support'},
 {title:'Security reporting',url:'/support/security',description:'Responsible vulnerability disclosure.',category:'Security'},
 {title:'News',url:'/news',description:'Company and product announcements.',category:'News'},
 {title:'Privacy policy',url:'/privacy',description:'Privacy information for the website.',category:'Legal'},
 {title:'Terms of use',url:'/terms',description:'Website terms of use.',category:'Legal'},
 ...products.flatMap(p=>[
  {title:p.name,url:`/${p.slug}`,description:p.description,category:'Product'},
  {title:`${p.name} support`,url:`/support/${p.slug}`,description:`Support information for ${p.name}.`,category:'Support'},
  {title:`${p.name} availability`,url:`/${p.slug}/download`,description:`${p.name} is ${p.status.toLowerCase()}.`,category:'Downloads'},
  {title:`${p.name} documentation`,url:`/${p.slug}/docs`,description:`Documentation status for ${p.name}.`,category:'Documentation'}
 ]),
 ...docs.map(d=>({title:d.title,url:`/support/docs/${d.product}/${d.slug}`,description:`${d.category} ${d.body}`,category:'Documentation'})),
 ...publishedNews.map(n=>({title:n.title,url:`/news/${n.slug}`,description:n.summary,category:'News'}))
];
export const GET=()=>new Response(JSON.stringify(pages),{headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'public, max-age=300'}});
