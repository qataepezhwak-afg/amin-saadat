import { copyDefaults } from './copy-defaults';
import { shops, products } from './market';
import { workers } from '@/data/workers';
import logo from '@/assets/as-group-logo.png.asset.json';
import mark from '@/assets/as-group-mark.png.asset.json';
import type { SiteContent } from './content-schema';
export const defaultContent:SiteContent = {
 site:{name:'خدمات لوژستیکی امین سعادت',englishName:'Amin Saadat Logistic Services',logo:logo.url,mark:mark.url,phone:'+93 79 192 2592',email:'aminsaadat2027@gmail.com',address:'چهارراهی شهید، شهرنو، کابل — افغانستان',homeLabel:'خانه',marketLabel:'بازارچه',workersLabel:'کارآگاه'},
 home:{title:'خدمات لوژستیکی امین سعادت',intro:'آدرس مطمئن و محبوب برای تجارت، لوژستیک، ساختمان و سرک‌سازی.',servicesTitle:'خدمات اصلی ما',initiativesTitle:'ابتکارهای امین سعادت',initiativesIntro:'در کنار خدمات اصلی، دو سکوی آنلاین برای مردم افغانستان راه‌اندازی کرده‌ایم.',showServices:true,showInitiatives:true,showContact:true,services:[{title:'تجارت',text:'تهیه، خرید و فروش اجناس و وصل کردن تولیدکننده‌گان با بازار.'},{title:'لوژستیک',text:'انتقال و رساندن اموال به‌صورت مصئون و به‌موقع.'},{title:'ساختمان',text:'اعمار ساختمان‌های رهایشی، تجارتی و عامه از تهداب تا تکمیل.'},{title:'سرک‌سازی',text:'ساخت، قیرریزی و ترمیم سرک‌ها و راه‌های مواصلاتی.'}],marketDescription:'بازار آنلاین که دکان‌ها را با مردم وصل می‌کند و معاملات مالی را با کیف پول شفاف مدیریت می‌کند.',workersDescription:'یک آدرس برای پیدا کردن، استخدام و امتیازدهی کارگران، انجنیران و مدیران.'},copy:copyDefaults,shops,products,workers
};
