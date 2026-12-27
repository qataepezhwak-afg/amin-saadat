import { createContext, useContext, type ReactNode } from 'react';
import { queryOptions } from '@tanstack/react-query';
import { getContent } from './content.functions';
import { defaultContent } from './content-defaults';
import type { SiteContent } from './content-schema';
export const contentOptions=()=>queryOptions({queryKey:['site-content'],queryFn:()=>getContent(),staleTime:0});
const Content=createContext<SiteContent>(defaultContent);
export function ContentProvider({content,children}:{content:SiteContent;children:ReactNode}){return <Content.Provider value={content}>{children}</Content.Provider>}
export const useContent=()=>useContext(Content);
export const useCopy=()=>{const {copy}=useContent();return (text:string)=>copy[text]??text;};
