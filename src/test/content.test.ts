import { describe,it,expect } from 'vitest';
import { defaultContent } from '@/lib/content-defaults';
import { validateContent } from '@/lib/content-schema';
describe('Managed content rules',()=>{
 it('accepts the existing company, market and worker content',()=>{expect(validateContent(defaultContent).shops).toHaveLength(6);});
 it('rejects a product attached to a missing shop',()=>{expect(()=>validateContent({...defaultContent,products:[{...defaultContent.products[0],shopId:'missing'}]})).toThrow('missing shop');});
 it('rejects duplicate shop identifiers',()=>{expect(()=>validateContent({...defaultContent,shops:[defaultContent.shops[0],defaultContent.shops[0]]})).toThrow('Duplicate shop IDs');});
 it('rejects negative product prices',()=>{expect(()=>validateContent({...defaultContent,products:[{...defaultContent.products[0],price:-1}]})).toThrow();});
 it('allows removing every service and hiding the section',()=>{expect(validateContent({...defaultContent,home:{...defaultContent.home,services:[],showServices:false}}).home.services).toHaveLength(0);});
 it('blocks executable image links',()=>{expect(()=>validateContent({...defaultContent,site:{...defaultContent.site,logo:'javascript:alert(1)'}})).toThrow();});
});
