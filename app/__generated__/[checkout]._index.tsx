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
className={`w-element ch1pinu cos9a9f c104dzh9 c130af8q c1sb7tkj c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd c142ug8h`}>
<div
className={`w-element c1v8oixt c16vjwdh c2ts1bj c104dzh9 cdyn38p cg5ohke c1goqhqp c1g8gk4y c5pn4au c24668m`}>
<Link
href={"/"}
className={`w-element c1md3epk`}>
<Image
src={"/assets/屏幕截图_2026-12-04_140839_-QcRoQwMXJ_if9Nw77YLx.png"}
className={`w-image c4a3yu8`} />
</Link>
<div
className={`w-element c104dzh9 cdyn38p ch33qnu c1rcy7yp`}>
<div
className={`w-element c104dzh9 cdul579 c1o6b2py cdyn38p ctwxbbp c1x2cl73 cfi5xza c7gjtl0 czgf5oy c12yd2mc c1k97i06 coc2i9b cr5m6x1 c11g0bc6`}>
<span
className={`w-element`}>
{"🔒"}
</span>
<p
className={`w-element cwewqqu c1nt8z1c c12miwg1 c13957er`}>
{"安全加密支付"}
</p>
</div>
<div
className={`w-element c1qgkw6t c1latnyd c8f6yia`} />
<Link
href={"/"}
className={`w-element c1md3epk cdbgpvo czy0c1a`}>
{" 返回课程首页"}
</Link>
</div>
</div>
<div
className={`w-element c1l2otyp c7hvcad c1f2gvx0 cid5ip4 cc7wge3 c1uplpdr c1tarna7 cwf6ek0 cla009f c1x9eb2 can2ih9`}>
<div
className={`w-element cuvzhpk c1megi8q c19mfjqu c1o2fm6h ckdvox4 c1xeb77a ci6ow5v`}>
<div
className={`w-element`}>
<p
className={`w-element c18rnzxe cwewqqu`}>
{"1. 接收课程的电子邮箱"}
</p>
<Input
type={"email"}
placeholder={"you@email.com"}
required={true}
className={`w-element c1quut3c c1v8oixt ${"checkout-email"}`} />
<p
className={`w-element cuuj7og c1da5gjj c1d5dzjf cj60eag`}>
{"支付完成后，课程学习权限与收据将自动发送至该邮箱。"}
</p>
</div>
<div
className={`w-element c1dpipis c1v8oixt c17fxk1 c12flc9k c1mvicxh`} />
<div
className={`w-element`}>
<p
className={`w-element csi5j4c c159ajcb cwewqqu`}>
{"2. 选择支付方式"}
</p>
<div
className={`w-element c104dzh9 cnaulik c4tohm7 c150wzx`}>
<div
id={"pay-box-1"}
className={`w-element c1n3twlb cwmdr9 c1wyxjwc ce0uydq c1kqf4xq c1itz07q c869swd`}>
<label
className={`w-element c1quut3c`}>
<Input
type={"radio"}
checked={true}
name={"pay_method"}
className={`w-element c1ic634r c1nnmj0c cp3tzuh cdrv0tn c1yon13`} />
<span
className={`w-element`}>
{"支付宝 / 微信支付"}
</span>
</label>
</div>
<div
id={"pay-box-2"}
className={`w-element c1n3twlb cwmdr9 c1wyxjwc ce0uydq c8f6yia c1xeb77a c869swd`}>
<label
className={`w-element c1quut3c`}>
<Input
type={"radio"}
name={"pay_method"}
className={`w-element c1ic634r c1nnmj0c cp3tzuh cdrv0tn c1yon13`} />
<span
className={`w-element`}>
{"信用卡 / 国际银行卡"}
</span>
</label>
</div>
</div>
</div>
<div
className={`w-element ch1pinu c1n3twlb cwmdr9 c1wyxjwc ce0uydq c1e04msl c1xeb77a cm79gn9 ${"card-fields-box"}`}>
<p
className={`w-element c19null6 cwewqqu c13957er c1joagfh`}>
{"银行卡号"}
</p>
<Input
placeholder={"0000 0000 0000 0000"}
className={`w-element c1quut3c c1v8oixt ct4xbzc`} />
<div
className={`w-element c104dzh9 cnaulik c4tohm7 ci7njpx`}>
<div
className={`w-element c1pcar0k`}>
<p
className={`w-element c1w5p44a c19null6 cwewqqu`}>
{"有效期（MM/YY）"}
</p>
<Input
placeholder={"MM / YY"}
className={`w-element c1quut3c c1v8oixt ct4xbzc c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`} />
</div>
<div
className={`w-element c1pcar0k`}>
<p
className={`w-element c1w5p44a c19null6 cwewqqu`}>
{"安全码(CVC)"}
</p>
<Input
placeholder={"123"}
className={`w-element c1quut3c c1v8oixt ct4xbzc c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`} />
</div>
</div>
</div>
<div
className={`w-element c104dzh9 csgclps c1ltt8ze c2fvaxk`}>
<Input
placeholder={"填入优惠码(选填)"}
className={`w-element c1quut3c ct4xbzc cr5m6x1 coc2i9b c1pcar0k c15rfrqp c1b13m1p c12tbtq4 c1ueo53x c1agjevj c1i1ijba c1hnald5 cnh9jrz ${"promo-input"}`} />
<button
className={`w-element ct4xbzc c1164mdb cpc30lu ctwxbbp c12miwg1 c13957er c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd c1ic634r c1nnmj0c cdrv0tn cp3tzuh csi5j4c ${"promo-apply-btn"}`}>
{"应用 "}
</button>
</div>
<button
className={`w-element c12flc9k c1v8oixt c1n7yb3e c12rkexo c12miwg1 c8voeqp csi5j4c c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd c1ic634r c1nnmj0c cdrv0tn cp3tzuh ${"checkout-submit-btn"}`}>
{"确认支付 $1,690"}
</button>
<p
className={`w-element c3tzm7b c1d5dzjf cw602p8 cj60eag c1nt8z1c`}>
{"SSL 256 位加密传输 · 支付后立即解锁全部课程内容"}
</p>
</div>
<div
className={`w-element`}>
<div
className={`w-element c8f6yia c1megi8q c19mfjqu c1o2fm6h ckdvox4 cc8b5v3 crzyuuq c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cbecs3 cxmwtrb c2tjr1r c68gv1 c1mfoa4r c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd css9mbl`}>
<Image
src={"/assets/full-pack-grid__-ueLePwe9keUEPTX0epI.jpg"}
className={`w-image c1fpabh5 c9xmc8z c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd cnscxic cdtok1e`} />
<div
className={`w-element c104dzh9 c130af8q c1m5evrg c1qnxt28 cbecs3 c1a93ema`}>
<p
className={`w-element cwewqqu c1nt8z1c cqunxtp csi5j4c cx15901`}>
{"《2D 特效大师》全套完整合集"}
</p>
<p
className={`w-element cwewqqu c1nt8z1c c1d5dzjf csi5j4c cj60eag`}>
{"包含全部 9 门核心实战课程 · 永久观看"}
</p>
</div>
</div>
<div
className={`w-element c17fxk1 c1dpipis c1v8oixt c2fvaxk c16sdsw0`} />
<div
className={`w-element c104dzh9 c1n5if92 c5e6x73 cla009f cl7d0ek c1u0nhwd cg5ohke cdyn38p c18rnzxe`}>
<p
className={`w-element c13957er c1joagfh cwewqqu c1nt8z1c`}>
{"课程原价"}
</p>
<p
className={`w-element cj60eag c13957er cwewqqu c1nt8z1c`}>
{"$2,190"}
</p>
</div>
<div
className={`w-element c104dzh9 c1n5if92 c5e6x73 cla009f cl7d0ek c1u0nhwd cg5ohke cdyn38p c18rnzxe`}>
<p
className={`w-element c13957er c1joagfh cwewqqu c1nt8z1c`}>
{"全套合集立减"}
</p>
<p
className={`w-element c1uvrzfs c13957er cwewqqu c1nt8z1c`}>
{"-$500"}
</p>
</div>
<div
className={`w-element c17fxk1 c1dpipis c1v8oixt c1e04msl czrznvr`} />
<div
className={`w-element c104dzh9 c1n5if92 c5e6x73 cla009f cl7d0ek c1u0nhwd cg5ohke cdyn38p c18rnzxe`}>
<p
className={`w-element c8voeqp cx15901 cwewqqu c1nt8z1c`}>
{"应付总额"}
</p>
<p
className={`w-element cx15901 cm7rl4m cwewqqu c1nt8z1c csi5j4c`}>
{"$1,690"}
</p>
</div>
<div
className={`w-element ckcvpfv ch1pinu c1n3twlb cwmdr9 c1wyxjwc ce0uydq c1y35qpz cuh3gkl c10opg02 c8u5ejm c104dzh9 c130af8q csgclps c1ltt8ze`}>
<div
className={`w-element c104dzh9 cdyn38p csgclps c1ltt8ze`}>
<p
className={`w-element c1uvrzfs c1w5p44a cwewqqu c1nt8z1c`}>
{"✓"}
</p>
<p
className={`w-element c1joagfh c1d5dzjf cwewqqu c1nt8z1c`}>
{"终身无限次回看权限"}
</p>
</div>
<div
className={`w-element c104dzh9 cdyn38p csgclps c1ltt8ze`}>
<p
className={`w-element c1uvrzfs c1w5p44a cwewqqu c1nt8z1c`}>
{"✓"}
</p>
<p
className={`w-element c1joagfh c1d5dzjf cwewqqu c1nt8z1c`}>
{"含全部工程源文件与笔刷素材"}
</p>
</div>
<div
className={`w-element c104dzh9 cdyn38p csgclps c1ltt8ze`}>
<p
className={`w-element c1uvrzfs c1w5p44a cwewqqu c1nt8z1c`}>
{"✓"}
</p>
<p
className={`w-element c1joagfh c1d5dzjf cwewqqu c1nt8z1c`}>
{"支持电脑与平板多端学习"}
</p>
</div>
</div>
</div>
</div>
</div>
<HtmlEmbed
code={"<style>\n  /* 支付宝/微信扫码提示框 */\n  #qr-pay-tip {\n    background: #F9F9FB;\n    border: 1px dashed #D1D1D6;\n    border-radius: 12px;\n    padding: 18px 16px;\n    text-align: center;\n    font-size: 13px;\n    color: #4A4A52;\n    line-height: 1.6;\n  }\n  #qr-pay-tip strong {\n    color: #1C1C1E;\n    display: block;\n    font-size: 14px;\n    margin-bottom: 4px;\n  }\n\n  /* 电子邮箱下方行内错误提示（替代 alert 弹窗） */\n  #email-inline-error {\n    color: #FF2415;\n    font-size: 12.5px;\n    font-weight: 500;\n    margin-top: 6px;\n    margin-bottom: 2px;\n    display: none;\n    align-items: center;\n    gap: 4px;\n  }\n  #email-inline-error.is-visible {\n    display: flex;\n  }\n\n  /* 优惠码提示文字 */\n  #promo-msg {\n    font-size: 12px;\n    margin-top: 6px;\n    display: none;\n  }\n  #promo-msg.is-ok {\n    color: #28A745;\n    display: block;\n  }\n  #promo-msg.is-err {\n    color: #FF2415;\n    display: block;\n  }\n\n  /* 输入校验错误抖动 */\n  @keyframes shakeInput {\n    0%, 100% { transform: translateX(0); }\n    25% { transform: translateX(-6px); }\n    75% { transform: translateX(6px); }\n  }\n  .input-error {\n    border-color: #FF2415 !important;\n    box-shadow: 0 0 0 3px rgba(255, 36, 21, 0.12) !important;\n    animation: shakeInput 0.25s ease;\n  }\n\n  .promo-apply-btn,\n  .checkout-submit-btn {\n    cursor: pointer;\n    transition: opacity 0.2s ease;\n  }\n  .checkout-submit-btn:hover {\n    opacity: 0.92;\n  }\n  .checkout-submit-btn:disabled {\n    opacity: 0.65;\n    cursor: not-allowed;\n  }\n\n  /* 支付成功收据弹窗 */\n  #pay-success-mask {\n    position: fixed;\n    inset: 0;\n    background: rgba(28, 28, 30, 0.55);\n    backdrop-filter: blur(4px);\n    z-index: 9999;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 20px;\n  }\n  .pay-success-card {\n    background: #FFFFFF;\n    width: 100%;\n    max-width: 440px;\n    border-radius: 20px;\n    padding: 32px 28px;\n    text-align: center;\n    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.18);\n  }\n  .pay-success-icon {\n    width: 56px;\n    height: 56px;\n    border-radius: 50%;\n    background: rgba(40, 167, 69, 0.12);\n    color: #28A745;\n    font-size: 28px;\n    font-weight: bold;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    margin: 0 auto 16px;\n  }\n  .pay-success-card h3 {\n    margin: 0 0 8px;\n    font-size: 20px;\n    color: #1C1C1E;\n  }\n  .pay-success-card p {\n    margin: 0 0 18px;\n    font-size: 13.5px;\n    color: #636366;\n    line-height: 1.6;\n  }\n  .order-receipt-box {\n    background: #F9F9FB;\n    border-radius: 12px;\n    padding: 14px 16px;\n    text-align: left;\n    font-size: 13px;\n    color: #4A4A52;\n    margin-bottom: 22px;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n  }\n  .order-receipt-row {\n    display: flex;\n    justify-content: space-between;\n  }\n  .pay-success-actions {\n    display: flex;\n    gap: 10px;\n  }\n  .pay-success-actions a {\n    flex: 1;\n    padding: 11px 0;\n    border-radius: 999px;\n    font-size: 14px;\n    font-weight: 600;\n    text-decoration: none;\n    text-align: center;\n  }\n  .btn-go-forum {\n    background: #FF2415;\n    color: #FFFFFF;\n  }\n  .btn-go-home {\n    background: #F2F2F7;\n    color: #1C1C1E;\n  }\n</style>\n\n<script>\n  (function () {\n    const BASE_PRICE = 1690;\n    const BASE_DISCOUNT = 500;\n    const PROMO_CODES = {\n      DEEAMO200: 200,\n      VFX100: 100,\n      STUDENT50: 50\n    };\n\n    const DOMAIN_TYPOS = {\n      \"qq.cpm\": \"qq.com\",\n      \"qq.con\": \"qq.com\",\n      \"qq.om\": \"qq.com\",\n      \"163.cpm\": \"163.com\",\n      \"163.con\": \"163.com\",\n      \"126.cpm\": \"126.com\",\n      \"126.con\": \"126.com\",\n      \"gamil.com\": \"gmail.com\",\n      \"gmial.com\": \"gmail.com\",\n      \"gmail.cpm\": \"gmail.com\",\n      \"gmail.con\": \"gmail.com\",\n      \"outlok.com\": \"outlook.com\",\n      \"outlook.cpm\": \"outlook.com\",\n      \"hotmial.com\": \"hotmail.com\",\n      \"icloud.cpm\": \"icloud.com\"\n    };\n\n    let currentMethod = \"alipay\";\n    let extraDiscount = 0;\n\n    function formatMoney(num) {\n      return \"$\" + num.toLocaleString(\"en-US\");\n    }\n\n    // 在电子邮箱输入框下方动态插入并控制行内错误提示\n    function showEmailInlineError(emailInput, text) {\n      if (!emailInput) return;\n      emailInput.classList.add(\"input-error\");\n      emailInput.focus();\n\n      let errEl = document.getElementById(\"email-inline-error\");\n      if (!errEl) {\n        errEl = document.createElement(\"div\");\n        errEl.id = \"email-inline-error\";\n        // 紧贴邮箱输入框正下方插入\n        emailInput.insertAdjacentElement(\"afterend\", errEl);\n      }\n      errEl.textContent = text || \"您输入的电子邮箱格式错误\";\n      errEl.classList.add(\"is-visible\");\n    }\n\n    function hideEmailInlineError() {\n      const errEl = document.getElementById(\"email-inline-error\");\n      if (errEl) {\n        errEl.classList.remove(\"is-visible\");\n      }\n    }\n\n    // 严格邮箱校验函数（全部统一返回行内提示文案，不弹窗）\n    function validateEmailStrict(email) {\n      if (!email) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n      const strictRegex = /^[a-zA-Z0-9._%+-]{2,}@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$/;\n      if (!strictRegex.test(email) || email.includes(\"..\")) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n\n      const [localPart, domainPart] = email.toLowerCase().split(\"@\");\n      if (DOMAIN_TYPOS[domainPart]) {\n        return {\n          valid: false,\n          msg: `您输入的电子邮箱格式错误（是否想输入 ${localPart}@${DOMAIN_TYPOS[domainPart]}？）`\n        };\n      }\n      if (domainPart === \"qq.com\" && /^\\d+$/.test(localPart) && localPart.length < 5) {\n        return { valid: false, msg: \"您输入的电子邮箱格式错误\" };\n      }\n\n      return { valid: true };\n    }\n\n    // 金融级 Luhn（模 10）银行卡号校验算法\n    function checkLuhn(digits) {\n      let sum = 0;\n      let shouldDouble = false;\n      for (let i = digits.length - 1; i >= 0; i--) {\n        let digit = parseInt(digits.charAt(i), 10);\n        if (shouldDouble) {\n          digit *= 2;\n          if (digit > 9) digit -= 9;\n        }\n        sum += digit;\n        shouldDouble = !shouldDouble;\n      }\n      return sum % 10 === 0;\n    }\n\n    // 严格信用卡三要素校验函数\n    function validateCardStrict(cardInputs) {\n      const numInput = cardInputs[0];\n      const expInput = cardInputs[1];\n      const cvcInput = cardInputs[2];\n\n      const rawCard = numInput ? numInput.value.replace(/\\s+/g, \"\") : \"\";\n      if (!/^\\d{13,19}$/.test(rawCard)) {\n        return { valid: false, el: numInput, msg: \"银行卡号位数不正确（通常为 16 位数字），请检查！\" };\n      }\n      if (/^(\\d)\\1+$/.test(rawCard) || !checkLuhn(rawCard)) {\n        return { valid: false, el: numInput, msg: \"银行卡号校验未通过，请输入真实有效的银行卡号！\" };\n      }\n\n      const rawExp = expInput ? expInput.value.replace(/\\s+/g, \"\") : \"\";\n      const expMatch = rawExp.match(/^(\\d{2})\\/(\\d{2})$/);\n      if (!expMatch) {\n        return { valid: false, el: expInput, msg: \"请按 MM / YY 格式完整填写有效期（例如 08 / 29）！\" };\n      }\n      const expMonth = parseInt(expMatch[1], 10);\n      const expYear = 2000 + parseInt(expMatch[2], 10);\n\n      if (expMonth < 1 || expMonth > 12) {\n        return { valid: false, el: expInput, msg: \"有效期月份无效（必须在 01 至 12 之间）！\" };\n      }\n\n      const now = new Date();\n      const curYear = now.getFullYear();\n      const curMonth = now.getMonth() + 1;\n      if (expYear < curYear || (expYear === curYear && expMonth < curMonth)) {\n        return { valid: false, el: expInput, msg: \"该银行卡已过有效期，请更换有效卡片！\" };\n      }\n      if (expYear > curYear + 20) {\n        return { valid: false, el: expInput, msg: \"有效期年份异常，请核对卡片正面年份！\" };\n      }\n\n      const rawCvc = cvcInput ? cvcInput.value.trim() : \"\";\n      if (!/^\\d{3,4}$/.test(rawCvc)) {\n        return { valid: false, el: cvcInput, msg: \"安全码（CVC）必须是卡片背面的 3 位或 4 位数字！\" };\n      }\n\n      return { valid: true };\n    }\n\n    function updatePrices() {\n      const finalPrice = Math.max(0, BASE_PRICE - extraDiscount);\n      const totalDiscount = BASE_DISCOUNT + extraDiscount;\n\n      const submitBtn = document.querySelector(\".checkout-submit-btn\");\n      if (submitBtn) {\n        submitBtn.textContent = `确认支付 ${formatMoney(finalPrice)}`;\n      }\n\n      document.querySelectorAll(\"div, span, p\").forEach((el) => {\n        if (el.children.length === 0) {\n          const txt = el.textContent.trim();\n          if (txt.startsWith(\"-$\")) {\n            el.textContent = `-${formatMoney(totalDiscount)}`;\n          } else if (txt.startsWith(\"$\") && txt !== \"$2,190\" && !el.closest(\"button\")) {\n            el.textContent = formatMoney(finalPrice);\n          }\n        }\n      });\n    }\n\n    function selectBox(method) {\n      const box1 = document.getElementById(\"pay-box-1\");\n      const box2 = document.getElementById(\"pay-box-2\");\n      const cardBox = document.querySelector(\".card-fields-box\");\n      if (!box1 || !box2) return;\n\n      currentMethod = method;\n      const active = method === \"alipay\" ? box1 : box2;\n      const inactive = method === \"alipay\" ? box2 : box1;\n\n      active.style.border = \"2px solid #FF2415\";\n      active.style.backgroundColor = \"#FEF2F2\";\n      const r1 = active.querySelector('input[type=\"radio\"]');\n      if (r1) r1.checked = true;\n\n      inactive.style.border = \"1px solid #E4E4E7\";\n      inactive.style.backgroundColor = \"#FFFFFF\";\n      const r2 = inactive.querySelector('input[type=\"radio\"]');\n      if (r2) r2.checked = false;\n\n      if (cardBox) {\n        let qrTip = document.getElementById(\"qr-pay-tip\");\n        if (method === \"alipay\") {\n          cardBox.style.display = \"none\";\n          if (!qrTip) {\n            qrTip = document.createElement(\"div\");\n            qrTip.id = \"qr-pay-tip\";\n            qrTip.innerHTML = `\n              <strong>支持支付宝 / 微信扫码即时到账</strong>\n              点击下方「确认支付」后将自动生成专属收款二维码，支付完成即刻开通全套课程权限。\n            `;\n            cardBox.parentElement.insertBefore(qrTip, cardBox);\n          }\n          qrTip.style.display = \"block\";\n        } else {\n          if (qrTip) qrTip.style.display = \"none\";\n          cardBox.style.display = \"\";\n        }\n      }\n    }\n\n    function bindCardFormatting() {\n      const cardBox = document.querySelector(\".card-fields-box\");\n      if (!cardBox) return;\n      const inputs = cardBox.querySelectorAll(\"input\");\n      if (inputs[0] && !inputs[0].dataset.formatted) {\n        inputs[0].dataset.formatted = \"1\";\n        inputs[0].maxLength = 23;\n        inputs[0].addEventListener(\"input\", function () {\n          const digits = this.value.replace(/\\D/g, \"\").slice(0, 19);\n          this.value = digits.replace(/(\\d{4})(?=\\d)/g, \"$1 \");\n        });\n      }\n      if (inputs[1] && !inputs[1].dataset.formatted) {\n        inputs[1].dataset.formatted = \"1\";\n        inputs[1].maxLength = 7;\n        inputs[1].addEventListener(\"input\", function () {\n          const digits = this.value.replace(/\\D/g, \"\").slice(0, 4);\n          this.value = digits.length >= 3 ? digits.slice(0, 2) + \" / \" + digits.slice(2) : digits;\n        });\n      }\n      if (inputs[2] && !inputs[2].dataset.formatted) {\n        inputs[2].dataset.formatted = \"1\";\n        inputs[2].maxLength = 4;\n        inputs[2].addEventListener(\"input\", function () {\n          this.value = this.value.replace(/\\D/g, \"\").slice(0, 4);\n        });\n      }\n    }\n\n    function showSuccessModal(email, finalPrice) {\n      if (document.getElementById(\"pay-success-mask\")) return;\n      const orderNo = \"DM\" + Date.now().toString().slice(-8);\n      const mask = document.createElement(\"div\");\n      mask.id = \"pay-success-mask\";\n      mask.innerHTML = `\n        <div class=\"pay-success-card\">\n          <div class=\"pay-success-icon\">✓</div>\n          <h3>支付成功，课程已解锁！</h3>\n          <p>永久观看权限与全套工程源文件下载链接已发送至您的邮箱，请注意查收。</p>\n          <div class=\"order-receipt-box\">\n            <div class=\"order-receipt-row\"><span>订单编号</span><strong>${orderNo}</strong></div>\n            <div class=\"order-receipt-row\"><span>接收邮箱</span><strong>${email}</strong></div>\n            <div class=\"order-receipt-row\"><span>实付金额</span><strong style=\"color:#FF2415;\">${formatMoney(finalPrice)}</strong></div>\n          </div>\n          <div class=\"pay-success-actions\">\n            <a href=\"/forum\" class=\"btn-go-forum\">前往学员社区报到</a>\n            <a href=\"/\" class=\"btn-go-home\">返回课程主页</a>\n          </div>\n        </div>\n      `;\n      document.body.appendChild(mask);\n    }\n\n    function initCheckout() {\n      const box1 = document.getElementById(\"pay-box-1\");\n      const box2 = document.getElementById(\"pay-box-2\");\n      if (box1 && box2) {\n        box1.style.cursor = \"pointer\";\n        box2.style.cursor = \"pointer\";\n        selectBox(\"alipay\");\n      }\n      bindCardFormatting();\n    }\n\n    initCheckout();\n    setTimeout(initCheckout, 300);\n\n    if (!window.__CHECKOUT_EVENTS_BOUND__) {\n      window.__CHECKOUT_EVENTS_BOUND__ = true;\n\n      // 重新输入时自动清除红框与行内提示\n      document.addEventListener(\"input\", function (e) {\n        if (e.target.classList && e.target.classList.contains(\"input-error\")) {\n          e.target.classList.remove(\"input-error\");\n        }\n        if (e.target.classList && e.target.classList.contains(\"checkout-email\")) {\n          hideEmailInlineError();\n        }\n      });\n\n      document.addEventListener(\n        \"click\",\n        function (e) {\n          if (e.target.closest(\"#pay-box-1\")) {\n            selectBox(\"alipay\");\n            return;\n          }\n          if (e.target.closest(\"#pay-box-2\")) {\n            selectBox(\"card\");\n            return;\n          }\n\n          // 应用优惠码\n          const applyBtn = e.target.closest(\".promo-apply-btn\");\n          if (applyBtn) {\n            e.preventDefault();\n            const promoInput = document.querySelector(\".promo-input\");\n            if (!promoInput) return;\n\n            let msgEl = document.getElementById(\"promo-msg\");\n            if (!msgEl) {\n              msgEl = document.createElement(\"div\");\n              msgEl.id = \"promo-msg\";\n              promoInput.parentElement.parentElement.appendChild(msgEl);\n            }\n\n            const code = promoInput.value.trim().toUpperCase();\n            if (!code) {\n              msgEl.className = \"is-err\";\n              msgEl.textContent = \"请输入优惠码（测试可用：DEEAMO200 或 VFX100）\";\n              return;\n            }\n\n            if (PROMO_CODES[code]) {\n              extraDiscount = PROMO_CODES[code];\n              updatePrices();\n              msgEl.className = \"is-ok\";\n              msgEl.textContent = `✓ 优惠码 ${code} 已生效，额外立减 $${extraDiscount}！`;\n            } else {\n              extraDiscount = 0;\n              updatePrices();\n              msgEl.className = \"is-err\";\n              msgEl.textContent = \"无效的优惠码（测试可用：DEEAMO200 或 VFX100）\";\n            }\n            return;\n          }\n\n          // 提交支付校验\n          const submitBtn = e.target.closest(\".checkout-submit-btn\");\n          if (submitBtn) {\n            e.preventDefault();\n            document.querySelectorAll(\".input-error\").forEach((el) => el.classList.remove(\"input-error\"));\n            hideEmailInlineError();\n\n            // 1. 邮箱校验失败时，直接在输入框正下方显示红色行内提示，不弹 alert\n            const emailInput = document.querySelector(\".checkout-email\");\n            const emailVal = emailInput ? emailInput.value.trim() : \"\";\n            const emailCheck = validateEmailStrict(emailVal);\n            if (!emailCheck.valid) {\n              showEmailInlineError(emailInput, emailCheck.msg);\n              return;\n            }\n\n            // 2. 信用卡校验\n            if (currentMethod === \"card\") {\n              const cardBox = document.querySelector(\".card-fields-box\");\n              const cardInputs = cardBox ? Array.from(cardBox.querySelectorAll(\"input\")) : [];\n              const cardCheck = validateCardStrict(cardInputs);\n              if (!cardCheck.valid) {\n                if (cardCheck.el) {\n                  cardCheck.el.classList.add(\"input-error\");\n                  cardCheck.el.focus();\n                }\n                alert(cardCheck.msg);\n                return;\n              }\n            }\n\n            const finalPrice = Math.max(0, BASE_PRICE - extraDiscount);\n            const origText = submitBtn.textContent;\n            submitBtn.disabled = true;\n            submitBtn.textContent = \"SSL 安全加密连接中...\";\n\n            setTimeout(() => {\n              submitBtn.disabled = false;\n              submitBtn.textContent = origText;\n              showSuccessModal(emailVal, finalPrice);\n            }, 900);\n          }\n        },\n        true\n      );\n\n      window.addEventListener(\"popstate\", () => setTimeout(initCheckout, 150));\n      window.addEventListener(\"pageshow\", () => setTimeout(initCheckout, 150));\n    }\n  })();\n</script>\n"}
clientOnly={false}
executeScriptOnCanvas={false}
className={`w-html-embed`} />
</Body>
}


      export { Page }
    