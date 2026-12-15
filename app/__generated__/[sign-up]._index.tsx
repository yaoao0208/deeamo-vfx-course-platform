/* eslint-disable */
      /* This is a auto generated file for building the project */ 


      import { Fragment, useState } from "react";
      import { renderText, useResource, useVariableState } from "@webstudio-is/react-sdk/runtime";
      import { Body as Body, Link as Link } from "@webstudio-is/sdk-components-react-router";
import { Image as Image, Input as Input, HtmlEmbed as HtmlEmbed } from "@webstudio-is/sdk-components-react/components";


      export const projectId = "8d817d70-fe68-4e47-9286-c4e62ef8fb8a";

      

      export const projectDomain = "f-deeamo-aebcl";

      export const lastPublished = "2026-12-01T07:35:03.592Z";

      export const siteName = undefined;

      export const breakpoints = [{"id":"TJ6eFo1cbtlYpMWXsjCX7"},{"id":"pNGbHquq0bv8eZVdkw6iP","maxWidth":991},{"id":"k9HvsIq3BfJH9OZ9tpTTb","maxWidth":767},{"id":"SH_ihTIueHzc2GULYwqaD","maxWidth":479}];

      export const favIconAsset: string | undefined =
        undefined;

      // Font assets on current page (can be preloaded)
      export const pageFontAssets: string[] =
        []

      export const pageBackgroundImageAssets: string[] =
        []

      

      const Page = (_props: { system: any; }) => {
return <Body
className={`w-element c104dzh9 c130af8q cos9a9f c1xsfhhm cv3m29a`}>
<div
className={`w-element c1v8oixt c16vjwdh c2ts1bj c104dzh9 cdyn38p cg5ohke c1goqhqp c1g8gk4y c5pn4au c24668m`}>
<Link
href={"/"}
className={`w-element c1md3epk`}>
<Image
src={"/assets/屏幕截图_2026-12-04_140839_-QcRoQwMXJ_if9Nw77YLx.png"}
className={`w-image c4a3yu8`} />
</Link>
<Link
href={"/"}
className={`w-element c1md3epk cdbgpvo czy0c1a`}>
{" 返回课程首页"}
</Link>
</div>
<div
className={`w-element c1mfoa4r c104dzh9 c130af8q cdyn38p cdol3b5 c1pcar0k`}>
<div
className={`w-element c1v8oixt c1rmukhe cuuj7og`}>
<h1
className={`w-element cw602p8 c1ia8ut5 cwewqqu c17756wd`}>
{"学员注册"}
</h1>
<p
className={`w-element c1joagfh c19null6 cwewqqu c1w5p44a`}>
{"姓名"}
</p>
<Input
type={"text"}
placeholder={"你的称呼"}
required={true}
id={"signup-name"}
className={`w-element c1quut3c c1v8oixt ct4xbzc cr5m6x1 coc2i9b c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd c1agjevj c1i1ijba c1hnald5 cnh9jrz c15rfrqp c1b13m1p c12tbtq4 c1ueo53x czrznvr`} />
<p
className={`w-element c1joagfh c19null6 cwewqqu c1w5p44a`}>
{"电子邮箱"}
</p>
<Input
type={"email"}
placeholder={"you@email.com"}
required={true}
id={"signup-email"}
className={`w-element c1quut3c c1v8oixt ct4xbzc cr5m6x1 coc2i9b c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd c1agjevj c1i1ijba c1hnald5 cnh9jrz c15rfrqp c1b13m1p c12tbtq4 c1ueo53x czrznvr`} />
<div
id={"pwd-box"}
className={`w-element c1exvg6x crnyoku`}>
<p
className={`w-element c1joagfh c19null6 cwewqqu c1w5p44a`}>
{"登录密码"}
</p>
<Input
type={"password"}
placeholder={"请输入登录密码"}
required={false}
className={`w-element c1quut3c c1v8oixt ct4xbzc cr5m6x1 coc2i9b c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd c1agjevj c1i1ijba c1hnald5 cnh9jrz c15rfrqp c1b13m1p c12tbtq4 c1ueo53x`} />
</div>
<div
className={`w-element c104dzh9 cdyn38p c1a93ema csgclps c1ltt8ze ci7njpx c159ajcb`}>
<label
className={`w-element c104dzh9 cbecs3 c1a93ema`}>
<Input
type={"checkbox"}
checked={false}
required={false}
id={"signup-agree"}
className={`w-element c1ic634r c1nnmj0c cp3tzuh cdrv0tn c1yon13 c1617c4z c1w5p44a cohk90l c9o3hol cdtok1e`} />
<span
className={`w-element`}>
{"我已阅读并同意 Deeamo 学院的隐私政策与服务条款"}
</span>
</label>
</div>
<p
className={`w-element c1nt8z1c cwewqqu c1w5p44a c1a2rbj6 cj60eag`}>
{"点击注册即表示你同意Deeamo学院的隐私政策与服务条款以及课程平台的隐私政策与服务条款。"}
</p>
<button
id={"signup-submit-btn"}
className={`w-element c1v8oixt c12rkexo c12miwg1 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd cqunxtp csi5j4c c1ic634r c1nnmj0c cdrv0tn cp3tzuh c1rkd655 c1mvicxh c2fvaxk`}>
{"发送验证码   "}
</button>
<p
id={"signup-feedback"}
className={`w-element cwewqqu c1nt8z1c c1exvg6x`} />
<div
className={`w-element c104dzh9 c1m5evrg c1qnxt28 cdyn38p cog6ts0`}>
<p
className={`w-element c1joagfh`}>
{"已有课程账号？"}
</p>
<Link
href={"/student-login"}
className={`w-element c1md3epk c1yg0nqy csi5j4c czy0c1a`}>
{"立即登录"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c1v8oixt cirvmn4 c2ts1bj c104dzh9 cdyn38p c1a93ema c9dlt0w c1qnhd58 c1ser7bi`}>
<p
className={`w-element cs7afq4`}>
{"© Deeamo 2026"}
</p>
</div>
<HtmlEmbed
clientOnly={true}
code={"<style>\n  @keyframes regShake {\n    0%, 100% { transform: translateX(0); }\n    25% { transform: translateX(-6px); }\n    75% { transform: translateX(6px); }\n  }\n  .reg-input-invalid {\n    border-color: #DC2626 !important;\n    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.12) !important;\n    animation: regShake 0.25s ease;\n  }\n  #reg-email-inline-error {\n    color: #DC2626;\n    font-size: 12.5px;\n    font-weight: 500;\n    margin-top: 6px;\n    display: none;\n  }\n  #reg-email-inline-error.is-visible {\n    display: block;\n  }\n</style>\n\n<script>\n  (function () {\n    const DOMAIN_TYPOS = {\n      \"qq.cpm\": \"qq.com\",\n      \"qq.con\": \"qq.com\",\n      \"qq.om\": \"qq.com\",\n      \"qq.cm\": \"qq.com\",\n      \"163.cpm\": \"163.com\",\n      \"163.con\": \"163.com\",\n      \"126.cpm\": \"126.com\",\n      \"126.con\": \"126.com\",\n      \"foxmial.com\": \"foxmail.com\",\n      \"gamil.com\": \"gmail.com\",\n      \"gmial.com\": \"gmail.com\",\n      \"gmail.cpm\": \"gmail.com\",\n      \"gmail.con\": \"gmail.com\",\n      \"outlok.com\": \"outlook.com\",\n      \"outlook.cpm\": \"outlook.com\",\n      \"hotmial.com\": \"hotmail.com\",\n      \"icloud.cpm\": \"icloud.com\"\n    };\n\n    function validateRegEmailStrict(email) {\n      if (!email) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      const strictRegex = /^[a-zA-Z0-9_%+-]+(?:\\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,6}$/;\n      if (!strictRegex.test(email)) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      const [localPart, domainPart] = email.toLowerCase().split(\"@\");\n      if (localPart.length < 2) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      if (DOMAIN_TYPOS[domainPart]) {\n        return {\n          valid: false,\n          msg: `您输入的电子邮箱格式错误（是否想输入 ${localPart}@${DOMAIN_TYPOS[domainPart]}？）`\n        };\n      }\n      const mainDomain = domainPart.split(\".\")[0];\n      if (/^\\d+$/.test(mainDomain) && ![\"163\", \"126\", \"139\", \"189\", \"21cn\"].includes(mainDomain)) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      if (domainPart === \"qq.com\" && /^\\d+$/.test(localPart) && localPart.length < 5) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      return { valid: true };\n    }\n\n    function initRegisterPage() {\n      // 自动识别注册页的邮箱输入框、称呼输入框和“发送验证码/注册”按钮\n      const emailInput =\n        document.getElementById(\"reg-email\") ||\n        document.querySelector('input[type=\"email\"], input[placeholder*=\"email\"], input[placeholder*=\"邮箱\"]');\n\n      const nameInput =\n        document.getElementById(\"reg-name\") ||\n        document.querySelector('input[placeholder*=\"称呼\"], input[placeholder*=\"昵称\"]');\n\n      const submitBtn =\n        document.getElementById(\"reg-submit-btn\") ||\n        Array.from(document.querySelectorAll(\"button, a\")).find((el) =>\n          [\"发送验证码\", \"立即注册\", \"注册\"].includes(el.textContent.trim())\n        );\n\n      if (!emailInput) return;\n\n      function showErr(msg) {\n        emailInput.classList.add(\"reg-input-invalid\");\n        let errEl = document.getElementById(\"reg-email-inline-error\");\n        if (!errEl) {\n          errEl = document.createElement(\"div\");\n          errEl.id = \"reg-email-inline-error\";\n          emailInput.insertAdjacentElement(\"afterend\", errEl);\n        }\n        errEl.textContent = msg || \"您输入的电子邮箱格式错误\";\n        errEl.classList.add(\"is-visible\");\n      }\n\n      function hideErr() {\n        emailInput.classList.remove(\"reg-input-invalid\");\n        const errEl = document.getElementById(\"reg-email-inline-error\");\n        if (errEl) errEl.classList.remove(\"is-visible\");\n      }\n\n      if (!emailInput.dataset.regBound) {\n        emailInput.dataset.regBound = \"1\";\n        emailInput.addEventListener(\"blur\", () => {\n          const val = emailInput.value.trim();\n          if (val !== \"\") {\n            const check = validateRegEmailStrict(val);\n            if (!check.valid) showErr(check.msg);\n          }\n        });\n        emailInput.addEventListener(\"input\", hideErr);\n      }\n\n      if (submitBtn && !submitBtn.dataset.regSubmitBound) {\n        submitBtn.dataset.regSubmitBound = \"1\";\n        submitBtn.addEventListener(\"click\", function (e) {\n          e.preventDefault();\n          hideErr();\n\n          const email = emailInput.value.trim().toLowerCase();\n          const check = validateRegEmailStrict(email);\n          if (!check.valid) {\n            showErr(check.msg);\n            emailInput.focus();\n            return;\n          }\n\n          const checkbox = document.querySelector('input[type=\"checkbox\"]');\n          if (checkbox && !checkbox.checked) {\n            alert(\"请先勾选同意隐私政策与服务条款！\");\n            return;\n          }\n\n          // 注册成功：写入全站统一登录态并原生整页跳回首页\n          const nick = (nameInput && nameInput.value.trim()) || email.split(\"@\")[0].toUpperCase();\n          const userPayload = { email: email, name: nick, role: \"student\" };\n\n          localStorage.setItem(\"dojo_logged_in\", \"true\");\n          localStorage.setItem(\"dojo_user_email\", email);\n          localStorage.setItem(\"DEEAMO_GLOBAL_USER\", JSON.stringify(userPayload));\n\n          submitBtn.textContent = \"注册成功，正在跳转首页...\";\n          setTimeout(() => {\n            window.location.href = \"/\";\n          }, 800);\n        });\n      }\n    }\n\n    initRegisterPage();\n    setTimeout(initRegisterPage, 300);\n  })();\n</script>\n"}
className={`w-html-embed`} />
</Body>
}


      export { Page }
    