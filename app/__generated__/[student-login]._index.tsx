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
className={`w-element c8f6yia c104dzh9 c130af8q cos9a9f`}>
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
{"学员登录"}
</h1>
<p
className={`w-element c1joagfh c19null6 cwewqqu c1w5p44a`}>
{"电子邮箱"}
</p>
<Input
type={"email"}
placeholder={"you@email.com"}
required={true}
id={"login-email"}
className={`w-element c1quut3c c1v8oixt ct4xbzc cr5m6x1 coc2i9b c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd c1agjevj c1i1ijba c1hnald5 cnh9jrz c15rfrqp c1b13m1p c12tbtq4 c1ueo53x`} />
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
id={""}
className={`w-element c1quut3c c1v8oixt ct4xbzc cr5m6x1 coc2i9b c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd c1agjevj c1i1ijba c1hnald5 cnh9jrz c15rfrqp c1b13m1p c12tbtq4 c1ueo53x`} />
</div>
<div
className={`w-element c104dzh9 cdyn38p c1a93ema csgclps c1ltt8ze ci7njpx cmemet6`}>
<label
className={`w-element c1quut3c`}>
<Input
type={"checkbox"}
checked={true}
required={false}
className={`w-element c1ic634r c1nnmj0c cp3tzuh cdrv0tn c1yon13 c1617c4z c1w5p44a`} />
<span
className={`w-element`}>
{"记住登录状态"}
</span>
</label>
</div>
<button
id={"login-submit-btn"}
className={`w-element c1v8oixt c12rkexo c12miwg1 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd cqunxtp csi5j4c c1ic634r c1nnmj0c cdrv0tn cp3tzuh c1rkd655 c1mvicxh`}>
{"立即登录  "}
</button>
<p
id={"login-feedback"}
className={`w-element c1exvg6x`} />
<div
className={`w-element c1mvpju4 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd c1y35qpz c10opg02 cuh3gkl c8u5ejm c104dzh9 cbecs3 cog6ts0 ctwylrj c3p1lk2 c1mvicxh c1xeb77a`}>
<div
className={`w-element c15xc7n1 c9mpxyg c22y1tu cgkdodl c1non9v chil0lb c74bsyd cw602p8 c12miwg1 c8voeqp csi5j4c c1c66cub c1quut3c c1ic634r c1nnmj0c cdrv0tn cp3tzuh c9o3hol cdtok1e`}>
{"?"}
</div>
<p
id={"login-mode-text"}
className={`w-element c1w5p44a c1a2rbj6 c1617c4z cwewqqu c1nt8z1c`}>
{"我们将向你的邮箱发送一次性验证码进行免密登录，你也可以选择"}
<Link
id={""}
className={`w-element`}>
{"使用密码登录"}
</Link>
{"。"}
</p>
</div>
<div
className={`w-element c104dzh9 c1m5evrg c1qnxt28 cdyn38p cog6ts0`}>
<p
className={`w-element c1joagfh`}>
{"还没有课程账号？"}
</p>
<Link
href={"/sign-up"}
className={`w-element c1md3epk c1yg0nqy csi5j4c czy0c1a`}>
{"立即报名注册"}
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
code={"<style>\n  @keyframes loginShake {\n    0%, 100% { transform: translateX(0); }\n    25% { transform: translateX(-6px); }\n    75% { transform: translateX(6px); }\n  }\n  #login-email.is-email-invalid {\n    border-color: #DC2626 !important;\n    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.12) !important;\n    animation: loginShake 0.25s ease;\n  }\n  #login-email-inline-error {\n    color: #DC2626;\n    font-size: 12.5px;\n    font-weight: 500;\n    margin-top: 6px;\n    display: none;\n  }\n  #login-email-inline-error.is-visible {\n    display: block;\n  }\n</style>\n\n<script>\n  (function () {\n    let isPwdMode = false;\n\n    const emailInput = document.getElementById(\"login-email\");\n    const pwdBox = document.getElementById(\"pwd-box\");\n    const modeText = document.getElementById(\"login-mode-text\");\n    const submitBtn = document.getElementById(\"login-submit-btn\");\n    const feedbackEl = document.getElementById(\"login-feedback\");\n\n    // 常见邮箱域名拼写纠错表\n    const DOMAIN_TYPOS = {\n      \"qq.cpm\": \"qq.com\",\n      \"qq.con\": \"qq.com\",\n      \"qq.om\": \"qq.com\",\n      \"qq.cm\": \"qq.com\",\n      \"163.cpm\": \"163.com\",\n      \"163.con\": \"163.com\",\n      \"126.cpm\": \"126.com\",\n      \"126.con\": \"126.com\",\n      \"foxmial.com\": \"foxmail.com\",\n      \"gamil.com\": \"gmail.com\",\n      \"gmial.com\": \"gmail.com\",\n      \"gmail.cpm\": \"gmail.com\",\n      \"gmail.con\": \"gmail.com\",\n      \"outlok.com\": \"outlook.com\",\n      \"outlook.cpm\": \"outlook.com\",\n      \"hotmial.com\": \"hotmail.com\",\n      \"icloud.cpm\": \"icloud.com\"\n    };\n\n    // 严格邮箱格式校验\n    function validateEmailStrict(email) {\n      if (!email) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      const strictRegex = /^[a-zA-Z0-9_%+-]+(?:\\.[a-zA-Z0-9_%+-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\\.)+[a-zA-Z]{2,6}$/;\n      if (!strictRegex.test(email)) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n\n      const [localPart, domainPart] = email.toLowerCase().split(\"@\");\n      if (localPart.length < 2) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      if (DOMAIN_TYPOS[domainPart]) {\n        return {\n          valid: false,\n          msg: `您输入的电子邮箱格式错误（是否想输入 ${localPart}@${DOMAIN_TYPOS[domainPart]}？）`\n        };\n      }\n      const mainDomain = domainPart.split(\".\")[0];\n      if (/^\\d+$/.test(mainDomain) && ![\"163\", \"126\", \"139\", \"189\", \"21cn\"].includes(mainDomain)) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      if (domainPart === \"qq.com\" && /^\\d+$/.test(localPart) && localPart.length < 5) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      return { valid: true };\n    }\n\n    // 在邮箱输入框正下方显示/隐藏红字提示\n    function showEmailInlineError(msg) {\n      if (!emailInput) return;\n      emailInput.classList.add(\"is-email-invalid\");\n      let errEl = document.getElementById(\"login-email-inline-error\");\n      if (!errEl) {\n        errEl = document.createElement(\"div\");\n        errEl.id = \"login-email-inline-error\";\n        emailInput.insertAdjacentElement(\"afterend\", errEl);\n      }\n      errEl.textContent = msg || \"您输入的电子邮箱格式错误\";\n      errEl.classList.add(\"is-visible\");\n    }\n\n    function hideEmailInlineError() {\n      if (emailInput) emailInput.classList.remove(\"is-email-invalid\");\n      const errEl = document.getElementById(\"login-email-inline-error\");\n      if (errEl) errEl.classList.remove(\"is-visible\");\n    }\n\n    // 绑定失焦即刻预检与输入自动消除错误\n    if (emailInput) {\n      emailInput.addEventListener(\"blur\", function () {\n        const val = this.value.trim();\n        if (val !== \"\") {\n          const check = validateEmailStrict(val);\n          if (!check.valid) {\n            showEmailInlineError(check.msg);\n          }\n        }\n      });\n      emailInput.addEventListener(\"input\", function () {\n        hideEmailInlineError();\n      });\n    }\n\n    // 1. 渲染并绑定“验证码免密 / 密码登录”切换逻辑\n    function bindSwitch() {\n      const btn = document.getElementById(\"switch-login-btn\");\n      if (!btn) return;\n      btn.addEventListener(\"click\", function (e) {\n        e.preventDefault();\n        isPwdMode = !isPwdMode;\n        if (pwdBox) {\n          pwdBox.style.display = isPwdMode ? \"block\" : \"none\";\n          const pwdInput = pwdBox.querySelector(\"input\");\n          if (pwdInput) pwdInput.required = isPwdMode;\n        }\n        hideFeedback();\n        renderText();\n      });\n    }\n\n    function renderText() {\n      if (!modeText) return;\n      modeText.innerHTML = isPwdMode\n        ? '当前为密码登录模式，也可以切换为<a href=\"#\" id=\"switch-login-btn\" style=\"color:#18181B;text-decoration:underline;cursor:pointer;\">邮箱验证码免密登录</a>。'\n        : '我们将向你的邮箱发送一次性验证码进行免密登录，你也可以选择<a href=\"#\" id=\"switch-login-btn\" style=\"color:#18181B;text-decoration:underline;cursor:pointer;\">使用密码登录</a>。';\n      bindSwitch();\n    }\n\n    // 2. 显示与隐藏结果提示条\n    function showFeedback(message, isSuccess) {\n      if (!feedbackEl) return;\n      feedbackEl.style.display = \"block\";\n      feedbackEl.style.marginTop = \"14px\";\n      feedbackEl.style.padding = \"10px 14px\";\n      feedbackEl.style.borderRadius = \"6px\";\n      feedbackEl.style.fontSize = \"13px\";\n      feedbackEl.style.lineHeight = \"1.5\";\n\n      if (isSuccess) {\n        feedbackEl.style.backgroundColor = \"#F0FDF4\";\n        feedbackEl.style.border = \"1px solid #BBF7D0\";\n        feedbackEl.style.color = \"#15803D\";\n      } else {\n        feedbackEl.style.backgroundColor = \"#FEF2F2\";\n        feedbackEl.style.border = \"1px solid #FECACA\";\n        feedbackEl.style.color = \"#DC2626\";\n      }\n      feedbackEl.textContent = message;\n    }\n\n    function hideFeedback() {\n      if (feedbackEl) feedbackEl.style.display = \"none\";\n    }\n\n    // 3. 点击“立即登录”进行判断：成功同步全站登录态并跳转 / 失败提示\n    if (submitBtn) {\n      submitBtn.addEventListener(\"click\", function (e) {\n        e.preventDefault();\n        hideFeedback();\n        hideEmailInlineError();\n\n        const email = emailInput ? emailInput.value.trim().toLowerCase() : \"\";\n\n        // 校验 A：强化版邮箱格式判断（错误时直接在邮箱下方显示“您输入的电子邮箱格式错误”）\n        const emailCheck = validateEmailStrict(email);\n        if (!emailCheck.valid) {\n          showEmailInlineError(emailCheck.msg);\n          if (emailInput) emailInput.focus();\n          return;\n        }\n\n        const isAdmin = email === \"admin@deeamo.com\";\n\n        // 校验 B：密码模式下的密码判断（管理员密码 admin123，普通学员密码 123456）\n        if (isPwdMode) {\n          const pwdInput = pwdBox ? pwdBox.querySelector(\"input\") : null;\n          const pwd = pwdInput ? pwdInput.value.trim() : \"\";\n\n          if (!pwd) {\n            showFeedback(\"请输入登录密码。\", false);\n            if (pwdInput) pwdInput.focus();\n            return;\n          }\n          if (pwd.length < 6) {\n            showFeedback(\"登录失败：密码长度不能少于 6 位。\", false);\n            if (pwdInput) pwdInput.focus();\n            return;\n          }\n\n          const expectedPwd = isAdmin ? \"admin123\" : \"123456\";\n          if (pwd !== expectedPwd) {\n            showFeedback(\n              isAdmin\n                ? \"登录失败：管理员密码错误（管理员测试密码为 admin123）。\"\n                : \"登录失败：邮箱或密码错误（学员演示测试密码为 123456）。\",\n              false\n            );\n            if (pwdInput) pwdInput.focus();\n            return;\n          }\n        }\n\n        // 4. 验证通过：同步写入全站统一登录态（区分管理员与客户）\n        const userPayload = {\n          email: email,\n          name: isAdmin ? \"DEEAMO 讲师\" : email.split(\"@\")[0].toUpperCase(),\n          role: isAdmin ? \"admin\" : \"student\"\n        };\n\n        localStorage.setItem(\"dojo_logged_in\", \"true\");\n        localStorage.setItem(\"dojo_user_email\", email);\n        localStorage.setItem(\"DEEAMO_GLOBAL_USER\", JSON.stringify(userPayload));\n\n        if (typeof window.setCurrentUser === \"function\") {\n          window.setCurrentUser(userPayload);\n        }\n\n        // 检查是否是从结账页拦截过来的（例如 /login?redirect=/checkout）\n        const params = new URLSearchParams(window.location.search);\n        const redirectTarget = params.get(\"redirect\") || \"/\";\n\n        showFeedback(\n          isPwdMode\n            ? `${isAdmin ? \"管理员\" : \"学员\"}登录成功！正在为你跳转...`\n            : `验证码已发送至 ${email}，验证通过！正在跳转...`,\n          true\n        );\n\n        submitBtn.style.opacity = \"0.7\";\n        submitBtn.style.pointerEvents = \"none\";\n\n        setTimeout(function () {\n          window.location.href = redirectTarget;\n        }, 1000);\n      });\n    }\n\n    renderText();\n  })();\n</script>\n"}
executeScriptOnCanvas={false}
clientOnly={true}
className={`w-html-embed`} />
</Body>
}


      export { Page }
    