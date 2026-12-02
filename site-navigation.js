/* Shared navigation markup. Runs before page and theme controllers. */
(()=>{
 const host=document.querySelector('header[data-site-navigation]');
 if(!host)return;
 const page=host.dataset.siteNavigation;
 const home=page==='home';
 const brand="<a class=\"brand\" href=\"#home\" aria-label=\"Des Wade home\">des<span>.</span></a>";
 const theme="<button type=\"button\" class=\"theme-toggle\" data-theme-toggle aria-label=\"Switch to light experience\"><span class=\"theme-icon\" aria-hidden=\"true\">☼</span><span class=\"theme-label\">Light mode</span></button>";
 const selected="<a class=\"plain-link site-nav-link\" href=\"#work\">Selected work</a>";
 const resume="<a class=\"resume-pill site-nav-pill\" href=\"resume.html\"><span class=\"control-label\">Résumé</span> <svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\"><path d=\"M8 16 17 7M10 7h7v7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg></a>";
 const back="<a class=\"site-nav-pill site-nav-back\" href=\"index.html#home\" aria-label=\"Back to portfolio\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" aria-hidden=\"true\"><path d=\"M16 7 7 16M7 9v7h7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><span class=\"nav-back-long control-label\">Back to portfolio</span><span class=\"nav-back-short control-label\">Portfolio</span></a>";
 const universeHome="<button type=\"button\" class=\"mode site-nav-universe\" id=\"open-universe\" aria-controls=\"universe\" aria-expanded=\"false\"><span class=\"site-sparkle\" aria-hidden=\"true\">✧</span><span class=\"control-label\">Universe</span></button>";
 const universeOther="<a class=\"site-nav-universe\" href=\"index.html?universe=1\"><span class=\"site-sparkle\" aria-hidden=\"true\">✧</span><span class=\"control-label\">Universe</span></a>";
 host.innerHTML=(home?brand:brand.replace('href="#home"','href="index.html"'))+
   '<nav class="site-header-actions'+(home?' head-actions':'')+'" aria-label="Portfolio navigation">'+
   theme+(home?selected:back)+(page==='resume'?'':resume)+(home?universeHome:universeOther)+'</nav>';
})();
