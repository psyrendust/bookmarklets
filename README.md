# My collection of bookmarklets

<!-- Do not edit below this line -->

## Copy GitHub PR

Creates a link to a GitHub PR (or a bulleted list of selected PRs on a pull requests list page) that you can paste in an application like Slack.

On a single PR page, the link is in the following format:

```handlebars
:pr: <a href="{{url-to-pr}}">PR #{{pr-number}} - {{pr-title}}</a>
```

On a pull requests list page (`/pulls`) with one or more PR checkboxes selected, the list is in the following format:

```handlebars
<ul>
  <li>:pr: <a href="{{url-to-pr}}">PR #{{pr-number}} - {{pr-title}}</a></li>
</ul>
```

<details>
  <summary>Usage</summary>

1. Open a GitHub PR page, or select one or more PR checkboxes on a pull requests list page (`/pulls`)
2. Click the bookmarklet
3. The link or bulleted list will be created offscreen
4. The content will be copied to your clipboard
5. A System Notification will let you know that the link was copied
6. The notification will close after 5 seconds
7. Paste the formatted hyperlink or bulleted list in the application of your choice

</details>

### Copy GitHub PR Bookmarklet Link

<details>
<summary>Tip</summary>

> Drag the bookmarklet link to your browsers bookmarks bar.

</details>

<a href='javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,o,n){let a=document.createElement(e);n&&(a.textContent=n),a.style=getDefault(o,"");for(const[e,o]of Object.entries(getDefault(t,{})))a.setAttribute(e,o);return a}function appendPrLink(e,t,o,n){let a=createEl("span",{id:"data-copy-prefix"},void 0,":pr: "),l=createEl("a",{href:t});[createEl("span",{id:"data-copy-pr-node"},void 0,"PR "),o,createEl("span",{id:"data-copy-sep-node"},void 0," - "),n].forEach(e=>l.appendChild(e)),e.appendChild(a),e.appendChild(l)}const debug=!!globalThis.COPY_GITHUB_PR_DEBUG;async function run(){let e=globalThis.location.href,t=document.querySelector("h1.gh-header-title")??document.querySelector("[data-component='PH_Title']"),o=[...document.querySelectorAll("input.js-issues-list-check:checked, input[name='issues[]']:checked")],n=t??document.body,a=document.querySelector("#data-copy"),l=()=>{a&&a.remove()};l(),a=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let i=createEl("div",{id:"data-copy-wrapper"},void 0);if(o.length>0){let e=createEl("ul");o.forEach(t=>{let o=t.closest(".js-issue-row, [id^='issue_']"),n=t.getAttribute("aria-labelledby"),a=(n&&document.getElementById(n))??o?.querySelector("a.js-navigation-open, a[id$='_link'], a[data-hovercard-type='pull_request']");if(!a)return;let l=createEl("li"),i=createEl("span",void 0,void 0,`#${t.value||a.getAttribute("href")?.match(/\/pull\/(\d+)/)?.[1]||""}`),r=createEl("span",void 0,void 0,a.textContent.trim());appendPrLink(l,a.href,i,r),e.appendChild(l)}),i.appendChild(e)}else{if(!t)return;{let[o,n]=t.children;appendPrLink(i,e,n.cloneNode(!0),o.cloneNode(!0))}}n.appendChild(a),a.appendChild(i);let r=globalThis.getSelection(),c=document.createRange();c.selectNodeContents(i),r.removeAllRanges(),r.addRange(c),document.execCommand("copy");let d=new Notification("Copy GitHub PR Complete");setTimeout(()=>{debug||l(),d.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();'>Copy GitHub PR</a>

