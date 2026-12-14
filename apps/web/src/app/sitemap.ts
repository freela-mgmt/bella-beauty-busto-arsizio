export const dynamic='force-static';
import type{MetadataRoute}from'next';import{basePath,siteUrl}from'../lib/content';export default function sitemap():MetadataRoute.Sitemap{return[{url:siteUrl+basePath+'/'}]}
