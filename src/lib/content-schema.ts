import { z } from 'zod';
const text = z.string().max(10000);
const image = z.string().max(2000).refine(v => v === '' || v.startsWith('/__l5e/assets-v1/') || /^https:\/\//.test(v), 'Use an HTTPS image URL');
const shop = z.object({id:text.min(1),name:text,city:text,category:text,emoji:text,rating:z.number().min(0).max(5),about:text});
const product = z.object({id:text.min(1),shopId:text.min(1),name:text,price:z.number().nonnegative(),emoji:text});
const worker = z.object({id:z.number().int().positive(),name:text,job:text,level:z.enum(['کارگر','متخصص','مدیر']),city:text,years:z.number().nonnegative(),rating:z.number().min(0).max(5),reviews:z.number().int().nonnegative(),phone:text,bio:text});
const unique = <T extends {id:string|number}>(rows:T[]) => new Set(rows.map(r=>r.id)).size===rows.length;
export const contentSchema = z.object({
 site:z.object({name:text,englishName:text,logo:image,mark:image,phone:text,email:z.union([z.email(),z.literal('')]),address:text,homeLabel:text,marketLabel:text,workersLabel:text}),
 home:z.object({title:text,intro:text,servicesTitle:text,initiativesTitle:text,initiativesIntro:text,showServices:z.boolean(),showInitiatives:z.boolean(),showContact:z.boolean(),services:z.array(z.object({title:text,text:text})).max(100),marketDescription:text,workersDescription:text}),
 copy:z.record(z.string(),text),
 shops:z.array(shop).max(500).refine(unique,'Duplicate shop IDs'),
 products:z.array(product).max(1000).refine(unique,'Duplicate product IDs'),
 workers:z.array(worker).max(500).refine(unique,'Duplicate worker IDs'),
}).superRefine((v,ctx)=>{for(const p of v.products) if(!v.shops.some(s=>s.id===p.shopId)) ctx.addIssue({code:'custom',message:`Product ${p.id} refers to a missing shop`,path:['products']});});
export type SiteContent = z.infer<typeof contentSchema>;
export const documentKeys = ['site','home','copy','shops','products','workers'] as const;
export type DocumentKey = typeof documentKeys[number];
export function validateContent(value:unknown){return contentSchema.parse(value);}