```js
javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,o,n){let a=document.createElement(e);n&&(a.textContent=n),a.style=getDefault(o,"");for(const[e,o]of Object.entries(getDefault(t,{})))a.setAttribute(e,o);return a}function appendPrLink(e,t,o,n){let a=createEl("span",{id:"data-copy-prefix"},void 0,":pr: "),l=createEl("a",{href:t});[createEl("span",{id:"data-copy-pr-node"},void 0,"PR "),o,createEl("span",{id:"data-copy-sep-node"},void 0," - "),n].forEach(e=>l.appendChild(e)),e.appendChild(a),e.appendChild(l)}const debug=!!globalThis.COPY_GITHUB_PR_DEBUG;async function run(){let e=globalThis.location.href,t=document.querySelector("h1.gh-header-title")??document.querySelector("[data-component='PH_Title']"),o=[...document.querySelectorAll("input.js-issues-list-check:checked, input[name='issues[]']:checked")],n=t??document.body,a=document.querySelector("#data-copy"),l=()=>{a&&a.remove()};l(),a=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let i=createEl("div",{id:"data-copy-wrapper"},void 0);if(o.length>0){let e=createEl("ul");o.forEach(t=>{let o=t.closest(".js-issue-row, [id^='issue_']"),n=t.getAttribute("aria-labelledby"),a=(n&&document.getElementById(n))??o?.querySelector("a.js-navigation-open, a[id$='_link'], a[data-hovercard-type='pull_request']");if(!a)return;let l=createEl("li"),i=createEl("span",void 0,void 0,`#${t.value||a.getAttribute("href")?.match(/\/pull\/(\d+)/)?.[1]||""}`),r=createEl("span",void 0,void 0,a.textContent.trim());appendPrLink(l,a.href,i,r),e.appendChild(l)}),i.appendChild(e)}else{if(!t)return;{let[o,n]=t.children;appendPrLink(i,e,n.cloneNode(!0),o.cloneNode(!0))}}n.appendChild(a),a.appendChild(i);let r=globalThis.getSelection(),c=document.createRange();c.selectNodeContents(i),r.removeAllRanges(),r.addRange(c),document.execCommand("copy");let d=new Notification("Copy GitHub PR Complete");setTimeout(()=>{debug||l(),d.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();
```

---

## Copy PagerDuty Incident

Creates a link to a PagerDuty incident that you can paste in an application
like Slack.

The link is in the following format:

```handlebars
<a href="{{url}}">[#{{incident-number}}] {{incident-title}}</a>
```

<details>
  <summary>Usage</summary>

1. Click the bookmarklet
2. The link will be created offscreen
3. The link will be copied to your clipboard
4. A System Notification will let you know that the link was copied
5. The notification will close after 5 seconds
6. Paste the formatted hyperlink in the application of your choice

</details>

### Copy PagerDuty Incident Bookmarklet Link

<details>
<summary>Tip</summary>

> Drag the bookmarklet link to your browsers bookmarks bar.

</details>

<a href='javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,n,o){let i=document.createElement(e);o&&(i.textContent=o),i.style=getDefault(n,"");for(const[e,n]of Object.entries(getDefault(t,{})))i.setAttribute(e,n);return i}let debug=!1;async function run(){let e=window.location.href,t=document.querySelector("h1[class*='IncidentTitle_incidentTitle']"),n=t.parentElement,o=[...document.querySelectorAll("div[class*='IncidentHeader_headerOverride'] li.breadcrumb-item")].at(-1).textContent.replace(/incident/i,"").trim(),i=document.querySelector("#data-copy"),c=()=>{i&&n.removeChild(i)};c(),i=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let r=createEl("div",void 0,void 0),a=createEl("a",{href:e});a.innerHTML=`${e} [${o}] ${t.textContent}`,n.appendChild(i),i.appendChild(r),r.appendChild(a);var l=window.getSelection(),d=document.createRange();d.selectNodeContents(r),l.removeAllRanges(),l.addRange(d),document.execCommand("copy");let u=new Notification("Copy PagerDuty Incident Complete");setTimeout(()=>{debug||c(),u.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();'>Copy PagerDuty Incident</a>

```js
javascript:(()=>{function getDefault(e,t){return null!=e&&e!==t?e:t}function createEl(e,t,n,o){let i=document.createElement(e);o&&(i.textContent=o),i.style=getDefault(n,"");for(const[e,n]of Object.entries(getDefault(t,{})))i.setAttribute(e,n);return i}let debug=!1;async function run(){let e=window.location.href,t=document.querySelector("h1[class*='IncidentTitle_incidentTitle']"),n=t.parentElement,o=[...document.querySelectorAll("div[class*='IncidentHeader_headerOverride'] li.breadcrumb-item")].at(-1).textContent.replace(/incident/i,"").trim(),i=document.querySelector("#data-copy"),c=()=>{i&&n.removeChild(i)};c(),i=createEl("span",{id:"data-copy"},debug?"opacity: 1; position:absolute; top:100px; left:0":"opacity: 0; position:absolute; top:-1000px; left:0");let r=createEl("div",void 0,void 0),a=createEl("a",{href:e});a.innerHTML=`${e} [${o}] ${t.textContent}`,n.appendChild(i),i.appendChild(r),r.appendChild(a);var l=window.getSelection(),d=document.createRange();d.selectNodeContents(r),l.removeAllRanges(),l.addRange(d),document.execCommand("copy");let u=new Notification("Copy PagerDuty Incident Complete");setTimeout(()=>{debug||c(),u.close()},5e3)}"granted"!==Notification.permission?Notification.requestPermission().then(e=>{"granted"===e&&run().catch(console.error)}):run().catch(console.error);})();
```
