/* Shared navigation markup. Runs before page and theme controllers. */
(()=>{
 const host=document.querySelector('header[data-site-navigation]');
 if(!host)return;
 const page=host.dataset.siteNavigation;
 const home=page==='home';
 const brand="<a class=\"brand\" href=\"#home\" aria-label=\"Des Wade home\">des<span>.</span></a>";
 const theme="<button type=\"button\" class=\"theme-toggle\" data-theme-toggle aria-label=\"Switch to light experience\"><span class=\"theme-icon\" aria-hidden=\"true\">☼</span><span class=\"theme-label\">Light mode</span></button>";
 const resume="<a class=\"site-nav-text\" href=\"resume.html\"><span class=\"control-label\">Résumé</span></a>";
 const universeHome="<button type=\"button\" class=\"site-nav-text site-universe-control\" id=\"open-universe\" aria-controls=\"universe\" aria-expanded=\"false\"><span class=\"site-sparkle\" aria-hidden=\"true\">✧</span><span class=\"control-label\">Universe</span></button>";
 const universeOther="<a class=\"site-nav-text site-universe-control\" href=\"index.html?universe=1\"><span class=\"site-sparkle\" aria-hidden=\"true\">✧</span><span class=\"control-label\">Universe</span></a>";
 host.innerHTML=(home?brand:brand.replace('href="#home"','href="index.html"'))+
   '<nav class="site-header-actions" aria-label="Portfolio navigation">'+
   resume.replace('href="resume.html"',page==='resume'?'href="resume.html" aria-current="page"':'href="resume.html"')+(home?universeHome:universeOther)+theme+'</nav>';
})();
