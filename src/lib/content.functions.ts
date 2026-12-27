import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { contentSchema, documentKeys, type SiteContent } from './content-schema';
import { defaultContent } from './content-defaults';
export const getContent = createServerFn({method:'GET'}).handler(async()=>{
 const {publicContentClient}=await import('./content.server');
 const {data,error}=await publicContentClient().from('content_documents').select('id,content,revision,updated_at');
 if(error)throw new Error('Site content could not be loaded. Please retry.');
 const content={...defaultContent};const revisions:Record<string,number>={};
 for(const row of data??[]){if(documentKeys.includes(row.id as typeof documentKeys[number])){Object.assign(content,{[row.id]:row.content});revisions[row.id]=row.revision;}}
 content.copy={...defaultContent.copy,...content.copy};
 return {content:contentSchema.parse(content),revisions};
});
export const getBoardAccess=createServerFn({method:'GET'}).middleware([requireSupabaseAuth]).handler(async({context})=>{
 const {data,error}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(error)throw new Error('Could not check access.');return {admin:data===true};
});
export const saveDocument=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(z.object({key:z.enum(documentKeys),content:z.unknown(),revision:z.number().int().nonnegative()})).handler(async({context,data})=>{
 const {data:admin,error:roleError}=await context.supabase.rpc('has_role',{_user_id:context.userId,_role:'admin'});
 if(roleError||!admin)throw new Error('Administrator access required.');
 const {data:rows,error}=await context.supabase.from('content_documents').select('id,content');if(error)throw new Error('Could not read content.');
 const candidate={...defaultContent};for(const row of rows??[])Object.assign(candidate,{[row.id]:row.content});Object.assign(candidate,{[data.key]:data.content});
 const parsed:SiteContent=contentSchema.parse(candidate);
 const value=JSON.parse(JSON.stringify(parsed[data.key]));
 if(data.revision===0){const {error:e}=await context.supabase.from('content_documents').insert({id:data.key,content:value});if(e)throw new Error('Content changed. Reload before saving.');}
 else {const {data:saved,error:e}=await context.supabase.from('content_documents').update({content:value}).eq('id',data.key).eq('revision',data.revision).select('id');if(e)throw new Error('Could not save content.');if(!saved?.length)throw new Error('Someone else changed this content. Reload before saving.');}
 return {ok:true};
});
