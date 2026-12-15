/* eslint-disable */
      /* This is a auto generated file for building the project */ 


      import { Fragment, useState } from "react";
      import { renderText, useResource, useVariableState } from "@webstudio-is/react-sdk/runtime";
      import { Body as Body, Link as Link } from "@webstudio-is/sdk-components-react-router";
import { Image as Image, HtmlEmbed as HtmlEmbed } from "@webstudio-is/sdk-components-react/components";


      export const projectId = "8d817d70-fe68-4e47-9286-c4e62ef8fb8a";

      export const projectVersion = 7041;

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
        ["人物背景图(1)_UNYZaiaZvpsb9oJ6Roh6e.png","背景图_(2)_soLd3pNjdib3uaQ8q74vR.png"]

      
            
            const Script = ({children, ...props}: Record<string, string | boolean>) => {
              if (children == null) {
                return <script {...props} />;
              }

              return <script {...props} dangerouslySetInnerHTML={{__html: children}} />;
            };
            const Style = ({children, ...props}: Record<string, string | boolean>) => {
              if (children == null) {
                return <style {...props} />;
              }

              return <style {...props} dangerouslySetInnerHTML={{__html: children}} />;
            };
            

            export const CustomCode = () => {
              return (<><Style>{"\n  /* 强制保证未登录时的链接手型指针与不换行防挤压 */\n  .global-auth-trigger {\n    cursor: pointer !important;\n    white-space: nowrap !important;\n    flex-shrink: 0 !important;\n  }\n\n  header a,\n  header button,\n  header h1,\n  header h2,\n  nav a,\n  nav button {\n    white-space: nowrap !important;\n    flex-shrink: 0;\n  }\n\n  /* 顶部已登录身份胶囊与下拉菜单容器（仅登录后动态生成） */\n  .auth-dropdown-wrap {\n    position: relative;\n    display: inline-flex;\n    align-items: center;\n    flex-shrink: 0;\n    z-index: 10002;\n  }\n  .auth-identity-pill {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n    padding: 6px 13px;\n    border-radius: 999px;\n    font-size: 13px;\n    font-weight: 600;\n    cursor: pointer;\n    border: 1px solid #E5E5EA;\n    background: #FFFFFF;\n    color: #1C1C1E;\n    white-space: nowrap;\n    transition: all 0.2s ease;\n    user-select: none;\n  }\n  .auth-identity-pill:hover {\n    border-color: #E62E1B;\n  }\n  .auth-identity-pill.is-admin {\n    background: rgba(230, 46, 27, 0.08);\n    border-color: rgba(230, 46, 27, 0.35);\n    color: #E62E1B;\n  }\n  .auth-role-chip {\n    font-size: 11px;\n    padding: 2px 7px;\n    border-radius: 999px;\n    background: #1C1C1E;\n    color: #FFFFFF;\n    font-weight: 700;\n    line-height: 1.2;\n  }\n  .auth-role-chip.is-admin {\n    background: #E62E1B;\n  }\n\n  /* 下拉菜单 */\n  .auth-pop-menu {\n    position: absolute;\n    top: calc(100% + 8px);\n    right: 0;\n    min-width: 210px;\n    background: #FFFFFF;\n    border: 1px solid #E5E5EA;\n    border-radius: 14px;\n    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14);\n    padding: 6px;\n    display: none;\n    flex-direction: column;\n    gap: 3px;\n    z-index: 10005;\n  }\n  .auth-pop-menu.is-open {\n    display: flex;\n  }\n  .auth-pop-info {\n    padding: 8px 10px;\n    border-bottom: 1px solid #F2F2F7;\n    margin-bottom: 3px;\n    font-size: 12px;\n    color: #8E8E93;\n    line-height: 1.4;\n  }\n  .auth-pop-info strong {\n    display: block;\n    color: #1C1C1E;\n    font-size: 13px;\n    margin-bottom: 2px;\n  }\n  .auth-pop-btn {\n    width: 100%;\n    padding: 8px 10px;\n    border: none;\n    border-radius: 8px;\n    background: transparent;\n    font-size: 13px;\n    font-weight: 500;\n    color: #1C1C1E;\n    text-align: left;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    text-decoration: none;\n    box-sizing: border-box;\n  }\n  .auth-pop-btn:hover {\n    background: #F5F5F7;\n  }\n  .auth-pop-btn.is-profile {\n    font-weight: 600;\n    color: #1C1C1E;\n  }\n  .auth-pop-btn.is-logout {\n    color: #E62E1B;\n    font-weight: 600;\n  }\n  .auth-pop-btn.is-logout:hover {\n    background: rgba(230, 46, 27, 0.08);\n  }\n\n  /* 论坛管理员专属工具条 */\n  .admin-post-toolbar {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n    margin-left: auto;\n    margin-right: 10px;\n  }\n  .admin-tool-btn {\n    padding: 4px 10px;\n    border-radius: 999px;\n    font-size: 11.5px;\n    font-weight: 600;\n    border: 1px solid #E5E5EA;\n    background: #F9F9FB;\n    color: #4A4A52;\n    cursor: pointer;\n    transition: all 0.15s ease;\n  }\n  .admin-tool-btn:hover {\n    border-color: #E62E1B;\n    color: #E62E1B;\n  }\n  .admin-tool-btn.is-del:hover {\n    background: #E62E1B;\n    color: #FFFFFF;\n  }\n"}</Style>{"\n\n"}<Script>{"\n  (function () {\n    const LOGIN_PAGE_URL = \"/student-login\";\n    const PROFILE_PAGE_URL = \"/profile\";\n    const STORAGE_KEY = \"DEEAMO_GLOBAL_USER\";\n    const USERS_DB_KEY = \"DEEAMO_REGISTERED_USERS_DB\";\n    let isSyncing = false;\n\n    // 根据邮箱从本地注册用户库中查找已保存的真实昵称\n    function resolveRegisteredNameByEmail(email) {\n      if (!email) return \"\";\n      const target = email.trim().toLowerCase();\n      if (target === \"admin@deeamo.com\") return \"DEEAMO 讲师\";\n\n      try {\n        // 1. 优先查 DEEAMO_REGISTERED_USERS_DB（支持数组或对象两种存储结构）\n        const regRaw = localStorage.getItem(USERS_DB_KEY);\n        if (regRaw) {\n          const parsed = JSON.parse(regRaw);\n          if (Array.isArray(parsed)) {\n            const hit = parsed.find((u) => u && u.email && u.email.toLowerCase() === target);\n            if (hit && hit.name) return hit.name;\n          } else if (parsed && typeof parsed === \"object\") {\n            const hitObj = parsed[target] || Object.values(parsed).find((u) => u && u.email && u.email.toLowerCase() === target);\n            if (hitObj && hitObj.name) return hitObj.name;\n          }\n        }\n\n        // 2. 兜底查历史注册缓存（兼容常见注册键名）\n        const legacyName = localStorage.getItem(\"DEEAMO_USER_NAME_\" + target) || localStorage.getItem(\"dojo_user_name\");\n        if (legacyName && legacyName.trim()) return legacyName.trim();\n      } catch (e) {}\n      return \"\";\n    }\n\n    // 注册时调用此方法可将账号信息永久写入本地注册库，确保后续直接登录时昵称一致\n    window.saveRegisteredUserProfile = function (email, name) {\n      if (!email || !name) return;\n      const target = email.trim().toLowerCase();\n      const cleanName = name.trim();\n      try {\n        let list = [];\n        const raw = localStorage.getItem(USERS_DB_KEY);\n        if (raw) {\n          const parsed = JSON.parse(raw);\n          list = Array.isArray(parsed) ? parsed : Object.values(parsed || {});\n        }\n        const existing = list.find((u) => u && u.email && u.email.toLowerCase() === target);\n        if (existing) {\n          existing.name = cleanName;\n        } else {\n          const d = new Date();\n          const pad = (n) => String(n).padStart(2, \"0\");\n          list.push({\n            email: target,\n            name: cleanName,\n            createdAt: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`\n          });\n        }\n        localStorage.setItem(USERS_DB_KEY, JSON.stringify(list));\n        localStorage.setItem(\"DEEAMO_USER_NAME_\" + target, cleanName);\n      } catch (e) {}\n    };\n\n    window.getCurrentUser = function () {\n      try {\n        const raw = localStorage.getItem(STORAGE_KEY);\n        if (raw) {\n          const userObj = JSON.parse(raw);\n          if (userObj && userObj.email) {\n            const prefix = userObj.email.split(\"@\")[0].toUpperCase();\n            const registeredName = resolveRegisteredNameByEmail(userObj.email);\n            // 若当前显示名只是邮箱前缀，且注册库中有真实昵称（如“江江”），自动修正并同步\n            if (registeredName && (!userObj.name || userObj.name.toUpperCase() === prefix)) {\n              userObj.name = registeredName;\n              localStorage.setItem(STORAGE_KEY, JSON.stringify(userObj));\n            } else if (userObj.name && userObj.name.toUpperCase() !== prefix && userObj.role !== \"admin\") {\n              // 若当前已是真实昵称，顺手同步进注册库防止丢失\n              window.saveRegisteredUserProfile(userObj.email, userObj.name);\n            }\n          }\n          return userObj;\n        }\n\n        if (localStorage.getItem(\"dojo_logged_in\") === \"true\") {\n          const email = localStorage.getItem(\"dojo_user_email\") || \"\";\n          const isAdmin = email.toLowerCase() === \"admin@deeamo.com\";\n          const registeredName = resolveRegisteredNameByEmail(email);\n          const resolvedName = isAdmin\n            ? \"DEEAMO 讲师\"\n            : registeredName || email.split(\"@\")[0].toUpperCase() || \"学员\";\n\n          const normalized = {\n            email: email,\n            name: resolvedName,\n            role: isAdmin ? \"admin\" : \"student\"\n          };\n          localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));\n          return normalized;\n        }\n      } catch (e) {}\n      return null;\n    };\n\n    window.logoutGlobalUser = function () {\n      localStorage.removeItem(STORAGE_KEY);\n      localStorage.removeItem(\"dojo_logged_in\");\n      localStorage.removeItem(\"dojo_user_email\");\n      syncGlobalAuthUI();\n      window.dispatchEvent(new CustomEvent(\"deeamo:auth-changed\", { detail: null }));\n\n      const path = window.location.pathname || \"\";\n      if (path.includes(\"/checkout\") || path.includes(\"/profile\")) {\n        window.location.href = \"/\";\n      }\n    };\n\n    function findLoginTriggers() {\n      const explicit = Array.from(document.querySelectorAll(\".global-auth-trigger\"));\n      if (explicit.length > 0) return explicit;\n\n      return Array.from(document.querySelectorAll(\"header a, header button, nav a, nav button\")).filter((el) => {\n        if (el.closest(\".auth-dropdown-wrap\")) return false;\n        const txt = el.textContent.trim();\n        return txt === \"登录\" || txt === \"学员登录\";\n      });\n    }\n\n    function syncGlobalAuthUI() {\n      if (isSyncing) return;\n      isSyncing = true;\n\n      try {\n        const user = window.getCurrentUser();\n        const triggers = findLoginTriggers();\n\n        triggers.forEach((trigger) => {\n          trigger.style.cursor = \"pointer\";\n          trigger.style.whiteSpace = \"nowrap\";\n          if (trigger.tagName === \"A\" && !trigger.getAttribute(\"href\")) {\n            trigger.setAttribute(\"href\", LOGIN_PAGE_URL);\n          }\n\n          const nextWrap =\n            trigger.nextElementSibling && trigger.nextElementSibling.classList.contains(\"auth-dropdown-wrap\")\n              ? trigger.nextElementSibling\n              : null;\n\n          if (!user) {\n            trigger.style.display = \"\";\n            if (nextWrap) nextWrap.remove();\n          } else {\n            trigger.style.display = \"none\";\n            const isAdmin = user.role === \"admin\";\n            const roleText = isAdmin ? \"★ 管理员\" : \"用户\";\n\n            let wrap = nextWrap;\n            if (!wrap) {\n              wrap = document.createElement(\"div\");\n              wrap.className = \"auth-dropdown-wrap\";\n              trigger.insertAdjacentElement(\"afterend\", wrap);\n            }\n\n            let pill = wrap.querySelector(\".auth-identity-pill\");\n            if (!pill) {\n              pill = document.createElement(\"div\");\n              wrap.appendChild(pill);\n            }\n            pill.className = \"auth-identity-pill\" + (isAdmin ? \" is-admin\" : \"\");\n            pill.innerHTML = `\n              <span class=\"auth-role-chip ${isAdmin ? \"is-admin\" : \"\"}\">${roleText}</span>\n              <span>${user.name}</span>\n              <span style=\"font-size:10px;opacity:0.65;\">▼</span>\n            `;\n\n            let menu = wrap.querySelector(\".auth-pop-menu\");\n            if (!menu) {\n              menu = document.createElement(\"div\");\n              menu.className = \"auth-pop-menu\";\n              wrap.appendChild(menu);\n            }\n            menu.innerHTML = `\n              <div class=\"auth-pop-info\">\n                <strong>当前身份：${isAdmin ? \"讲师管理员\" : \"普通用户\"}</strong>\n                <span>${user.email}</span>\n              </div>\n              <a href=\"${PROFILE_PAGE_URL}\" class=\"auth-pop-btn is-profile\" data-auth-profile=\"1\">\n                <span>${isAdmin ? \"★ 讲师工作台与主页\" : \"👤 我的个人主页\"}</span>\n              </a>\n              <a href=\"${LOGIN_PAGE_URL}\" class=\"auth-pop-btn\" data-auth-switch=\"1\">\n                <span>⇄ 切换账号</span>\n              </a>\n              <button type=\"button\" class=\"auth-pop-btn is-logout\" data-auth-logout=\"1\">\n                <span>⏻ 退出登录</span>\n              </button>\n            `;\n          }\n        });\n\n        const checkoutEmail = document.querySelector(\".checkout-email\");\n        if (checkoutEmail && user && !checkoutEmail.value) {\n          checkoutEmail.value = user.email;\n        }\n      } finally {\n        isSyncing = false;\n      }\n    }\n\n    function enforceCheckoutGuard() {\n      if (window.location.pathname.includes(\"/checkout\") && !window.getCurrentUser()) {\n        window.location.href = `${LOGIN_PAGE_URL}?redirect=/checkout`;\n      }\n    }\n\n    if (!window.__GLOBAL_AUTH_CLEAN_BOUND__) {\n      window.__GLOBAL_AUTH_CLEAN_BOUND__ = true;\n\n      document.addEventListener(\n        \"click\",\n        function (e) {\n          const checkoutLink = e.target.closest('a[href*=\"/checkout\"], .go-checkout-btn');\n          if (checkoutLink && !window.getCurrentUser()) {\n            e.preventDefault();\n            e.stopPropagation();\n            window.location.href = `${LOGIN_PAGE_URL}?redirect=/checkout`;\n            return;\n          }\n\n          const isTrigger = findLoginTriggers().some((t) => t.contains(e.target));\n          if (isTrigger) {\n            e.preventDefault();\n            e.stopPropagation();\n            const currentPath = window.location.pathname || \"/\";\n            const target = currentPath.includes(LOGIN_PAGE_URL)\n              ? LOGIN_PAGE_URL\n              : `${LOGIN_PAGE_URL}?redirect=${encodeURIComponent(currentPath)}`;\n            window.location.href = target;\n            return;\n          }\n\n          const pill = e.target.closest(\".auth-identity-pill\");\n          if (pill) {\n            e.preventDefault();\n            e.stopPropagation();\n            const menu = pill.parentElement.querySelector(\".auth-pop-menu\");\n            if (menu) menu.classList.toggle(\"is-open\");\n            return;\n          }\n\n          const profileBtn = e.target.closest(\"[data-auth-profile]\");\n          if (profileBtn) {\n            e.preventDefault();\n            e.stopPropagation();\n            document.querySelectorAll(\".auth-pop-menu\").forEach((m) => m.classList.remove(\"is-open\"));\n            const link = document.createElement(\"a\");\n            link.href = PROFILE_PAGE_URL;\n            document.body.appendChild(link);\n            link.click();\n            link.remove();\n            return;\n          }\n\n          const switchBtn = e.target.closest(\"[data-auth-switch]\");\n          if (switchBtn) {\n            e.preventDefault();\n            e.stopPropagation();\n            const currentPath = window.location.pathname || \"/\";\n            window.location.href = `${LOGIN_PAGE_URL}?redirect=${encodeURIComponent(currentPath)}`;\n            return;\n          }\n\n          const logoutBtn = e.target.closest(\"[data-auth-logout]\");\n          if (logoutBtn) {\n            e.preventDefault();\n            e.stopPropagation();\n            window.logoutGlobalUser();\n            return;\n          }\n\n          if (!e.target.closest(\".auth-dropdown-wrap\")) {\n            document.querySelectorAll(\".auth-pop-menu\").forEach((m) => m.classList.remove(\"is-open\"));\n          }\n        },\n        true\n      );\n\n      document.addEventListener(\"keydown\", function (e) {\n        if (e.key !== \"Enter\") return;\n        const searchInput = e.target.closest(\n          'header input[type=\"text\"], header input:not([type]), nav input, .nav-search-input, input[placeholder*=\"搜索\"]'\n        );\n        if (!searchInput) return;\n        if (window.location.pathname.includes(\"/forum\")) return;\n\n        e.preventDefault();\n        const kw = searchInput.value.trim();\n        const targetUrl = kw ? `/forum?q=${encodeURIComponent(kw)}` : \"/forum\";\n        const link = document.createElement(\"a\");\n        link.href = targetUrl;\n        document.body.appendChild(link);\n        link.click();\n        link.remove();\n      });\n\n      setInterval(() => {\n        syncGlobalAuthUI();\n        enforceCheckoutGuard();\n      }, 600);\n\n      window.addEventListener(\"storage\", function (e) {\n        if (e.key === STORAGE_KEY || e.key === \"dojo_logged_in\" || e.key === USERS_DB_KEY) {\n          syncGlobalAuthUI();\n          enforceCheckoutGuard();\n        }\n      });\n\n      window.addEventListener(\"popstate\", () => {\n        setTimeout(() => {\n          syncGlobalAuthUI();\n          enforceCheckoutGuard();\n        }, 150);\n      });\n    }\n\n    syncGlobalAuthUI();\n    enforceCheckoutGuard();\n  })();\n"}</Script></>);
            }
          

      const Page = (_props: { system: any; }) => {
return <Body
className={`w-element`}>
<div
className={`w-element cc8b5v3 csl6vw5 c186ifqb c1v8oixt crssebf c13fbvb9 cmvl7qv c104dzh9 cdyn38p cog6ts0 cnk7klv`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c1izlbed cg5ohke cdyn38p clfl6yx c8dcg30`}>
<div
className={`w-element c104dzh9 c1izlbed cdyn38p cpywj20 cr6lwu0`}>
<Link
className={`w-element c1md3epk`}>
<Image
src={"/assets/logo-deeamo_J8ZHBv-R8B_bOy3d_q16y.png"}
className={`w-image c4a3yu8`} />
</Link>
</div>
<div
className={`w-element c104dzh9 c1izlbed cdyn38p c1o9myb1 cv8j61y`}>
<HtmlEmbed
clientOnly={true}
executeScriptOnCanvas={true}
code={"<style>\n  @import url(\"https://fonts.googleapis.com/css2?family=Anton&display=swap\");\n\n  .dojo-nav-dropdown {\n    position: relative;\n    display: inline-block;\n    font-family: Arial, Roboto, sans-serif;\n  }\n\n  .dojo-courses-trigger {\n    display: inline-flex;\n    align-items: center;\n    gap: 6px;\n    padding: 7px 14px;\n    border-radius: 999px;\n    background: transparent;\n    border: none;\n    font-family: \"Courier New\", Courier, monospace;\n    font-size: 12px;\n    font-weight: 700;\n    letter-spacing: 0.06em;\n    color: #18181B;\n    cursor: pointer;\n    transition: background 0.2s ease;\n  }\n\n  .dojo-nav-dropdown:hover .dojo-courses-trigger,\n  .dojo-nav-dropdown.is-open .dojo-courses-trigger {\n    background: rgba(0, 0, 0, 0.08);\n  }\n\n  .dojo-nav-dropdown::after {\n    content: \"\";\n    position: absolute;\n    left: 0;\n    top: 100%;\n    width: 100%;\n    height: 16px;\n  }\n\n  .dojo-mega-panel {\n    position: absolute;\n    top: calc(100% + 12px);\n    left: -16px;\n    width: 780px;\n    background: #FFFFFF;\n    border: 2px solid #18181B;\n    border-radius: 16px;\n    box-shadow: 6px 6px 0px #18181B;\n    display: grid;\n    grid-template-columns: 310px 1fr;\n    overflow: hidden;\n    opacity: 0;\n    visibility: hidden;\n    transform: translateY(8px);\n    transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.22s ease;\n    z-index: 9999;\n    text-align: left;\n  }\n\n  .dojo-nav-dropdown:hover .dojo-mega-panel,\n  .dojo-nav-dropdown.is-open .dojo-mega-panel {\n    opacity: 1;\n    visibility: visible;\n    transform: translateY(0);\n  }\n\n  .dojo-mega-left {\n    padding: 18px 16px;\n    border-right: 1px solid rgba(0, 0, 0, 0.1);\n    display: flex;\n    flex-direction: column;\n    justify-content: space-between;\n    gap: 4px;\n  }\n\n  .dojo-course-row {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 10px;\n    padding: 8px 14px;\n    border-radius: 10px;\n    text-decoration: none;\n    color: #18181B;\n    cursor: pointer;\n    transition: background 0.15s ease, color 0.15s ease;\n  }\n\n  .dojo-course-row-title {\n    font-family: \"Anton\", sans-serif;\n    font-size: 16px;\n    line-height: 1.08;\n    letter-spacing: 0.02em;\n    text-transform: uppercase;\n  }\n\n  .dojo-course-row-tag {\n    font-family: \"Courier New\", Courier, monospace;\n    font-size: 11px;\n    font-weight: 700;\n    color: #52525B;\n    text-align: right;\n    line-height: 1.15;\n    white-space: nowrap;\n  }\n\n  .dojo-course-row.active {\n    background: #111111;\n    color: #FFFFFF;\n  }\n\n  .dojo-course-row.active .dojo-course-row-tag {\n    color: #FF2415;\n  }\n\n  .dojo-mega-all-btn {\n    margin-top: 10px;\n    display: block;\n    width: 100%;\n    box-sizing: border-box;\n    background: #FF2415;\n    color: #111111;\n    text-decoration: none;\n    font-family: \"Anton\", sans-serif;\n    font-size: 14px;\n    letter-spacing: 0.04em;\n    padding: 12px 16px;\n    border-radius: 10px;\n    transition: transform 0.15s ease, background 0.15s ease;\n  }\n\n  .dojo-mega-all-btn:hover {\n    background: #e01e0f;\n    transform: translateY(-1px);\n  }\n\n  .dojo-mega-right {\n    padding: 20px 22px;\n    display: flex;\n    flex-direction: column;\n    background: #FFFFFF;\n  }\n\n  .dojo-preview-cover {\n    width: 100%;\n    height: 210px;\n    border-radius: 12px;\n    object-fit: cover;\n    background: #18181B;\n    margin-bottom: 18px;\n    border: 1px solid rgba(0, 0, 0, 0.1);\n  }\n\n  .dojo-preview-title {\n    font-family: \"Anton\", sans-serif;\n    font-size: 32px;\n    line-height: 1.02;\n    color: #18181B;\n    margin: 0 0 6px 0;\n    text-transform: uppercase;\n  }\n\n  .dojo-preview-sub {\n    font-family: \"Anton\", sans-serif;\n    font-style: italic;\n    font-size: 14px;\n    letter-spacing: 0.03em;\n    color: #E62415;\n    margin: 0 0 12px 0;\n    text-transform: uppercase;\n  }\n\n  .dojo-preview-desc {\n    font-size: 13.5px;\n    line-height: 1.55;\n    color: #52525B;\n    margin: 0 0 14px 0;\n  }\n\n  .dojo-preview-meta {\n    font-family: \"Courier New\", Courier, monospace;\n    font-size: 12px;\n    font-weight: 700;\n    color: #71717A;\n    margin-top: auto;\n  }\n</style>\n\n<div class=\"dojo-nav-dropdown\" id=\"dojo-nav-dropdown\">\n  <button type=\"button\" class=\"dojo-courses-trigger\" id=\"dojo-courses-btn\">\n    <span id=\"dojo-courses-label\">COURSES</span>\n    <span>▾</span>\n  </button>\n\n  <div class=\"dojo-mega-panel\">\n    <div class=\"dojo-mega-left\" id=\"dojo-mega-list\">\n      <div class=\"dojo-course-list-items\">\n        <a href=\"#courses\" class=\"dojo-course-row\" data-idx=\"0\">\n          <span class=\"dojo-course-row-title\">FIRE MASTER</span>\n          <span class=\"dojo-course-row-tag\">$49</span>\n        </a>\n        <a href=\"#courses\" class=\"dojo-course-row\" data-idx=\"1\">\n          <span class=\"dojo-course-row-title\">EXPLOSION</span>\n          <span class=\"dojo-course-row-tag\">$29</span>\n        </a>\n        <a href=\"#courses\" class=\"dojo-course-row active\" data-idx=\"2\">\n          <span class=\"dojo-course-row-title\">EPIC FX</span>\n          <span class=\"dojo-course-row-tag\">$699</span>\n        </a>\n        <a href=\"#courses\" class=\"dojo-course-row\" data-idx=\"3\">\n          <span class=\"dojo-course-row-title\">FORGE YOUR STYLE</span>\n          <span class=\"dojo-course-row-tag\">$449</span>\n        </a>\n        <a href=\"#courses\" class=\"dojo-course-row\" data-idx=\"4\">\n          <span class=\"dojo-course-row-title\">COMPOSITION &amp;<br>STORYBOARD</span>\n          <span class=\"dojo-course-row-tag\">STYLE<br>BONUS</span>\n        </a>\n        <a href=\"#courses\" class=\"dojo-course-row\" data-idx=\"5\">\n          <span class=\"dojo-course-row-title\">PERSPECTIVE</span>\n          <span class=\"dojo-course-row-tag\">STYLE BONUS</span>\n        </a>\n        <a href=\"#courses\" class=\"dojo-course-row\" data-idx=\"6\">\n          <span class=\"dojo-course-row-title\">COLOR SAMURAI</span>\n          <span class=\"dojo-course-row-tag\">$449</span>\n        </a>\n        <a href=\"#courses\" class=\"dojo-course-row\" data-idx=\"7\">\n          <span class=\"dojo-course-row-title\">COMPOSITING</span>\n          <span class=\"dojo-course-row-tag\">PACK ONLY</span>\n        </a>\n        <a href=\"#courses\" class=\"dojo-course-row\" data-idx=\"8\">\n          <span class=\"dojo-course-row-title\">SAKUGA</span>\n          <span class=\"dojo-course-row-tag\">$599</span>\n        </a>\n      </div>\n\n      <a href=\"#courses\" class=\"dojo-mega-all-btn\" id=\"dojo-mega-all-btn\">SEE THE WHOLE CATALOGUE →</a>\n    </div>\n\n    <div class=\"dojo-mega-right\">\n      <img class=\"dojo-preview-cover\" id=\"dojo-pv-img\" src=\"https://dojo.deeamo.fr/images/epique.jpg\" alt=\"Course Preview\">\n      <h4 class=\"dojo-preview-title\" id=\"dojo-pv-title\">EPIC FX</h4>\n      <p class=\"dojo-preview-sub\" id=\"dojo-pv-sub\">BRING THE CHAOS TO LIFE.</p>\n      <p class=\"dojo-preview-desc\" id=\"dojo-pv-desc\">Even from zero: Animate from A to Z, then 44 FX to create. Laser, liquid, smoke, impact, reflections.</p>\n      <div class=\"dojo-preview-meta\" id=\"dojo-pv-meta\">14+ h · 90+ videos · 8 modules</div>\n    </div>\n  </div>\n</div>\n\n<script>\n  (function () {\n    const coursesData = [\n      {\n        en: {\n          rowTitle: \"FIRE MASTER\",\n          rowTag: \"$49\",\n          title: \"FIRE MASTER\",\n          sub: \"MASTER THE FLAME FROM SCRATCH.\",\n          desc: \"Shapes, timing, heat, dissipation: learn to animate realistic and stylized fire with full control.\",\n          meta: \"1.5+ h · 15 lessons · 5 workshops\"\n        },\n        zh: {\n          rowTitle: \"火焰大师\",\n          rowTag: \"$49\",\n          title: \"火焰大师\",\n          sub: \"从零开始全面掌控火焰特效。\",\n          desc: \"形态、节奏、热浪与消散：全面掌控写实与风格化火焰动画的制作秘诀。\",\n          meta: \"1.5+ 小时 · 15 节课程 · 5 个实战案例\"\n        },\n        img: \"https://dojo.deeamo.fr/images/fire.jpg\"\n      },\n      {\n        en: {\n          rowTitle: \"EXPLOSION\",\n          rowTag: \"$29\",\n          title: \"EXPLOSION\",\n          sub: \"THE BOOM THAT GETS A REACTION.\",\n          desc: \"Flash, impact, expansion, smoke: the full explosion, A to Z.\",\n          meta: \"40 min · 9 lessons · 7 workshops\"\n        },\n        zh: {\n          rowTitle: \"极致爆破\",\n          rowTag: \"$29\",\n          title: \"极致爆破\",\n          sub: \"极具冲击力的震撼爆炸。\",\n          desc: \"闪光帧、冲击波、膨胀与烟雾：从零到一完整拆解炸裂感爆破全流程。\",\n          meta: \"40 分钟 · 9 节课程 · 7 个实战案例\"\n        },\n        img: \"https://dojo.deeamo.fr/images/explosion.jpg\"\n      },\n      {\n        en: {\n          rowTitle: \"EPIC FX\",\n          rowTag: \"$699\",\n          title: \"EPIC FX\",\n          sub: \"BRING THE CHAOS TO LIFE.\",\n          desc: \"Even from zero: Animate from A to Z, then 44 FX to create. Laser, liquid, smoke, impact, reflections.\",\n          meta: \"14+ h · 90+ videos · 8 modules\"\n        },\n        zh: {\n          rowTitle: \"史诗级特效\",\n          rowTag: \"$699\",\n          title: \"史诗级特效\",\n          sub: \"赋予混沌狂暴以生命力。\",\n          desc: \"零基础也能从头学起，亲手打造 44 组高燃特效：激光、流体、烟雾、打击感与光影反射。\",\n          meta: \"14+ 小时 · 90+ 节视频 · 8 大模块\"\n        },\n        img: \"https://dojo.deeamo.fr/images/epique.jpg\"\n      },\n      {\n        en: {\n          rowTitle: \"FORGE YOUR STYLE\",\n          rowTag: \"$449\",\n          title: \"FORGE YOUR STYLE\",\n          sub: \"FIND YOUR SIGNATURE.\",\n          desc: \"A visual signature people recognise before they see your name. A 90-day quest.\",\n          meta: \"17+ h · 110+ videos\"\n        },\n        zh: {\n          rowTitle: \"锻造个人画风\",\n          rowTag: \"$449\",\n          title: \"锻造个人画风\",\n          sub: \"找到你独一无二的视觉签名。\",\n          desc: \"90 天系统蜕变之旅：建立让观众未见其名先识其画的个人标志性视觉风格。\",\n          meta: \"17+ 小时 · 110+ 节视频\"\n        },\n        img: \"https://dojo.deeamo.fr/images/style.jpg\"\n      },\n      {\n        en: {\n          rowTitle: \"COMPOSITION &<br>STORYBOARD\",\n          rowTag: \"STYLE<br>BONUS\",\n          title: \"COMPOSITION & STORYBOARD\",\n          sub: \"SHOTS THAT GUIDE THE EYE.\",\n          desc: \"Framing, readability, staging: your FX serves the shot and reads at first glance.\",\n          meta: \"Included in Forge Your Style\"\n        },\n        zh: {\n          rowTitle: \"构图与分镜设计\",\n          rowTag: \"画风课<br>附赠\",\n          title: \"构图与分镜设计\",\n          sub: \"引导视觉焦点的镜头语言。\",\n          desc: \"取景构图、画面可读性与舞台调度：让特效服务于整体镜头，一眼清晰易读。\",\n          meta: \"已包含在《锻造个人画风》中\"\n        },\n        img: \"https://dojo.deeamo.fr/images/composition.jpg\"\n      },\n      {\n        en: {\n          rowTitle: \"PERSPECTIVE\",\n          rowTag: \"STYLE BONUS\",\n          title: \"PERSPECTIVE\",\n          sub: \"THE 3RD DIMENSION.\",\n          desc: \"Place your effects in space: depth, volume, FX that come at the camera.\",\n          meta: \"Included in Forge Your Style\"\n        },\n        zh: {\n          rowTitle: \"空间透视法则\",\n          rowTag: \"随画风课附赠\",\n          title: \"空间透视法则\",\n          sub: \"突破平面的三维空间感。\",\n          desc: \"把特效真正放进三维空间：景深、体积感以及迎面冲向镜头的透视张力。\",\n          meta: \"已包含在《锻造个人画风》中\"\n        },\n        img: \"https://dojo.deeamo.fr/images/perspective.jpg\"\n      },\n      {\n        en: {\n          rowTitle: \"COLOR SAMURAI\",\n          rowTag: \"$449\",\n          title: \"COLOR SAMURAI\",\n          sub: \"CREATE YOUR MOODS.\",\n          desc: \"Shadows, light, gradients, moods: your palette makes people feel what you want.\",\n          meta: \"8.5+ h · 72 videos · 8 modules\"\n        },\n        zh: {\n          rowTitle: \"色彩武士\",\n          rowTag: \"$449\",\n          title: \"色彩武士\",\n          sub: \"掌控画面情绪的色彩哲学。\",\n          desc: \"光影明暗、渐变层次与氛围营造：用极具张力的色彩搭配直击观众情绪。\",\n          meta: \"8.5+ 小时 · 72 节视频 · 8 大模块\"\n        },\n        img: \"https://dojo.deeamo.fr/images/color.jpg\"\n      },\n      {\n        en: {\n          rowTitle: \"COMPOSITING\",\n          rowTag: \"PACK ONLY\",\n          title: \"COMPOSITING\",\n          sub: \"THE FINISHING TOUCH.\",\n          desc: \"Glow, light, integration: your shot goes from “clean” to “wow”.\",\n          meta: \"6.5+ h · 70 videos · 7 steps\"\n        },\n        zh: {\n          rowTitle: \"后期合成\",\n          rowTag: \"仅限全套合集\",\n          title: \"后期合成\",\n          sub: \"点石成金的最终质感。\",\n          desc: \"辉光、光效与画面融合：让你的镜头从“干净利落”跃升至“惊艳全场”。\",\n          meta: \"6.5+ 小时 · 70 节视频 · 7 大步骤\"\n        },\n        img: \"https://dojo.deeamo.fr/images/compositing.jpg\"\n      },\n      {\n        en: {\n          rowTitle: \"SAKUGA\",\n          rowTag: \"$599\",\n          title: \"SAKUGA\",\n          sub: \"THE JAPANESE ANIME STYLE.\",\n          desc: \"Impact frames, speed lines, shakecam: the shots people pause to watch.\",\n          meta: \"9+ h · 60 videos · 14 sequences\"\n        },\n        zh: {\n          rowTitle: \"作画疯魔 (SAKUGA)\",\n          rowTag: \"$599\",\n          title: \"作画疯魔 (SAKUGA)\",\n          sub: \"纯正日式热血动画美学。\",\n          desc: \"黑白张力帧、速度线与镜头震动：打造让人忍不住逐帧暂停拉片的名场面。\",\n          meta: \"9+ 小时 · 60 节视频 · 14 组高燃镜头\"\n        },\n        img: \"https://dojo.deeamo.fr/images/sakuga.jpg\"\n      }\n    ];\n\n    let activeIdx = 2;\n\n    function getCurrentLang() {\n      return (localStorage.getItem(\"dojo_lang\") === \"zh\") ? \"zh\" : \"en\";\n    }\n\n    function renderMegaMenuLanguage() {\n      const lang = getCurrentLang();\n      const label = document.getElementById(\"dojo-courses-label\");\n      const allBtn = document.getElementById(\"dojo-mega-all-btn\");\n      const rows = document.querySelectorAll(\"#dojo-mega-list .dojo-course-row\");\n\n      if (label) label.textContent = (lang === \"zh\") ? \"全部课程\" : \"COURSES\";\n      if (allBtn) allBtn.textContent = (lang === \"zh\") ? \"查看完整课程目录 →\" : \"SEE THE WHOLE CATALOGUE →\";\n\n      rows.forEach(function (row) {\n        const idx = parseInt(row.dataset.idx, 10);\n        const item = coursesData[idx];\n        if (!item) return;\n        const data = item[lang];\n        const titleEl = row.querySelector(\".dojo-course-row-title\");\n        const tagEl = row.querySelector(\".dojo-course-row-tag\");\n        if (titleEl) titleEl.innerHTML = data.rowTitle;\n        if (tagEl) tagEl.innerHTML = data.rowTag;\n      });\n\n      updatePreviewCard(activeIdx);\n    }\n\n    function updatePreviewCard(idx) {\n      activeIdx = idx;\n      const lang = getCurrentLang();\n      const item = coursesData[idx];\n      if (!item) return;\n      const data = item[lang];\n\n      const pvImg = document.getElementById(\"dojo-pv-img\");\n      const pvTitle = document.getElementById(\"dojo-pv-title\");\n      const pvSub = document.getElementById(\"dojo-pv-sub\");\n      const pvDesc = document.getElementById(\"dojo-pv-desc\");\n      const pvMeta = document.getElementById(\"dojo-pv-meta\");\n\n      if (pvImg && pvImg.getAttribute(\"src\") !== item.img) pvImg.src = item.img;\n      if (pvTitle) pvTitle.textContent = data.title;\n      if (pvSub) pvSub.textContent = data.sub;\n      if (pvDesc) pvDesc.textContent = data.desc;\n      if (pvMeta) pvMeta.textContent = data.meta;\n    }\n\n    function initMegaMenu() {\n      const dropdown = document.getElementById(\"dojo-nav-dropdown\");\n      const btn = document.getElementById(\"dojo-courses-btn\");\n      const rows = document.querySelectorAll(\"#dojo-mega-list .dojo-course-row\");\n\n      if (!dropdown || !rows.length) return;\n\n      if (btn && !btn.dataset.bound) {\n        btn.dataset.bound = \"true\";\n        btn.addEventListener(\"click\", function (e) {\n          e.stopPropagation();\n          dropdown.classList.toggle(\"is-open\");\n        });\n        document.addEventListener(\"click\", function () {\n          dropdown.classList.remove(\"is-open\");\n        });\n      }\n\n      rows.forEach(function (row) {\n        if (row.dataset.bound) return;\n        row.dataset.bound = \"true\";\n\n        row.addEventListener(\"mouseenter\", function () {\n          rows.forEach(function (r) { r.classList.remove(\"active\"); });\n          row.classList.add(\"active\");\n          const idx = parseInt(row.dataset.idx, 10);\n          updatePreviewCard(idx);\n        });\n      });\n\n      const langSwitch = document.getElementById(\"dojo-lang-switch\");\n      if (langSwitch && !langSwitch.dataset.megaBound) {\n        langSwitch.dataset.megaBound = \"true\";\n        langSwitch.addEventListener(\"click\", function () {\n          setTimeout(renderMegaMenuLanguage, 30);\n        });\n      }\n\n      renderMegaMenuLanguage();\n    }\n\n    initMegaMenu();\n    setTimeout(initMegaMenu, 500);\n  })();\n</script>"}
className={`w-html-embed`} />
<Link
href={"/#pack"}
className={`w-element c1t0hfj c1d5dzjf csi5j4c c1md3epk czy0c1a`}>
{"FULL PACK"}
</Link>
<Link
href={"/#trial"}
className={`w-element c1t0hfj c1d5dzjf csi5j4c c1md3epk czy0c1a`}>
{"FREE"}
</Link>
<Link
href={"/#contact"}
className={`w-element c1t0hfj c1d5dzjf csi5j4c c1md3epk czy0c1a`}>
{"CONTACT"}
</Link>
<Link
href={"/student-login"}
className={`w-element c1t0hfj c1d5dzjf csi5j4c c1md3epk czy0c1a ${"global-auth-trigger"}`}>
{"STUDENT LOGIN"}
</Link>
</div>
<div
className={`w-element c104dzh9 cl7d0ek c1u0nhwd cdyn38p cnk7klv c1izlbed`}>
<div
id={"dojo-lang-switch"}
className={`w-element c104dzh9 c1izlbed cdyn38p c8f6yia c1x2cl73 cfi5xza c7gjtl0 czgf5oy c1op22ig c1p3cwfo`}>
<Link
id={"lang-opt-en"}
className={`w-element c1md3epk ctwxbbp cdbgpvo czy0c1a c12yd2mc c1k97i06 c1rw8958 clwgh1k c1x2cl73 cfi5xza c7gjtl0 czgf5oy`}>
{"EN"}
</Link>
<Link
id={"lang-opt-cn"}
className={`w-element c1md3epk c12yd2mc c1k97i06 clwgh1k c1rw8958 cx15901 czy0c1a`}>
{"CN"}
</Link>
</div>
<Link
href={"/#pack"}
className={`w-element c1md3epk c6pxxaw c1m0byhp c1d5dzjf csi5j4c c1x2cl73 cfi5xza c7gjtl0 czgf5oy c1d0xrmh co0uohl cr0193s c12ewqk4 czy0c1a c1vq9g8n c5nio3s cv9snjb cjcb4d8 c1t7t7ja cw7r75l c2myjep c14yic7b czcw939 clctm31 c124gw9m`}>
{"UNLOCK EVERYTHING"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c76gre3 c1v8oixt cbvz0uh c14ecsp6 c1b5vsk ck5nxcg cb68ntr c104dzh9 c130af8q c120avlo`}>
<HtmlEmbed
code={"<video autoplay loop muted playsinline style=\"width:100%; height:100%; object-fit:cover;\">\n  <source src=\"https://dojo.deeamo.fr/videos/hero-dojo.mp4\" type=\"video/mp4\">\n</video>"}
className={`w-html-embed cjoytku csl6vw5 c1u6rkc6 cpgbe88 cd995yi c6nw9d c1vjvdrb c1v8oixt c1quut3c`} />
<div
className={`w-element cjoytku csl6vw5 c1u6rkc6 cpgbe88 cd995yi ca4i3kr c1iuspo9 c1vjvdrb`} />
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c1izlbed cg5ohke cdyn38p clfl6yx c8dcg30`}>
<div
className={`w-element c1ueq56l c104dzh9 c130af8q ch33qnu c1rcy7yp c1vird0b c76gre3 c8kpk63 cbortcg c1v8oixt`}>
<p
className={`w-element cwewqqu c1nt8z1c c1gk286r csi5j4c c1oacun0 c1ewos7o`}>
{"DEEAMO DOJO · 2D FX SCHOOL"}
</p>
<h2
className={`w-element cax5syv c9ynflj c19a3i83 c1xu5pz9 cwewqqu c1nt8z1c`}>
{"EVERY 2D"}
{""}
<br />
{""}
{"FX COURSE."}
{""}
<br />
{""}
<span
className={`w-element c1msitwj`}>
{"ONE ACCESS."}
</span>
</h2>
<p
className={`w-element c1d5dzjf c6zw3pk cc5blvx c12miwg1`}>
<span
className={`w-element`}>
{"FIRE · EXPLOSION · EPIC · STYLE · "}
<span
className={`w-element c1msitwj`}>
{"COLOR "}
</span>
{"· COMPOSITING · "}
<span
className={`w-element c1msitwj`}>
{"SAKUGA"}
</span>
</span>
</p>
<div
className={`w-element c104dzh9 c1izlbed cdyn38p cxmwtrb c2tjr1r`}>
<Link
href={"/#pack"}
className={`w-element c1md3epk c8voeqp c6pxxaw c1ser7bi c1y35qpz ctl9ge5 c10opg02 cuxm4yn c1x2cl73 cfi5xza c7gjtl0 czgf5oy csi5j4c czy0c1a c1vq9g8n c5nio3s cv9snjb cjcb4d8 c1t7t7ja clctm31 ch3dg6x`}>
<b
className={`w-element`}>
{"UNLOCK EVERYTHING · $1,690"}
</b>
</Link>
<Link
href={"/#courses"}
className={`w-element c1md3epk c12miwg1 c1txlqkr c1x2cl73 cfi5xza c7gjtl0 czgf5oy c1y35qpz c10opg02 ctl9ge5 cuxm4yn csi5j4c czy0c1a c8voeqp c1vq9g8n c5nio3s cv9snjb cjcb4d8 c1t7t7ja c81d2x cmsi74a`}>
<b
className={`w-element`}>
{"SEE THE COURSES"}
</b>
</Link>
</div>
<p
className={`w-element c1d5dzjf cex6ujg`}>
{"Lifetime access · 30-day guarantee · one payment or 12 instalments"}
</p>
</div>
</div>
</div>
<div
className={`w-element c1v8oixt c1n7yb3e c1yt2itj c104dzh9 cdyn38p c1b5vsk ck5nxcg`}>
<HtmlEmbed
code={"<style>\n  .ticker-track {\n    display: flex;\n    width: max-content;\n    animation: ticker-scroll 25s linear infinite;\n  }\n  .ticker-item {\n    display: flex;\n    align-items: center;\n    gap: 24px;\n    padding-right: 24px;\n    color: #FFFFFF;\n    font-size: 12px;\n    font-weight: 800;\n    letter-spacing: 0.08em;\n    white-space: nowrap;\n  }\n  .ticker-star { color: #E62415; }\n  @keyframes ticker-scroll {\n    0% { transform: translateX(0); }\n    100% { transform: translateX(-50%); }\n  }\n</style>\n<div class=\"ticker-track\">\n  <div class=\"ticker-item\">\n    <span>NETFLIX</span><span class=\"ticker-star\">✦</span>\n    <span>BLIZZARD</span><span class=\"ticker-star\">✦</span>\n    <span>BLUR STUDIO</span><span class=\"ticker-star\">✦</span>\n    <span>GUERRILLA GAMES</span><span class=\"ticker-star\">✦</span>\n    <span>UBISOFT</span><span class=\"ticker-star\">✦</span>\n    <span>APPLE</span><span class=\"ticker-star\">✦</span>\n    <span>NIKE</span><span class=\"ticker-star\">✦</span>\n    <span>ANKAMA</span><span class=\"ticker-star\">✦</span>\n    <span>PREDATOR: KILLER OF KILLERS</span><span class=\"ticker-star\">✦</span>\n  </div>\n  <!-- 复制一份完全相同的内容以实现无缝循环 -->\n  <div class=\"ticker-item\">\n    <span>NETFLIX</span><span class=\"ticker-star\">✦</span>\n    <span>BLIZZARD</span><span class=\"ticker-star\">✦</span>\n    <span>BLUR STUDIO</span><span class=\"ticker-star\">✦</span>\n    <span>GUERRILLA GAMES</span><span class=\"ticker-star\">✦</span>\n    <span>UBISOFT</span><span class=\"ticker-star\">✦</span>\n    <span>APPLE</span><span class=\"ticker-star\">✦</span>\n    <span>NIKE</span><span class=\"ticker-star\">✦</span>\n    <span>ANKAMA</span><span class=\"ticker-star\">✦</span>\n    <span>PREDATOR: KILLER OF KILLERS</span><span class=\"ticker-star\">✦</span>\n  </div>\n</div>\n"}
className={`w-html-embed`} />
</div>
<div
className={`w-element cdwlnt0 c4z8q8l c1b5vsk ck5nxcg c17m6a5y c1b8b538 c1m7wt9n c1mvpju4 c491u62`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c1izlbed cg5ohke cdyn38p clfl6yx c8dcg30`}>
<div
className={`w-element c104dzh9 c1izlbed crhyb4g co9wl5j c13ege06`}>
<div
className={`w-element`}>
<p
className={`w-element cwewqqu c1nt8z1c cvxvvpr cc8vrjc c1msitwj c1gir4vl`}>
{"Since 2017"}
</p>
<p
className={`w-element c1da5gjj c1nt8z1c c1gk286r csi5j4c coa35xx c1joagfh`}>
{"I TEACH WHAT I DO IN PRODUCTION"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element cwewqqu c1nt8z1c cvxvvpr cc8vrjc c1msitwj c1gir4vl`}>
{"+57h"}
</p>
<p
className={`w-element c1da5gjj c1nt8z1c c1gk286r csi5j4c coa35xx c1joagfh`}>
{"OF TRAINING"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element cwewqqu c1nt8z1c cvxvvpr cc8vrjc c1msitwj c1gir4vl`}>
{"+500"}
</p>
<p
className={`w-element c1da5gjj c1nt8z1c c1gk286r csi5j4c coa35xx c1joagfh`}>
{"VIDEO LESSONS"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element cwewqqu c1nt8z1c cvxvvpr cc8vrjc c1msitwj c1gir4vl`}>
{"Riot Games"}
</p>
<p
className={`w-element c1da5gjj c1nt8z1c c1gk286r csi5j4c coa35xx c1joagfh`}>
{"MY METHOD TRAINED ARTISTS THERE"}
</p>
</div>
</div>
</div>
<div
testimonials-wrapper={""}
id={"testimonials-wrapper"}
className={`w-element c104dzh9 c1o9myb1 cv8j61y c130af8q c1v8oixt c1b5vsk ck5nxcg`}>
<HtmlEmbed
code={"<style>\n  #testimonials-wrapper {\n    -webkit-mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent) !important;\n    mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent) !important;\n  }\n  #review-track-left {\n    display: flex !important;\n    width: max-content !important;\n    animation: scrollLeft 40s linear infinite !important;\n  }\n  #review-track-right {\n    display: flex !important;\n    width: max-content !important;\n    animation: scrollRight 45s linear infinite !important;\n  }\n  #review-track-left:hover,\n  #review-track-right:hover {\n    animation-play-state: paused !important;\n  }\n  @keyframes scrollLeft {\n    0% { transform: translateX(0); }\n    100% { transform: translateX(-50%); }\n  }\n  @keyframes scrollRight {\n    0% { transform: translateX(-50%); }\n    100% { transform: translateX(0); }\n  }\n</style>"}
className={`w-html-embed`} />
<div
review-track-left={""}
id={"review-track-left"}
className={`w-element c104dzh9 cc2fsko`}>
<div
className={`w-element c104dzh9 c1o9myb1 cv8j61y cc7wge3`}>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cdyn38p`}>
<p
className={`w-element c17bq154 c1q33qzz c1ffcbu3 c1quut3c cg5ohke c6pxxaw chp35na ca7u6fe chmi18c ccq7c26 csi5j4c`}>
<span
className={`w-element c1m0byhp c12pr5ya c1gk286r`}>
{"FOLLOWED WITHOUT SPEAKING FRENCH"}
</span>
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« I have taken numerous 2D FX courses over the years, but yours is hands down the best. It guides you step by step from Level 1, like leveling up in a video game. I don’t speak French and followed along with the audio muted, just watching your hand-drawn demos, and it was crystal clear. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"JEON JAE SEONG"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Self-taught · South Korea"}
</p>
</div>
</Link>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c17bq154 c1q33qzz c1ffcbu3 c1quut3c cg5ohke c6pxxaw chp35na ca7u6fe chmi18c ccq7c26 csi5j4c`}>
<span
className={`w-element c1gk286r c12pr5ya c1m0byhp`}>
{"HIRED AT RIOT GAMES"}
</span>
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c cvxvvpr c1h5vs6u`}>
{"« I’ve seen plenty of 2D courses, this is by far the best. In many others, you just watch someone draw, without the how or the why. Here, you learn why. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"BORIS"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Forge Your Style"}
</p>
</div>
</Link>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c1msitwj c13957er c1ffcbu3 c1quut3c cg5ohke`}>
{"★★★★★"}
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« Rather than spending 3 to 4 years at a private school paying off a loan, this method is really worth it. In a few days, I understood the principles of FX animation. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"MOTTO MBONGUE LOUIS"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Epic FX Pack"}
</p>
</div>
</Link>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c1msitwj c13957er c1ffcbu3 c1quut3c cg5ohke`}>
{"★★★★★"}
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« Moving through space, deformation and fusion are super interesting, and what I loved most was the impact frames. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"BILLY KHAMVONGSA"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"The Art of Sakuga"}
</p>
</div>
</Link>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c1msitwj c13957er c1ffcbu3 c1quut3c cg5ohke`}>
{"★★★★★"}
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« The step-by-step tutorials are clear and effective, the theory concise and well explained. Enough to build a solid workflow. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"ROMAIN DORIER"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Epic FX Pack"}
</p>
</div>
</Link>
<Link
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r ${"/forum"}`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c1msitwj c13957er c1ffcbu3 c1quut3c cg5ohke`}>
{"★★★★★"}
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« Really nice and easy to follow introduction course, had a ton of fun. Thank you very much for sharing your knowledge. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"SAIEL"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Intro course"}
</p>
</div>
</Link>
</div>
</div>
<div
review-track-right={""}
id={"review-track-right"}
className={`w-element c104dzh9 cc2fsko`}>
<div
className={`w-element c104dzh9 c1o9myb1 cv8j61y cc7wge3`}>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c1msitwj c13957er c1ffcbu3 c1quut3c cg5ohke`}>
{"★★★★★"}
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« Rather than spending 3 to 4 years at a private school paying off a loan, this method is really worth it. In a few days, I understood the principles of FX animation. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"MOTTO MBONGUE LOUIS"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Epic FX Pack"}
</p>
</div>
</Link>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c1msitwj c13957er c1ffcbu3 c1quut3c cg5ohke`}>
{"★★★★★"}
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« Moving through space, deformation and fusion are super interesting, and what I loved most was the impact frames. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"BILLY KHAMVONGSA"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"The Art of Sakuga"}
</p>
</div>
</Link>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c1msitwj c13957er c1ffcbu3 c1quut3c cg5ohke`}>
{"★★★★★"}
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« The step-by-step tutorials are clear and effective, the theory concise and well explained. Enough to build a solid workflow. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"ROMAIN DORIER"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Epic FX Pack"}
</p>
</div>
</Link>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c1msitwj c13957er c1ffcbu3 c1quut3c cg5ohke`}>
{"★★★★★"}
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« Really nice and easy to follow introduction course, had a ton of fun. Thank you very much for sharing your knowledge. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"SAIEL"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Intro course"}
</p>
</div>
</Link>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cdyn38p`}>
<p
className={`w-element c17bq154 c1q33qzz c1ffcbu3 c1quut3c cg5ohke c6pxxaw chp35na ca7u6fe chmi18c ccq7c26 csi5j4c`}>
<span
className={`w-element c1gk286r c12pr5ya c1m0byhp`}>
{"FOLLOWED WITHOUT SPEAKING FRENCH"}
</span>
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« I have taken numerous 2D FX courses over the years, but yours is hands down the best. It guides you step by step from Level 1, like leveling up in a video game. I don’t speak French and followed along with the audio muted, just watching your hand-drawn demos, and it was crystal clear. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"JEON JAE SEONG"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Self-taught · South Korea"}
</p>
</div>
</Link>
<Link
href={"/forum"}
className={`w-element csaupuk cypblkw c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c104dzh9 c130af8q cg5ohke czy0c1a c1xeb77a ct4ta9r`}>
<div
className={`w-element c104dzh9 cg5ohke c130af8q cbecs3`}>
<p
className={`w-element c17bq154 c1q33qzz c1ffcbu3 c1quut3c cg5ohke c6pxxaw chp35na ca7u6fe chmi18c ccq7c26 csi5j4c`}>
<span
className={`w-element c1gk286r c12pr5ya c1m0byhp`}>
{"HIRED AT RIOT GAMES"}
</span>
</p>
<p
className={`w-element c13957er c1ooa3k2 c1t0hfj c1e04msl c1nt8z1c c1h5vs6u`}>
{"« I’ve seen plenty of 2D courses, this is by far the best. In many others, you just watch someone draw, without the how or the why. Here, you learn why. »"}
</p>
</div>
<div
className={`w-element`}>
<p
className={`w-element c1kk24a7 cx15901`}>
{"BORIS"}
</p>
<p
className={`w-element c1gk286r cj60eag`}>
{"Forge Your Style"}
</p>
</div>
</Link>
</div>
</div>
</div>
</div>
<div
className={`w-element c4mp44p c1ky53tc c1b5vsk ck5nxcg c17m6a5y c1b8b538 c1m7wt9n c1bpwklm c491u62`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cbecs3 clfl6yx c8dcg30 cvxvvpr`}>
<div
className={`w-element cvg05qk co9ialk c9u1ac1 cq7x49l`}>
<p
className={`w-element c1gk286r csi5j4c cwcxm9s cj60eag c18rnzxe cwewqqu`}>
{"WHERE YOU MIGHT BE RIGHT NOW"}
</p>
<h2
className={`w-element cmjswmw c1sqclu3 cx15901 cax5syv`}>
{"YOU WORK LIKE CRAZY. "}
<span
className={`w-element c1msitwj cax5syv`}>
{"AND YOUR PORTFOLIO STAYS SILENT."}
</span>
</h2>
</div>
<div
id={"pain-cards-trigger"}
className={`w-element c1uplpdr cgp6dmr cwf6ek0 cla009f c1o9myb1 cv8j61y cr0efka`}>
<div
className={`w-element c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c9zqhix cr9ijci c1rw8958 clwgh1k c1xeb77a cluv8bl cd62tmj cmkqkv7`}>
<p
className={`w-element cho0evu c1mkn51s c1m7j4c9 c1xbi0p3 c19h1sqt c1msitwj c18rnzxe cwewqqu`}>
{"01"}
</p>
<h3
className={`w-element c1ldwkla c13mkzcl c1m7j4c9 c1xbi0p3 cm7rl4m cx15901 c18rnzxe cwewqqu`}>
{"YOU HAVE THE GEAR."}
</h3>
<p
className={`w-element cpxumfq c17x7o31 c10i0bk7 c1joagfh c13957er c1ooa3k2`}>
{"The tablet, Animate, the Adobe suite. Maybe even the degree. And still, you don’t know what else to do."}
</p>
</div>
<div
className={`w-element c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c9zqhix cr9ijci c1rw8958 clwgh1k c1xeb77a cluv8bl cd62tmj cmkqkv7`}>
<p
className={`w-element cho0evu c1mkn51s c1m7j4c9 c1xbi0p3 c19h1sqt c1msitwj c18rnzxe cwewqqu`}>
{"02"}
</p>
<h3
className={`w-element c1ldwkla c13mkzcl c1m7j4c9 c1xbi0p3 cm7rl4m cx15901 c18rnzxe cwewqqu`}>
{"YOU APPLY."}
</h3>
<p
className={`w-element cpxumfq c17x7o31 c10i0bk7 c1joagfh c13957er c1ooa3k2`}>
{"You send your portfolio. You barely get a reply. The jobs go to someone else."}
</p>
</div>
<div
className={`w-element c8f6yia ctxwvkm c7bm0u5 c1a4y5zf c37lfni c9zqhix cr9ijci c1rw8958 clwgh1k c1xeb77a cluv8bl cd62tmj cmkqkv7`}>
<p
className={`w-element cho0evu c1mkn51s c1m7j4c9 c1xbi0p3 c19h1sqt c1msitwj c18rnzxe cwewqqu`}>
{"03"}
</p>
<h3
className={`w-element c1ldwkla c13mkzcl c1m7j4c9 c1xbi0p3 cm7rl4m cx15901 c18rnzxe cwewqqu`}>
{"YOU'VE TRIED IT ALL."}
</h3>
<p
className={`w-element cpxumfq c17x7o31 c10i0bk7 c1joagfh c13957er c1ooa3k2`}>
{"Tutorials, streams, expert timelapses. Every time, the “aha”. And your portfolio? Back to square one."}
</p>
</div>
</div>
<h2
data-en={"THE PROBLEM ISN'T YOU. YOU SPENT HOURS MASTERING THE SOFTWARE.<span style='color:#FF2415'>NOT YET WHAT MAKES ANIMATION HOLD UP.</span>"}
data-zh={"问题不在你不够努力。你花了几百小时熟练操作软件，却<span style='color:#FF2415'>还没掌握真正让动画“站得住脚”的核心规律。</span>"}
className={`w-element cucsttd c13exn9m cqg5v15 cx15901 cax5syv`}>
{"THE PROBLEM ISN'T YOU. YOU"}
{""}
<br />
{""}
{"SPENT HOURS MASTERING THE SOFTWARE."}
<span
className={`w-element c1msitwj`}>
{"NOT YET WHAT"}
</span>
{""}
<br />
{""}
<span
className={`w-element c1msitwj`}>
{"MAKES ANIMATION HOLD UP."}
</span>
</h2>
</div>
</div>
<div
className={`w-element c2ts1bj c4mp44p c1ky53tc`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cbecs3 clfl6yx c8dcg30 cvxvvpr`}>
<div
className={`w-element`}>
<p
className={`w-element c1gu6zvo c1gk286r csi5j4c cwcxm9s c18rnzxe cwewqqu`}>
{"WHAT YOU LEARN"}
</p>
<h2
data-en={"ANIMATE. STYLISE. <span style='color:#FF2415'>COLOR. COMPOSITE.</span>"}
data-zh={"动态制作 · 风格塑造 · <span style='color:#FF2415'>色彩把控 · 后期合成。</span>"}
className={`w-element cdbgpvo cax5syv c1xbl263 c1sqclu3 c1nt8z1c cwewqqu`}>
{"ANIMATE. STYLISE."}
{""}
<br />
{""}
<span
className={`w-element c1msitwj`}>
{"COLOR. COMPOSITE."}
</span>
</h2>
<p
className={`w-element c1gu6zvo c1e04msl co9ialk`}>
{"Every skill of an FX artist, in one pack."}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1gbcjz2 co9ialk`} />
<div
className={`w-element c1uplpdr c1n5if92 cwf6ek0 cla009f crhyb4g co9wl5j`}>
<div
className={`w-element c1jvr94p cev662d c9wj7jw cqfvaz1 c1v8oixt cqr0upl cettuc9 c1yon3a0 c1ps2xkg c1j54eh4 c1b5vsk ck5nxcg ctwxbbp cb0hn2u`}>
<HtmlEmbed
code={"<video autoplay loop muted playsinline style=\"width: 100%; height: 100%; object-fit: cover; display: block;\">\n  <source src=\"https://dojo.deeamo.fr/videos/bz.mp4\" type=\"video/mp4\">\n</video>"}
className={`w-html-embed c1v8oixt c1vjvdrb cnscxic`} />
</div>
<div
className={`w-element`}>
<p
className={`w-element c1msitwj c1gk286r csi5j4c cwcxm9s`}>
<b
className={`w-element`}>
{"04 "}
</b>
<span
className={`w-element c1gu6zvo`}>
<b
className={`w-element`}>
{"· "}
</b>
</span>
<span
className={`w-element c1gu6zvo c18rnzxe`}>
{"COMPOSITING"}
</span>
</p>
<h3
data-en={"THE FINISHING TOUCH <span style='color:#FF2415'>THAT GOES WOW.</span>"}
data-zh={"点石成金、<span style='color:#FF2415'>令人惊艳的最终质感。</span>"}
className={`w-element cdbgpvo cax5syv c4g0agp cqg5v15 cwewqqu c1nt8z1c`}>
{"THE FINISHING"}
{""}
<br />
{""}
{"TOUCH "}
<span
className={`w-element c1msitwj`}>
{"THAT"}
</span>
{""}
<br />
{""}
<span
className={`w-element c1msitwj`}>
{"GOES WOW."}
</span>
</h3>
<p
className={`w-element c1gu6zvo c1e04msl c1nt8z1c cqunxtp c1ooa3k2`}>
{"Glow, light, integration: that’s where your shot goes from “clean” to “wow”."}
</p>
</div>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1gbcjz2 co9ialk`} />
</div>
</div>
<div
id={"sticky-cta-bar"}
className={`w-element c1quut3c c1lyld3w c1u6rkc6 cd995yi cpgbe88 c1j6nssd ciut2xg c1m232q3 c1y35qpz c10opg02 c1yzbwhd c1khot6w c19iijys cknc7ik`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c1izlbed cg5ohke cdyn38p clfl6yx c8dcg30`}>
<div
className={`w-element`}>
<p
data-en={"FULL PACK -<span style='color:#FF2415'>$1,690</span>"}
data-zh={"全套合集 · <span style='color:#FF2415'>$1,690</span>"}
className={`w-element c12miwg1 cwewqqu c1nt8z1c`}>
{"FULL PACK -"}
<span
className={`w-element c1msitwj`}>
{"$1,690"}
</span>
</p>
<p
className={`w-element c1gu6zvo cwewqqu c1nt8z1c c1gk286r`}>
{"All 7 courses · lifetime access · 30-day guarantee"}
</p>
</div>
<Link
href={"/#pack"}
className={`w-element c1md3epk c1ser7bi c6pxxaw c1x2cl73 cfi5xza c7gjtl0 czgf5oy cumwp0p c1j5hbhu cc7wge3 cid5ip4 czy0c1a c1vq9g8n c5nio3s cv9snjb cjcb4d8 c1t7t7ja csi5j4c ch3dg6x clctm31`}>
{"UNLOCK EVERYTHING"}
</Link>
</div>
</div>
<HtmlEmbed
code={"<style>\n  /* 仅在预览或正式发布（非编辑器编辑态）时默认隐藏 */\n  body:not([data-ws-canvas=\"true\"]) .sticky-cta-bar,\n  body:not([data-ws-canvas=\"true\"]) #sticky-cta-bar {\n    opacity: 0;\n    visibility: hidden;\n    transform: translateY(100%);\n    pointer-events: none;\n    transition: opacity 0.35s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.35s ease;\n  }\n\n  /* 触发显示状态 */\n  body:not([data-ws-canvas=\"true\"]) .sticky-cta-bar.is-visible,\n  body:not([data-ws-canvas=\"true\"]) #sticky-cta-bar.is-visible {\n    opacity: 1 !important;\n    visibility: visible !important;\n    transform: translateY(0) !important;\n    pointer-events: auto !important;\n  }\n</style>\n\n<script>\n  (function () {\n    function setupTrigger() {\n      const bar = document.querySelector('.sticky-cta-bar, #sticky-cta-bar');\n      const target = document.getElementById('pain-cards-trigger');\n      if (!bar || !target) return;\n\n      // 实时检测卡片位置（兼容任何滚动容器）\n      function checkPosition() {\n        const rect = target.getBoundingClientRect();\n        // 当痛点卡片顶部进入屏幕底部 120px 以内时显示；向上滑回卡片顶部高于触发线时隐藏\n        if (rect.top <= window.innerHeight - 120) {\n          bar.classList.add('is-visible');\n        } else {\n          bar.classList.remove('is-visible');\n        }\n      }\n\n      // 捕获阶段监听所有容器的 scroll 事件\n      document.addEventListener('scroll', checkPosition, true);\n      window.addEventListener('resize', checkPosition);\n      checkPosition();\n    }\n\n    setupTrigger();\n    setTimeout(setupTrigger, 500);\n    setTimeout(setupTrigger, 1500);\n  })();\n</script>"}
clientOnly={true}
executeScriptOnCanvas={true}
className={`w-html-embed`} />
<div
id={"courses"}
className={`w-element c2ts1bj c4mp44p c1ky53tc`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cbecs3 clfl6yx c8dcg30 co9ialk`}>
<p
className={`w-element cwewqqu c17ozcl5 c1gu6zvo c1gk286r cwcxm9s csi5j4c`}>
{"WHAT YOU UNLOCK"}
</p>
<h2
className={`w-element cwewqqu c1nt8z1c cdbgpvo c1xbl263 c1sqclu3 cw602p8`}>
{"THE WHOLE DOJO."}
<span
className={`w-element c1msitwj`}>
{"ALL 7 COURSES."}
</span>
</h2>
</div>
<div
id={"courses-track"}
className={`w-element c104dzh9 c1izlbed c1o9myb1 cv8j61y cnaoy2k c18rpu1r c112m55t c1dlou6m`}>
<div
className={`w-element c1aqjhj8 cftl3bm c2k7sp3 ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c104dzh9 c130af8q cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt cy1ovtf`}>
<Image
src={"/assets/fire_YBa-r4E1SDSNq7u71nzCv.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cx15901 cjoytku cietjga c1qwg0pk c8f6yia c1q33qzz csi5j4c coa35xx crnyoku c1a5zoe2 clwgh1k c1rw8958 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`}>
{"BEGINNER"}
</span>
</div>
<div
className={`w-element c1pcar0k cdtok1e c104dzh9 c130af8q cg5ohke ct4ta9r`}>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1d5dzjf c19null6 cwewqqu`}>
{"01"}
</p>
<h3
className={`w-element cdbgpvo cax5syv c17756wd c19null6 cwewqqu`}>
{"FIRE MASTER"}
</h3>
<p
className={`w-element conroot c12vymre c1woyxvk cmnwjlp c1gu6zvo c159ajcb cwewqqu`}>
{"YOUR FIRST FIRE."}
</p>
<p
className={`w-element c1n2mb3s czrznvr cwewqqu c10plm6l c1w5p44a`}>
{"Animate a living flame, frame by frame, from calm fire to stylised fire."}
</p>
<p
className={`w-element cj60eag c1mvicxh cwewqqu c1gk286r`}>
{"11 tutorials · 70 videos · ~4 h"}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1xhdmz5 c1mvicxh`} />
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<span
className={`w-element cdbgpvo c17756wd`}>
{"$49"}
</span>
<Link
className={`w-element c1md3epk czy0c1a c1msitwj c1w5p44a cuublu7`}>
{"SEE THE COURSE →"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c1aqjhj8 cftl3bm c2k7sp3 ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c104dzh9 c130af8q cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt cy1ovtf`}>
<Image
src={"/assets/explosion_MBJnkVI-5OdHM-Eqve9KX.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cx15901 cjoytku cietjga c1qwg0pk c8f6yia c1q33qzz csi5j4c coa35xx crnyoku c1a5zoe2 clwgh1k c1rw8958 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`}>
{"BEGINNER · MASTERCLASS"}
</span>
</div>
<div
className={`w-element c1pcar0k cdtok1e c104dzh9 c130af8q cg5ohke ct4ta9r`}>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1d5dzjf c19null6 cwewqqu`}>
{"02"}
</p>
<h3
className={`w-element cdbgpvo cax5syv c17756wd c19null6 cwewqqu`}>
{"EXPLOSION"}
</h3>
<p
className={`w-element conroot c12vymre c1woyxvk cmnwjlp c1gu6zvo c159ajcb cwewqqu`}>
{"THE BOOM THAT GETS A REACTION."}
</p>
<p
className={`w-element c1n2mb3s czrznvr cwewqqu c10plm6l c1w5p44a`}>
{"Flash, impact, expansion, smoke: the full explosion, A to Z."}
</p>
<p
className={`w-element cj60eag c1mvicxh cwewqqu c1gk286r`}>
{"40 min · 9 lessons · 7 workshops"}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1xhdmz5 c1mvicxh`} />
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<span
className={`w-element cdbgpvo c17756wd`}>
{"$29"}
</span>
<Link
className={`w-element c1md3epk czy0c1a c1msitwj c1w5p44a cuublu7`}>
{"SEE THE COURSE →"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c1aqjhj8 cftl3bm c2k7sp3 ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c104dzh9 c130af8q cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt cy1ovtf`}>
<Image
src={"/assets/epique_V7gW4XlBBS3aEJ273gwJW.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cx15901 cjoytku cietjga c1qwg0pk c8f6yia c1q33qzz csi5j4c coa35xx crnyoku c1a5zoe2 clwgh1k c1rw8958 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`}>
{"TOTAL BEGINNER → ADVANCED"}
</span>
</div>
<div
className={`w-element c1pcar0k cdtok1e c104dzh9 c130af8q cg5ohke ct4ta9r`}>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1d5dzjf c19null6 cwewqqu`}>
{"03"}
</p>
<h3
className={`w-element cdbgpvo cax5syv c17756wd c19null6 cwewqqu`}>
{"EPIC FX"}
</h3>
<p
className={`w-element conroot c12vymre c1woyxvk cmnwjlp c1gu6zvo c159ajcb cwewqqu`}>
{"BRING THE CHAOS TO LIFE."}
</p>
<p
className={`w-element c1n2mb3s czrznvr cwewqqu c10plm6l c1w5p44a`}>
{"Even from zero: Animate from A to Z, then 44 FX to create. Laser, liquid, smoke, impact, reflections."}
</p>
<p
className={`w-element cj60eag c1mvicxh cwewqqu c1gk286r`}>
{"14+ h · 90+ videos · 8 modules"}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1xhdmz5 c1mvicxh`} />
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<span
className={`w-element cdbgpvo c17756wd`}>
{"$699"}
</span>
<Link
className={`w-element c1md3epk czy0c1a c1msitwj c1w5p44a cuublu7`}>
{"SEE THE COURSE →"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c1aqjhj8 cftl3bm c2k7sp3 ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c104dzh9 c130af8q cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt cy1ovtf`}>
<Image
src={"/assets/style_CXSO1SoaR8_Hg3knbB_CA.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cx15901 cjoytku cietjga c1qwg0pk c8f6yia c1q33qzz csi5j4c coa35xx crnyoku c1a5zoe2 clwgh1k c1rw8958 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`}>
{"BEGINNER · INTERMEDIATE"}
</span>
</div>
<div
className={`w-element c1pcar0k cdtok1e c104dzh9 c130af8q cg5ohke ct4ta9r`}>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1d5dzjf c19null6 cwewqqu`}>
{"04"}
</p>
<h3
className={`w-element cdbgpvo cax5syv c17756wd c19null6 cwewqqu`}>
{"FORGE YOUR STYLE"}
</h3>
<p
className={`w-element conroot c12vymre c1woyxvk cmnwjlp c1gu6zvo c159ajcb cwewqqu`}>
{"FIND YOUR SIGNATURE."}
</p>
<p
className={`w-element c1n2mb3s czrznvr cwewqqu c10plm6l c1w5p44a`}>
{"A visual signature people recognise before they see your name. A 90-day quest."}
</p>
<p
className={`w-element cj60eag c1mvicxh cwewqqu c1gk286r`}>
{"17+ h · 110+ videos"}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1xhdmz5 c1mvicxh`} />
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<span
className={`w-element cdbgpvo c17756wd`}>
{"$449"}
</span>
<Link
className={`w-element c1md3epk czy0c1a c1msitwj c1w5p44a cuublu7`}>
{"SEE THE COURSE →"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c1aqjhj8 cftl3bm c2k7sp3 ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c104dzh9 c130af8q cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt cy1ovtf`}>
<Image
src={"/assets/composition_pScccZYOp6jIIW_3bhMEp.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cx15901 cjoytku cietjga c1qwg0pk c1oqosy5 c1q33qzz csi5j4c coa35xx crnyoku c1a5zoe2 clwgh1k c1rw8958 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`}>
{"BONUS · INCLUDED IN STYLE"}
</span>
</div>
<div
className={`w-element c1pcar0k cdtok1e c104dzh9 c130af8q cg5ohke ct4ta9r`}>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1d5dzjf c19null6 cwewqqu`}>
{"05"}
</p>
<h3
className={`w-element cdbgpvo cax5syv c17756wd c19null6 cwewqqu`}>
{"COMPOSITION & STORYBOARD"}
</h3>
<p
className={`w-element conroot c12vymre c1woyxvk cmnwjlp c1gu6zvo c159ajcb cwewqqu`}>
{"SHOTS THAT GUIDE THE EYE."}
</p>
<p
className={`w-element c1n2mb3s czrznvr cwewqqu c10plm6l c1w5p44a`}>
{"Framing, readability, staging: your FX serves the shot and reads at first glance."}
</p>
<p
className={`w-element cj60eag c1mvicxh cwewqqu c1gk286r`}>
{"Included in Forge Your Style"}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1xhdmz5 c1mvicxh`} />
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<Link
className={`w-element c1md3epk czy0c1a cp5nabw c1gk286r cuublu7`}>
{"INCLUDED IN STYLE"}
</Link>
<Link
className={`w-element c1md3epk czy0c1a c1msitwj c1gk286r cuublu7`}>
{"SEE FORGE YOUR STYLE →"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c1aqjhj8 cftl3bm c2k7sp3 ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c104dzh9 c130af8q cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt cy1ovtf`}>
<Image
src={"/assets/perspective_FbwVYbyr3KwX9BY07x21L.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cx15901 cjoytku cietjga c1qwg0pk c1oqosy5 c1q33qzz csi5j4c coa35xx crnyoku c1a5zoe2 clwgh1k c1rw8958 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`}>
{"BONUS · INCLUDED IN STYLE"}
</span>
</div>
<div
className={`w-element c1pcar0k cdtok1e c104dzh9 c130af8q cg5ohke ct4ta9r`}>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1d5dzjf c19null6 cwewqqu`}>
{"06"}
</p>
<h3
className={`w-element cdbgpvo cax5syv c17756wd c19null6 cwewqqu`}>
{"PERSPECTIVE"}
</h3>
<p
className={`w-element conroot c12vymre c1woyxvk cmnwjlp c1gu6zvo c159ajcb cwewqqu`}>
{"THE 3RD DIMENSION."}
</p>
<p
className={`w-element c1n2mb3s czrznvr cwewqqu c10plm6l c1w5p44a`}>
{"Place your effects in space: depth, volume, FX that come at the camera."}
</p>
<p
className={`w-element cj60eag c1mvicxh cwewqqu c1gk286r`}>
{"Included in Forge Your Style"}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1xhdmz5 c1mvicxh`} />
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<Link
className={`w-element c1md3epk czy0c1a cp5nabw c1gk286r cuublu7`}>
{"INCLUDED IN STYLE"}
</Link>
<Link
className={`w-element c1md3epk czy0c1a c1msitwj c1gk286r cuublu7`}>
{"SEE FORGE YOUR STYLE →"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c1aqjhj8 cftl3bm c2k7sp3 ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c104dzh9 c130af8q cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt cy1ovtf`}>
<Image
src={"/assets/color_TclMyc-yXAVZ45hIi_HDt.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cx15901 cjoytku cietjga c1qwg0pk c8f6yia c1q33qzz csi5j4c coa35xx crnyoku c1a5zoe2 clwgh1k c1rw8958 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`}>
{"ALL LEVELS"}
</span>
</div>
<div
className={`w-element c1pcar0k cdtok1e c104dzh9 c130af8q cg5ohke ct4ta9r`}>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1d5dzjf c19null6 cwewqqu`}>
{"07"}
</p>
<h3
className={`w-element cdbgpvo cax5syv c17756wd c19null6 cwewqqu`}>
{"COLOR SAMURAI"}
</h3>
<p
className={`w-element conroot c12vymre c1woyxvk cmnwjlp c1gu6zvo c159ajcb cwewqqu`}>
{"CREATE YOUR MOODS."}
</p>
<p
className={`w-element c1n2mb3s czrznvr cwewqqu c10plm6l c1w5p44a`}>
{"Shadows, light, gradients, moods: your palette makes people feel what you want."}
</p>
<p
className={`w-element cj60eag c1mvicxh cwewqqu c1gk286r`}>
{"8.5+ h · 72 videos · 8 modules"}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1xhdmz5 c1mvicxh`} />
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<span
className={`w-element cdbgpvo c17756wd`}>
{"$449"}
</span>
<Link
className={`w-element c1md3epk czy0c1a c1msitwj c1w5p44a cuublu7`}>
{"SEE THE COURSE →"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c1aqjhj8 cftl3bm c2k7sp3 ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c104dzh9 c130af8q cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt cy1ovtf`}>
<Image
src={"/assets/compositing_7g1LpdB1Hn2lIWvMX97ct.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cdbgpvo cjoytku cietjga c1qwg0pk c1qbdavw c1q33qzz csi5j4c coa35xx crnyoku c1a5zoe2 clwgh1k c1rw8958 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`}>
{"IN THE FULL PACK"}
</span>
</div>
<div
className={`w-element c1pcar0k cdtok1e c104dzh9 c130af8q cg5ohke ct4ta9r`}>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1d5dzjf c19null6 cwewqqu`}>
{"08"}
</p>
<h3
className={`w-element cdbgpvo cax5syv c17756wd c19null6 cwewqqu`}>
{"COMPOSITING"}
</h3>
<p
className={`w-element conroot c12vymre c1woyxvk cmnwjlp c1gu6zvo c159ajcb cwewqqu`}>
{"THE FINISHING TOUCH."}
</p>
<p
className={`w-element c1n2mb3s czrznvr cwewqqu c10plm6l c1w5p44a`}>
{"Glow, light, integration: your shot goes from “clean” to “wow”."}
</p>
<p
className={`w-element cj60eag c1mvicxh cwewqqu c1gk286r`}>
{"6.5+ h · 70 videos · 7 steps"}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1xhdmz5 c1mvicxh`} />
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<span
className={`w-element cdbgpvo c17756wd`}>
{"Pack only"}
</span>
<Link
className={`w-element c1md3epk czy0c1a c1msitwj c1w5p44a cuublu7`}>
{"IN THE FULL PACK →"}
</Link>
</div>
</div>
</div>
<div
className={`w-element c1aqjhj8 cftl3bm c2k7sp3 ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c104dzh9 c130af8q cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt cy1ovtf`}>
<Image
src={"/assets/sakuga_pwhe9wC6RDBoM7V_9y5QM.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cx15901 cjoytku cietjga c1qwg0pk c8f6yia c1q33qzz csi5j4c coa35xx crnyoku c1a5zoe2 clwgh1k c1rw8958 c1tamrmj cq7a5i3 ch8ir8c c1fwe8pd`}>
{"ADVANCED"}
</span>
</div>
<div
className={`w-element c1pcar0k cdtok1e c104dzh9 c130af8q cg5ohke ct4ta9r`}>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1d5dzjf c19null6 cwewqqu`}>
{"09"}
</p>
<h3
className={`w-element cdbgpvo cax5syv c17756wd c19null6 cwewqqu`}>
{"SAKUGA"}
</h3>
<p
className={`w-element conroot c12vymre c1woyxvk cmnwjlp c1gu6zvo c159ajcb cwewqqu`}>
{"THE JAPANESE ANIME STYLE."}
</p>
<p
className={`w-element c1n2mb3s czrznvr cwewqqu c10plm6l c1w5p44a`}>
<code
className={`w-element`}>
{"Impact frames, speed lines, shakecam: the shots people pause to watch."}
</code>
</p>
<p
className={`w-element cj60eag c1mvicxh cwewqqu c1gk286r`}>
{"9+ h · 60 videos · 14 sequences"}
</p>
</div>
<div
className={`w-element c1v8oixt c1dpipis c1lvv88n c1xhdmz5 c1mvicxh`} />
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<span
className={`w-element cdbgpvo c17756wd`}>
{"$599"}
</span>
<Link
className={`w-element c1md3epk czy0c1a c1msitwj c1w5p44a cuublu7`}>
{"SEE THE COURSE →"}
</Link>
</div>
</div>
</div>
<Link
href={"/#pack"}
className={`w-element c1md3epk c1n5if92 c5e6x73 cla009f cl7d0ek c1u0nhwd c130af8q cog6ts0 cbecs3 c1aqjhj8 cftl3bm c1dmc7tk c1v3ibdh czxz326 ck3bvat c12rkexo cettuc9 c1yon3a0 c1ps2xkg c1j54eh4 czy0c1a c1vq9g8n c5nio3s cv9snjb cjcb4d8 c1t7t7ja ckw792y`}>
<p
className={`w-element cvxvvpr c1gk286r csi5j4c cwcxm9s cvv7i85 c18rnzxe cwewqqu ct0qcab`}>
{"DEEAMO FULL PACK"}
</p>
<h3
className={`w-element cvv7i85 c8bk4gy cvonsqf cmemet6 cwewqqu`}>
{"7 COURSES. "}
{""}
<br />
{""}
{"1 ACCESS."}
</h3>
<p
className={`w-element cvxvvpr cvv7i85 c13957er c1a2rbj6 c18n4ggw cwewqqu`}>
{"Don’t want to choose? Take it all, for life."}
</p>
<p
className={`w-element cvv7i85 c18rnzxe cwewqqu c1tmz0kk cuhv26d`}>
{"$1,690"}
</p>
<span
className={`w-element cax5syv c13957er cuublu7 cvv7i85`}>
{"UNLOCK EVERYTHING →"}
</span>
</Link>
</div>
<HtmlEmbed
clientOnly={true}
executeScriptOnCanvas={true}
code={"<style>\n  /* 隐藏丑陋的默认灰色横向滚动条，保持极简黑底视觉 */\n  #courses-track {\n    scrollbar-width: none !important; /* Firefox */\n    -ms-overflow-style: none !important; /* IE / Edge */\n    cursor: grab;\n    user-select: none;\n  }\n  #courses-track::-webkit-scrollbar {\n    display: none !important; /* Chrome / Safari */\n  }\n  #courses-track:active {\n    cursor: grabbing;\n  }\n</style>\n\n<script>\n  (function() {\n    function initHorizontalScroll() {\n      const track = document.getElementById('courses-track');\n      if (!track || track.dataset.scrollBound) return;\n      track.dataset.scrollBound = 'true';\n\n      // 1. 鼠标悬停时，将纵向滚轮映射为横向滑动（未滑到头/尾时阻止页面上下跳动）\n      track.addEventListener('wheel', function(e) {\n        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {\n          const atLeftEnd = track.scrollLeft <= 0 && e.deltaY < 0;\n          const atRightEnd = Math.ceil(track.scrollLeft + track.clientWidth) >= track.scrollWidth && e.deltaY > 0;\n          if (!atLeftEnd && !atRightEnd) {\n            e.preventDefault();\n            track.scrollLeft += e.deltaY * 1.2;\n          }\n        }\n      }, { passive: false });\n\n      // 2. 支持鼠标左键按住直接左右拖拽滑动\n      let isDown = false;\n      let startX;\n      let scrollLeft;\n\n      track.addEventListener('mousedown', (e) => {\n        isDown = true;\n        startX = e.pageX - track.offsetLeft;\n        scrollLeft = track.scrollLeft;\n      });\n      track.addEventListener('mouseleave', () => { isDown = false; });\n      track.addEventListener('mouseup', () => { isDown = false; });\n      track.addEventListener('mousemove', (e) => {\n        if (!isDown) return;\n        e.preventDefault();\n        const x = e.pageX - track.offsetLeft;\n        const walk = (x - startX) * 1.5;\n        track.scrollLeft = scrollLeft - walk;\n      });\n    }\n\n    initHorizontalScroll();\n    setTimeout(initHorizontalScroll, 800);\n  })();\n</script>"}
className={`w-html-embed`} />
</div>
<div
className={`w-element cdwlnt0 c4z8q8l c1b5vsk ck5nxcg c17m6a5y c1b8b538 c1m7wt9n c1bpwklm c491u62`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cbecs3 clfl6yx c8dcg30 cvxvvpr`}>
<div
className={`w-element chll62w`}>
<p
className={`w-element c1joagfh c1gk286r cwcxm9s csi5j4c c18rnzxe cwewqqu`}>
{"NOT SURE WHICH ONE TO TAKE?"}
</p>
<h2
className={`w-element cax5syv cx15901 c1xbl263 c1sqclu3 c1nt8z1c cwewqqu cw7r75l c2myjep c14yic7b czcw939`}>
{"ANSWER "}
<span
className={`w-element c1msitwj`}>
{"ONE QUESTION."}
</span>
</h2>
<p
className={`w-element cqunxtp c1joagfh c1nt8z1c c3tzm7b`}>
{"Where are you in animation today?"}
</p>
</div>
<div
className={`w-element c1uplpdr c7dp132 cwf6ek0 cla009f c14pjn41 cil8d3f`}>
<div
className={`w-element chrbyq czv2m9q c15m20rd cj1kwdu cao2qfu c11jdjeh c1j2z5e c1jzk20y c1gat24k`}>
<div
className={`w-element c1v8oixt ciwk8uo c16sdsw0 c1msitwj c6pxxaw`} />
<p
className={`w-element c1gk286r csi5j4c c1msitwj c1hjxt36 c1lh294x cwewqqu`}>
{"I'VE NEVER ANIMATED"}
</p>
<h3
className={`w-element cax5syv c17756wd c1gir4vl c1m0byhp c18rnzxe cwewqqu`}>
{"EPIC FX OR FULL PACK"}
</h3>
<p
className={`w-element c13957er c1ooa3k2 c1gu6zvo`}>
{"Starting from zero: you learn Adobe Animate from A to Z, then your first FX. No prerequisites."}
</p>
</div>
<div
className={`w-element chrbyq czv2m9q c15m20rd cj1kwdu cao2qfu c11jdjeh c1j2z5e c1jzk20y c1gat24k`}>
<div
className={`w-element c1v8oixt ciwk8uo c16sdsw0 c1msitwj c6pxxaw`} />
<p
className={`w-element c1gk286r csi5j4c c1msitwj c1hjxt36 c1lh294x cwewqqu`}>
{"I CAN ANIMATE, I’M NEW TO FX"}
</p>
<h3
className={`w-element cax5syv c17756wd c1gir4vl c1m0byhp c18rnzxe cwewqqu`}>
{"FIRE & EXPLOSION"}
</h3>
<p
className={`w-element c13957er c1ooa3k2 c1gu6zvo`}>
{"Your first fire, then your first explosion. Two shots an art director recognises instantly. From $49."}
</p>
</div>
<div
className={`w-element chrbyq czv2m9q c15m20rd cj1kwdu cao2qfu c11jdjeh c1j2z5e c1jzk20y c1gat24k`}>
<div
className={`w-element c1v8oixt ciwk8uo c16sdsw0 c1msitwj c6pxxaw`} />
<p
className={`w-element c1q33qzz csi5j4c c1msitwj c1hjxt36 c1lh294x cwewqqu`}>
{"I ALREADY ANIMATE WELL"}
</p>
<h3
className={`w-element cax5syv c17756wd c1gir4vl cx15901 c18rnzxe cwewqqu`}>
{"SAKUGA"}
</h3>
<p
className={`w-element c13957er c1ooa3k2 c1gu6zvo`}>
{"Impact frames and sequences people pause on. The level of the great Japanese animators."}
</p>
</div>
<div
className={`w-element chrbyq czv2m9q c15m20rd cj1kwdu cao2qfu c11jdjeh c1j2z5e c1jzk20y c1gat24k`}>
<div
className={`w-element c1v8oixt ciwk8uo c16sdsw0 c1msitwj c6pxxaw`} />
<p
className={`w-element c1gk286r csi5j4c c1msitwj c1hjxt36 c1lh294x cwewqqu`}>
{"I WANT EVERYTHING"}
</p>
<h3
className={`w-element cax5syv c17756wd c1gir4vl cx15901 c18rnzxe cwewqqu`}>
{"DEEAMO FULL PACK"}
</h3>
<p
className={`w-element c13957er c1ooa3k2 c1gu6zvo`}>
{"All 7 courses, in any order. Stop choosing, start moving."}
</p>
</div>
</div>
</div>
</div>
<div
className={`w-element cdwlnt0 c4z8q8l c2ts1bj c19o6w9t c1s9u4zd c1ofg7xv c3465ib`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cbecs3 clfl6yx c8dcg30 cvxvvpr`}>
<div
className={`w-element ceeacck c13ege06`}>
<p
className={`w-element c1gu6zvo c1gk286r cwcxm9s csi5j4c c1nt8z1c cwewqqu`}>
{"THE METHOD"}
</p>
<h2
data-en={"EXECUTE. PROPOSE. <span style='color:#FF2415'>GET CALLED BACK.</span>"}
data-zh={"高效执行 · 主动提案 · <span style='color:#FF2415'>赢得回头客。</span>"}
className={`w-element cax5syv cdbgpvo c1xbl263 c1sqclu3 c1nt8z1c cwewqqu cw7r75l c2myjep c14yic7b czcw939`}>
{"EXECUTE. PROPOSE.GET CALLED BACK."}
</h2>
<p
className={`w-element c13957er c1ooa3k2 c1n2mb3s c1e04msl c1nt8z1c`}>
{"A studio looks for two things: someone who delivers right, and someone who brings ideas. The courses train both."}
</p>
</div>
<div
className={`w-element c1uplpdr c7dp132 cwf6ek0 cla009f ch33qnu c1rcy7yp`}>
<div
className={`w-element cqit7n8 c1427e99 cettuc9 c1yon3a0 c1ps2xkg c1j54eh4 c1j19s2u cb0hn2u ct4ta9r`}>
<p
className={`w-element c1q33qzz csi5j4c c1msitwj c1hjxt36 c1lh294x cwewqqu`}>
{"01 · PRACTICE"}
</p>
<h3
className={`w-element cax5syv c1ettrh4 c1gir4vl cdbgpvo c18rnzxe cwewqqu`}>
{"YOU ANIMATE EXACTLY WHAT YOU HAVE IN MIND"}
</h3>
<p
className={`w-element c1w5p44a c10plm6l c1gu6zvo`}>
{"Guided exercises, frame by frame. You build flight hours and spot what holds you back."}
</p>
</div>
<div
className={`w-element cqit7n8 c1427e99 cettuc9 c1yon3a0 c1ps2xkg c1j54eh4 c1j19s2u cb0hn2u ct4ta9r`}>
<p
className={`w-element c1q33qzz csi5j4c c1msitwj c1hjxt36 c1lh294x cwewqqu`}>
{"02 · TECHNIQUE"}
</p>
<h3
className={`w-element cax5syv c1ettrh4 c1gir4vl cdbgpvo c18rnzxe cwewqqu`}>
{"THE LEVEL A STUDIO EXPECTS."}
</h3>
<p
className={`w-element c1w5p44a c10plm6l c1gu6zvo`}>
{"Timing, spacing, workflow, clean files. Everything a pro does without thinking. You deliver fast. And right."}
</p>
</div>
<div
className={`w-element c8f6yia c1427e99 cettuc9 c1yon3a0 c1ps2xkg c1j54eh4 c1j19s2u cb0hn2u ct4ta9r`}>
<p
className={`w-element c1q33qzz csi5j4c c1msitwj c1hjxt36 c1lh294x cwewqqu`}>
{"03 · ART"}
</p>
<h3
className={`w-element cax5syv c1ettrh4 c1gir4vl c1m0byhp c18rnzxe cwewqqu`}>
{"BECOME THE ONE WITH IDEAS."}
</h3>
<p
className={`w-element c1w5p44a c10plm6l c1gu6zvo`}>
{"You no longer just follow the reference. You know why a shot works and how to improve it. You propose. People listen."}
</p>
</div>
<div
className={`w-element c6pxxaw c1427e99 cettuc9 c1yon3a0 c1ps2xkg c1j54eh4 c1j19s2u cex6ujg cb0hn2u ct4ta9r`}>
<p
className={`w-element c1q33qzz csi5j4c c1m0byhp c1hjxt36 c1lh294x cwewqqu`}>
{"THE SUMMIT"}
</p>
<h3
className={`w-element cax5syv c1ettrh4 c1gir4vl c1m0byhp c18rnzxe cwewqqu`}>
{"YOUR PORTFOLIO."}
</h3>
<p
className={`w-element c1w5p44a c10plm6l c1m0byhp`}>
{"Everything you create is yours. Every exercise you nail goes straight into your portfolio."}
</p>
</div>
</div>
</div>
</div>
<div
className={`w-element cvosddk cdwlnt0 c4z8q8l c76gre3 c1b5vsk ck5nxcg ciihckl c1jjz4po ckf5nl1 c6t8610`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cdyn38p clfl6yx c8dcg30 c76gre3 c1l50br3`}>
<div
className={`w-element c1ueq56l co9ialk`}>
<p
className={`w-element cj60eag cwcxm9s c1gk286r csi5j4c c18rnzxe cwewqqu`}>
{"WHAT LIES BENEATH THE FX"}
</p>
<h2
className={`w-element cax5syv cdbgpvo c1tmz0kk cqg5v15 c1nt8z1c cwewqqu`}>
{"FX ARE THE VISIBLE PART "}
<span
className={`w-element c1msitwj`}>
{"OF THE ICEBERG."}
</span>
{" "}
</h2>
<p
className={`w-element c13957er c1ooa3k2 c1gu6zvo c3tzm7b c1nt8z1c`}>
{"Underneath, you train the skills that separate a beginner from an animation samurai."}
</p>
</div>
<HtmlEmbed
clientOnly={true}
executeScriptOnCanvas={true}
code={"<style>\n  @import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');\n\n  .dojo-iceberg-widget {\n    width: 100%;\n    max-width: 980px;\n    margin: 0 auto;\n    font-family: Arial, Roboto, sans-serif;\n    color: #ffffff;\n    position: relative;\n  }\n\n  /* 顶部 8 档课程胶囊选项卡 */\n  .dojo-tabs-bar {\n    display: flex;\n    flex-wrap: wrap;\n    justify-content: center;\n    gap: 10px;\n    margin-bottom: 44px;\n    position: relative;\n  }\n\n  .dojo-tab-item {\n    position: relative;\n    display: inline-flex;\n    justify-content: center;\n  }\n\n  .dojo-tab-btn {\n    background: rgba(255, 255, 255, 0.04);\n    border: 1px solid rgba(255, 255, 255, 0.14);\n    color: #d4d4d8;\n    font-family: 'Anton', sans-serif;\n    font-size: 12px;\n    letter-spacing: 0.06em;\n    padding: 7px 15px;\n    border-radius: 999px;\n    cursor: pointer;\n    transition: all 0.2s ease;\n    position: relative;\n    z-index: 2;\n  }\n\n  /* 悬停后保留的红色描边高亮态 */\n  .dojo-tab-btn.visited {\n    border-color: rgba(230, 36, 21, 0.75);\n    color: #ffffff;\n  }\n\n  /* 当前激活的实心红底胶囊 */\n  .dojo-tab-btn.active {\n    background: #E62415;\n    border-color: #E62415;\n    color: #ffffff;\n    box-shadow: 0 0 18px rgba(230, 36, 21, 0.5);\n  }\n\n  /* 鼠标悬停时在按钮正上方弹出的课程封面浮窗 */\n  .dojo-tab-preview {\n    position: absolute;\n    bottom: calc(100% + 14px);\n    left: 50%;\n    transform: translateX(-50%) translateY(8px) scale(0.95);\n    width: 220px;\n    height: 136px;\n    border-radius: 12px;\n    border: 2px solid #ffffff;\n    overflow: hidden;\n    background: #18181b;\n    box-shadow: 0 14px 32px rgba(0, 0, 0, 0.75);\n    opacity: 0;\n    pointer-events: none;\n    transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);\n    z-index: 20;\n  }\n\n  .dojo-tab-preview img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    display: block;\n  }\n\n  .dojo-tab-item:hover .dojo-tab-preview {\n    opacity: 1;\n    transform: translateX(-50%) translateY(0) scale(1);\n  }\n\n  /* 下方左右双栏：左五维雷达图 + 右解析列表 */\n  .dojo-radar-layout {\n    display: grid;\n    grid-template-columns: 1fr 1.18fr;\n    gap: 36px;\n    align-items: center;\n  }\n\n  @media (max-width: 768px) {\n    .dojo-radar-layout {\n      grid-template-columns: 1fr;\n    }\n    .dojo-tab-preview {\n      display: none;\n    }\n  }\n\n  .dojo-radar-box {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n  }\n\n  .dojo-radar-svg {\n    width: 100%;\n    max-width: 340px;\n    height: auto;\n    overflow: visible;\n  }\n\n  .radar-axis-label {\n    fill: #e4e4e7;\n    font-family: 'Anton', sans-serif;\n    font-size: 11px;\n    letter-spacing: 0.06em;\n  }\n\n  .radar-data-poly {\n    fill: rgba(230, 36, 21, 0.28);\n    stroke: #E62415;\n    stroke-width: 2;\n    transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);\n  }\n\n  .radar-data-dot {\n    fill: #E62415;\n    stroke: #ffffff;\n    stroke-width: 1.2;\n    transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);\n  }\n\n  /* 右侧带动态进度条的五维能力解析框 */\n  .dojo-skills-card {\n    background: rgba(18, 14, 18, 0.88);\n    border: 1px solid rgba(255, 255, 255, 0.08);\n    border-radius: 14px;\n    overflow: hidden;\n    backdrop-filter: blur(8px);\n  }\n\n  .dojo-skill-row {\n    padding: 16px 22px 18px 22px;\n    position: relative;\n  }\n\n  .dojo-skill-title {\n    font-family: 'Anton', sans-serif;\n    font-size: 14px;\n    letter-spacing: 0.05em;\n    color: #ffffff;\n    margin: 0 0 4px 0;\n  }\n\n  .dojo-skill-desc {\n    font-size: 12.5px;\n    line-height: 1.45;\n    color: #a1a1aa;\n    margin: 0;\n  }\n\n  /* 每一行底部的动态进度条轨道与亮红进度条 */\n  .dojo-skill-track {\n    position: absolute;\n    left: 0;\n    right: 0;\n    bottom: 0;\n    height: 2px;\n    background: rgba(255, 255, 255, 0.08);\n  }\n\n  .dojo-skill-bar {\n    height: 100%;\n    width: 100%;\n    background: #E62415;\n    box-shadow: 0 0 8px rgba(230, 36, 21, 0.6);\n    transition: width 0.35s cubic-bezier(0.22, 1, 0.36, 1);\n  }\n</style>\n\n<div class=\"dojo-iceberg-widget\" id=\"dojo-iceberg-widget\">\n  <!-- 8 档课程胶囊按钮 + 悬停封面浮窗 -->\n  <div class=\"dojo-tabs-bar\" id=\"dojo-radar-tabs\">\n    <div class=\"dojo-tab-item\">\n      <div class=\"dojo-tab-preview\"><img id=\"preview-FULL PACK\" src=\"\" alt=\"FULL PACK\"></div>\n      <button class=\"dojo-tab-btn active\" data-course=\"FULL PACK\">FULL PACK</button>\n    </div>\n    <div class=\"dojo-tab-item\">\n      <div class=\"dojo-tab-preview\"><img id=\"preview-FIRE\" src=\"\" alt=\"FIRE\"></div>\n      <button class=\"dojo-tab-btn\" data-course=\"FIRE\">FIRE</button>\n    </div>\n    <div class=\"dojo-tab-item\">\n      <div class=\"dojo-tab-preview\"><img id=\"preview-EXPLOSION\" src=\"\" alt=\"EXPLOSION\"></div>\n      <button class=\"dojo-tab-btn\" data-course=\"EXPLOSION\">EXPLOSION</button>\n    </div>\n    <div class=\"dojo-tab-item\">\n      <div class=\"dojo-tab-preview\"><img id=\"preview-EPIC\" src=\"\" alt=\"EPIC\"></div>\n      <button class=\"dojo-tab-btn\" data-course=\"EPIC\">EPIC</button>\n    </div>\n    <div class=\"dojo-tab-item\">\n      <div class=\"dojo-tab-preview\"><img id=\"preview-STYLE\" src=\"\" alt=\"STYLE\"></div>\n      <button class=\"dojo-tab-btn\" data-course=\"STYLE\">STYLE</button>\n    </div>\n    <div class=\"dojo-tab-item\">\n      <div class=\"dojo-tab-preview\"><img id=\"preview-COLOR\" src=\"\" alt=\"COLOR\"></div>\n      <button class=\"dojo-tab-btn\" data-course=\"COLOR\">COLOR</button>\n    </div>\n    <div class=\"dojo-tab-item\">\n      <div class=\"dojo-tab-preview\"><img id=\"preview-COMPOSITING\" src=\"\" alt=\"COMPOSITING\"></div>\n      <button class=\"dojo-tab-btn\" data-course=\"COMPOSITING\">COMPOSITING</button>\n    </div>\n    <div class=\"dojo-tab-item\">\n      <div class=\"dojo-tab-preview\"><img id=\"preview-SAKUGA\" src=\"\" alt=\"SAKUGA\"></div>\n      <button class=\"dojo-tab-btn\" data-course=\"SAKUGA\">SAKUGA</button>\n    </div>\n  </div>\n\n  <div class=\"dojo-radar-layout\">\n    <!-- 左侧 SVG 五维雷达图 -->\n    <div class=\"dojo-radar-box\">\n      <svg class=\"dojo-radar-svg\" viewBox=\"-50 -30 400 360\">\n        <polygon points=\"150,40 254.6,116 214.7,239 85.3,239 45.4,116\" fill=\"none\" stroke=\"rgba(255,255,255,0.12)\" stroke-width=\"1\"/>\n        <polygon points=\"150,67.5 228.5,124.5 198.5,216.8 101.5,216.8 71.5,124.5\" fill=\"none\" stroke=\"rgba(255,255,255,0.09)\" stroke-width=\"1\"/>\n        <polygon points=\"150,95 202.3,133 182.3,194.5 117.7,194.5 97.7,133\" fill=\"none\" stroke=\"rgba(255,255,255,0.09)\" stroke-width=\"1\"/>\n        <polygon points=\"150,122.5 176.2,141.5 166.2,172.3 133.8,172.3 123.8,141.5\" fill=\"none\" stroke=\"rgba(255,255,255,0.09)\" stroke-width=\"1\"/>\n\n        <line x1=\"150\" y1=\"150\" x2=\"150\" y2=\"40\" stroke=\"rgba(255,255,255,0.1)\" stroke-width=\"1\"/>\n        <line x1=\"150\" y1=\"150\" x2=\"254.6\" y2=\"116\" stroke=\"rgba(255,255,255,0.1)\" stroke-width=\"1\"/>\n        <line x1=\"150\" y1=\"150\" x2=\"214.7\" y2=\"239\" stroke=\"rgba(255,255,255,0.1)\" stroke-width=\"1\"/>\n        <line x1=\"150\" y1=\"150\" x2=\"85.3\" y2=\"239\" stroke=\"rgba(255,255,255,0.1)\" stroke-width=\"1\"/>\n        <line x1=\"150\" y1=\"150\" x2=\"45.4\" y2=\"116\" stroke=\"rgba(255,255,255,0.1)\" stroke-width=\"1\"/>\n\n        <polygon id=\"dojo-radar-poly\" class=\"radar-data-poly\" points=\"150,40 254.6,116 214.7,239 85.3,239 45.4,116\"/>\n        <circle id=\"dot-0\" class=\"radar-data-dot\" cx=\"150\" cy=\"40\" r=\"3.5\"/>\n        <circle id=\"dot-1\" class=\"radar-data-dot\" cx=\"254.6\" cy=\"116\" r=\"3.5\"/>\n        <circle id=\"dot-2\" class=\"radar-data-dot\" cx=\"214.7\" cy=\"239\" r=\"3.5\"/>\n        <circle id=\"dot-3\" class=\"radar-data-dot\" cx=\"85.3\" cy=\"239\" r=\"3.5\"/>\n        <circle id=\"dot-4\" class=\"radar-data-dot\" cx=\"45.4\" cy=\"116\" r=\"3.5\"/>\n\n        <text x=\"150\" y=\"24\" text-anchor=\"middle\" class=\"radar-axis-label\">RHYTHM</text>\n        <text x=\"268\" y=\"118\" text-anchor=\"start\" class=\"radar-axis-label\">VISUAL ACUITY</text>\n        <text x=\"222\" y=\"258\" text-anchor=\"start\" class=\"radar-axis-label\">DEXTERITY</text>\n        <text x=\"78\" y=\"258\" text-anchor=\"end\" class=\"radar-axis-label\">SPACE</text>\n        <text x=\"32\" y=\"118\" text-anchor=\"end\" class=\"radar-axis-label\">CREATIVITY</text>\n      </svg>\n    </div>\n\n    <!-- 右侧 5 项能力解析卡片 + 动态底部进度条 -->\n    <div class=\"dojo-skills-card\">\n      <div class=\"dojo-skill-row\">\n        <h4 class=\"dojo-skill-title\">RHYTHM</h4>\n        <p class=\"dojo-skill-desc\">Projecting yourself in time. Thinking your animation in timing.</p>\n        <div class=\"dojo-skill-track\"><div id=\"bar-0\" class=\"dojo-skill-bar\" style=\"width: 100%;\"></div></div>\n      </div>\n      <div class=\"dojo-skill-row\">\n        <h4 class=\"dojo-skill-title\">VISUAL ACUITY</h4>\n        <p class=\"dojo-skill-desc\">Thinking in images. Seeing details, shapes, colors.</p>\n        <div class=\"dojo-skill-track\"><div id=\"bar-1\" class=\"dojo-skill-bar\" style=\"width: 100%;\"></div></div>\n      </div>\n      <div class=\"dojo-skill-row\">\n        <h4 class=\"dojo-skill-title\">DEXTERITY</h4>\n        <p class=\"dojo-skill-desc\">Putting your ideas on the tablet. Hand-eye coordination.</p>\n        <div class=\"dojo-skill-track\"><div id=\"bar-2\" class=\"dojo-skill-bar\" style=\"width: 100%;\"></div></div>\n      </div>\n      <div class=\"dojo-skill-row\">\n        <h4 class=\"dojo-skill-title\">SPACE</h4>\n        <p class=\"dojo-skill-desc\">Thinking in volumes. Animating in depth.</p>\n        <div class=\"dojo-skill-track\"><div id=\"bar-3\" class=\"dojo-skill-bar\" style=\"width: 100%;\"></div></div>\n      </div>\n      <div class=\"dojo-skill-row\">\n        <h4 class=\"dojo-skill-title\">CREATIVITY</h4>\n        <p class=\"dojo-skill-desc\">Daring to leave the refs. Inventing your own FX.</p>\n        <div class=\"dojo-skill-track\"><div id=\"bar-4\" class=\"dojo-skill-bar\" style=\"width: 100%;\"></div></div>\n      </div>\n    </div>\n  </div>\n</div>\n\n<script>\n  (function() {\n    // 1. 在这里填入你 Webstudio 素材库里对应的 8 张封面图链接（Copy URL）与五维分值 [RHYTHM, VISUAL ACUITY, DEXTERITY, SPACE, CREATIVITY]\n    const courseData = {\n      'FULL PACK': {\n        img: 'https://dojo.deeamo.fr/images/full-pack-grid.jpg',\n        scores: [1.0, 1.0, 1.0, 1.0, 1.0]\n      },\n      'FIRE': {\n        img: 'https://dojo.deeamo.fr/images/fire.jpg',\n        scores: [0.85, 0.70, 0.80, 0.60, 0.65]\n      },\n      'EXPLOSION': {\n        img: 'https://dojo.deeamo.fr/images/explosion.jpg',\n        scores: [0.88, 0.65, 0.75, 0.85, 0.60]\n      },\n      'EPIC': {\n        img: 'https://dojo.deeamo.fr/images/epique.jpg',\n        scores: [0.85, 0.80, 0.90, 0.85, 0.75]\n      },\n      'STYLE': {\n        img: 'https://dojo.deeamo.fr/images/style.jpg',\n        scores: [0.60, 0.95, 0.70, 0.55, 0.90]\n      },\n      'COLOR': {\n        img: 'https://dojo.deeamo.fr/images/color.jpg',\n        scores: [0.45, 0.98, 0.55, 0.60, 0.85]\n      },\n      'COMPOSITING': {\n        img: 'https://dojo.deeamo.fr/images/compositing.jpg',\n        scores: [0.50, 0.95, 0.50, 0.75, 0.80]\n      },\n      'SAKUGA': {\n        img: 'https://dojo.deeamo.fr/images/sakuga.jpg',\n        scores: [0.98, 0.85, 0.95, 0.92, 0.95]\n      }\n    };\n\n    const cx = 150, cy = 150, maxR = 110;\n    const angles = [-90, -18, 54, 126, 198].map(deg => deg * Math.PI / 180);\n\n    // 初始化填充 8 张悬停预览图\n    Object.keys(courseData).forEach(key => {\n      const imgEl = document.getElementById('preview-' + key);\n      if (imgEl && courseData[key].img.startsWith('http')) {\n        imgEl.src = courseData[key].img;\n      }\n    });\n\n    function updateRadarAndBars(courseKey) {\n      const data = courseData[courseKey] || courseData['FULL PACK'];\n      const scores = data.scores;\n\n      const pts = scores.map((val, i) => {\n        // 更新左侧雷达图顶点\n        const r = maxR * val;\n        const x = (cx + r * Math.cos(angles[i])).toFixed(1);\n        const y = (cy + r * Math.sin(angles[i])).toFixed(1);\n        const dot = document.getElementById('dot-' + i);\n        if (dot) {\n          dot.setAttribute('cx', x);\n          dot.setAttribute('cy', y);\n        }\n\n        // 同步更新右侧对应行的亮红进度条宽度百分比\n        const bar = document.getElementById('bar-' + i);\n        if (bar) {\n          bar.style.width = Math.round(val * 100) + '%';\n        }\n\n        return `${x},${y}`;\n      });\n\n      const poly = document.getElementById('dojo-radar-poly');\n      if (poly) poly.setAttribute('points', pts.join(' '));\n    }\n\n    function bindHoverTabs() {\n      const tabs = document.querySelectorAll('#dojo-radar-tabs .dojo-tab-btn');\n      if (!tabs.length) return;\n\n      tabs.forEach(btn => {\n        if (btn.dataset.hoverBound) return;\n        btn.dataset.hoverBound = 'true';\n\n        // 鼠标放上去（mouseenter）立即切换雷达图、右侧进度条与按钮状态\n        btn.addEventListener('mouseenter', function() {\n          tabs.forEach(b => {\n            if (b.classList.contains('active')) {\n              b.classList.remove('active');\n              b.classList.add('visited');\n            }\n          });\n          this.classList.remove('visited');\n          this.classList.add('active');\n          updateRadarAndBars(this.dataset.course);\n        });\n      });\n    }\n\n    bindHoverTabs();\n    setTimeout(bindHoverTabs, 800);\n  })();\n</script>"}
className={`w-html-embed`} />
</div>
</div>
<div
id={"pack"}
className={`w-element c175gm4k`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c1izlbed cg5ohke cdyn38p clfl6yx c8dcg30`}>
<div
className={`w-element c1uplpdr c1742m88 cwf6ek0 cla009f crhyb4g co9wl5j cbecs3 c1oqiwbv c1tea0pn cxqu7yb c7f82gb c1itfn1m cdk3abl cz7v41p c67sj7a`}>
<div
className={`w-element`}>
<p
className={`w-element c1gk286r cwcxm9s csi5j4c c1joagfh c18rnzxe cwewqqu`}>
{"DEEAMO FULL PACK"}
</p>
<h2
className={`w-element ce195cc c1sqclu3 cx15901 c1nt8z1c cwewqqu`}>
{"7 COURSES. "}
<span
className={`w-element c1msitwj c1quut3c`}>
{"1 ACCESS."}
</span>
</h2>
<p
className={`w-element cqunxtp c1ooa3k2 c1joagfh c1e04msl c1qswvw5`}>
{"Fire, explosion, epic FX, style, color, compositing, sakuga. Everything I know, in any order, for life."}
</p>
<p
className={`w-element c1gk286r cwcxm9s csi5j4c czrznvr cwewqqu cj60eag`}>
{"EVERYTHING INCLUDED"}
</p>
<div
className={`w-element`}>
<div
className={`w-element c104dzh9 cnaulik c4tohm7 cdyn38p ckv7awn c1a93ema`}>
<span
className={`w-element c104dzh9 cog6ts0 cdyn38p c1non9v chil0lb c163owtb c1x2cl73 cfi5xza c7gjtl0 czgf5oy c14hlltl cx15901 c1gk286r csi5j4c c1cvod7z`}>
{"✓"}
</span>
<p
className={`w-element c13957er c1a2rbj6 c1t0hfj cwewqqu c1nt8z1c`}>
{"Fire Master and the Explosion Masterclass"}
</p>
</div>
<div
className={`w-element c104dzh9 cnaulik c4tohm7 cdyn38p ckv7awn c1a93ema`}>
<span
className={`w-element c104dzh9 cog6ts0 cdyn38p c1non9v chil0lb c163owtb c1x2cl73 cfi5xza c7gjtl0 czgf5oy c14hlltl cx15901 c1gk286r csi5j4c c1cvod7z`}>
{"✓"}
</span>
<p
className={`w-element c13957er c1a2rbj6 c1t0hfj cwewqqu c1nt8z1c`}>
{"Epic FX Pack"}
</p>
</div>
<div
className={`w-element c104dzh9 cnaulik c4tohm7 cdyn38p ckv7awn c1a93ema`}>
<span
className={`w-element c104dzh9 cog6ts0 cdyn38p c1non9v chil0lb c163owtb c1x2cl73 cfi5xza c7gjtl0 czgf5oy c14hlltl cx15901 c1gk286r csi5j4c c1cvod7z`}>
{"✓"}
</span>
<p
className={`w-element c13957er c1a2rbj6 c1t0hfj cwewqqu c1nt8z1c`}>
{"Forge Your Style, with its 2 bonuses: Composition & Storyboard, Perspective"}
</p>
</div>
<div
className={`w-element c104dzh9 cnaulik c4tohm7 cdyn38p ckv7awn c1a93ema`}>
<span
className={`w-element c104dzh9 cog6ts0 cdyn38p c1non9v chil0lb c163owtb c1x2cl73 cfi5xza c7gjtl0 czgf5oy c14hlltl cx15901 c1gk286r csi5j4c c1cvod7z`}>
{"✓"}
</span>
<p
className={`w-element c13957er c1a2rbj6 c1t0hfj c1nt8z1c cwewqqu`}>
{"Color Samurai"}
</p>
</div>
<div
className={`w-element c104dzh9 cnaulik c4tohm7 cdyn38p ckv7awn c1a93ema`}>
<span
className={`w-element c104dzh9 cog6ts0 cdyn38p c1non9v chil0lb c163owtb c1x2cl73 cfi5xza c7gjtl0 czgf5oy c14hlltl cx15901 c1gk286r csi5j4c c1cvod7z`}>
{"✓"}
</span>
<p
className={`w-element c13957er c1a2rbj6 c1t0hfj c1nt8z1c cwewqqu`}>
{"Compositing (only available in the pack)"}
</p>
</div>
<div
className={`w-element c104dzh9 cnaulik c4tohm7 cdyn38p ckv7awn c1a93ema`}>
<span
className={`w-element c104dzh9 cog6ts0 cdyn38p c1non9v chil0lb c163owtb c1x2cl73 cfi5xza c7gjtl0 czgf5oy c14hlltl cx15901 c1gk286r csi5j4c c1cvod7z`}>
{"✓"}
</span>
<p
className={`w-element c13957er c1a2rbj6 c1t0hfj cwewqqu c1nt8z1c`}>
{"The Art of Sakuga"}
</p>
</div>
<div
className={`w-element c104dzh9 cnaulik c4tohm7 cdyn38p ckv7awn c1a93ema`}>
<span
className={`w-element c104dzh9 cog6ts0 cdyn38p c1non9v chil0lb c163owtb c1x2cl73 cfi5xza c7gjtl0 czgf5oy c14hlltl cx15901 c1gk286r csi5j4c c1cvod7z`}>
{"✓"}
</span>
<p
className={`w-element c13957er c1a2rbj6 c1t0hfj cwewqqu c1nt8z1c`}>
{"Updates and courses added to the pack"}
</p>
</div>
</div>
</div>
<div
className={`w-element c8f6yia cettuc9 c1yon3a0 c1ps2xkg c1j54eh4 c1b5vsk ck5nxcg c1tlnpnt ccipldi`}>
<div
className={`w-element c104dzh9 cg5ohke cdbgpvo c1svrnvu cdyn38p c19lqc94 ckspi67 cc7wge3 cid5ip4 c1fogggp c1khayse cvyla7h c18l2pks c1ic634r c1nnmj0c cdrv0tn cp3tzuh`}>
<span
className={`w-element c1kk24a7 cax5syv`}>
{"\"DEEAMO FULL PACK"}
</span>
<span
className={`w-element coa35xx c1q33qzz csi5j4c c1n2mb3s c12yd2mc c1k97i06 cz7v41p c67sj7a c1oqiwbv c1tea0pn cxqu7yb c7f82gb cond327`}>
{"7 FORMATIONS"}
</span>
</div>
<div
className={`w-element c1v8oixt c1mej2mh cnscxic`}>
<Image
src={"/assets/full-pack-grid__-ueLePwe9keUEPTX0epI.jpg"}
className={`w-image cnscxic c1v8oixt c1mej2mh`} />
</div>
<div
className={`w-element cu0ajgk c1siyy2s c1ueibq9 chrek2d c1waof6i`}>
<p
className={`w-element c1d5dzjf cj60eag`}>
{"À la carte value "}
<span
className={`w-element crurbo8 c1m0byhp`}>
{"$2,274"}
</span>
</p>
<div
className={`w-element c104dzh9 c1epoy92 cxmwtrb c2tjr1r c1da5gjj cgae3qo`}>
<span
className={`w-element c4tz3sf cuhv26d cx15901`}>
{"$1,690"}
</span>
<span
className={`w-element cqunxtp c1msitwj`}>
{"THAT'S $584 SAVED"}
</span>
</div>
<p
className={`w-element cj60eag c1d5dzjf cmemet6 cwewqqu`}>
{"One-time payment · lifetime access · no subscription"}
</p>
<Link
href={"/checkout"}
className={`w-element c1quut3c c1v8oixt cw602p8 c6pxxaw c1ser7bi cuublu7 c19lqc94 cc7wge3 ckspi67 cid5ip4 c1x2cl73 cfi5xza c7gjtl0 czgf5oy czy0c1a c1vq9g8n c5nio3s cv9snjb cjcb4d8 c1t7t7ja csi5j4c clctm31 ch3dg6x`}>
{"UNLOCK EVERYTHING · $1,690"}
</Link>
<Link
className={`w-element c1quut3c cw602p8 c1d5dzjf csi5j4c czy0c1a c1t0hfj c3tzm7b c159ajcb`}>
{" or "}
<span
className={`w-element c1uu8z14`}>
{"pay in 12 × $149"}
</span>
</Link>
<p
className={`w-element cw602p8 c1gk286r cj60eag`}>
{"Instant access Secure Teachable checkout 30-day guarantee"}
</p>
</div>
</div>
</div>
</div>
</div>
<div
className={`w-element cvosddk cmws6yp c4z8q8l`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cbecs3 clfl6yx c8dcg30 co9ialk`}>
<div
className={`w-element c104dzh9 cog6ts0 cdyn38p c1o9myb1 cv8j61y c1kep1qy c1lrbmqy`}>
<span
className={`w-element c1msitwj c13hxdtr clair16`}>
{"30"}
</span>
<div
className={`w-element c1b5nd0`}>
<h3
className={`w-element cdbgpvo c1gsd1xr c1mjmzqx cgae3qo cwewqqu`}>
{"DAY GUARANTEE. SATISFIED OR REFUNDED."}
</h3>
<p
className={`w-element c88hweo c10plm6l c1gu6zvo`}>
{"30 days to try it. If it’s not for you, one email is enough: I refund you in full, no conditions, no questions."}
</p>
</div>
</div>
<div
className={`w-element c1uplpdr c111u4hs cwf6ek0 cla009f crhyb4g co9wl5j cdyn38p`}>
<div
className={`w-element cettuc9 c1yon3a0 c1ps2xkg c1j54eh4 c1b5vsk ck5nxcg c1x4ux4e cfb75l5`}>
<Image
src={"/assets/julien_qSn247Y8VCGKs7B3MU1tX.jpg"}
className={`w-image c1v8oixt cnscxic c1x4ux4e`} />
</div>
<div
className={`w-element`}>
<p
className={`w-element cj60eag c1gk286r csi5j4c cwcxm9s c18rnzxe cwewqqu`}>
{"YOUR TEACHER"}
{""}
<br />
{""}
</p>
<h2
className={`w-element c4tz3sf c1sqclu3 cdbgpvo c1mvicxh cwewqqu`}>
{"JULIEN. "}
<span
className={`w-element c1msitwj`}>
{"AKA DEEAMO."}
</span>
</h2>
<p
className={`w-element czrznvr c13957er c1tt2ig c1n2mb3s cwewqqu`}>
{"2D FX artist for over 15 years. 8 years at Ankama, then freelance for the studios behind the trailers and series you watch."}
</p>
<p
className={`w-element czrznvr c13957er c1tt2ig c1n2mb3s cwewqqu`}>
{"FX design and art direction on Predator: Killer of Killers. Valorant trailer at Blur Studio. Netflix, Riot Games, Blizzard, Nike, Apple, Ubisoft."}
</p>
<p
className={`w-element czrznvr c13957er c1tt2ig c1n2mb3s cwewqqu`}>
{"Since 2017, I’ve taught the same techniques I use in production. My method has been used to train artists in-house at Riot Games."}
</p>
<div
className={`w-element c104dzh9 cdp987e csgclps c1ltt8ze c12flc9k`}>
<span
className={`w-element cs8c5bf c1n2mb3s c1x2cl73 cfi5xza c7gjtl0 czgf5oy crnyoku c1a5zoe2 coc2i9b cr5m6x1 c1q33qzz csi5j4c c1h8voqa c18smj1w`}>
{"PREDATOR"}
</span>
<span
className={`w-element cs8c5bf c1n2mb3s c1x2cl73 cfi5xza c7gjtl0 czgf5oy crnyoku c1a5zoe2 coc2i9b cr5m6x1 c1q33qzz csi5j4c c1h8voqa c18smj1w`}>
{"VALORANT"}
</span>
<span
className={`w-element cs8c5bf c1n2mb3s c1x2cl73 cfi5xza c7gjtl0 czgf5oy crnyoku c1a5zoe2 coc2i9b cr5m6x1 c1q33qzz csi5j4c c1h8voqa c18smj1w`}>
{"NETFLIX"}
</span>
<span
className={`w-element cs8c5bf c1n2mb3s c1x2cl73 cfi5xza c7gjtl0 czgf5oy crnyoku c1a5zoe2 coc2i9b cr5m6x1 c1q33qzz csi5j4c c1h8voqa c18smj1w`}>
{"RIOT GAMES"}
</span>
<span
className={`w-element cs8c5bf c1n2mb3s c1x2cl73 cfi5xza c7gjtl0 czgf5oy crnyoku c1a5zoe2 coc2i9b cr5m6x1 c1q33qzz csi5j4c c1h8voqa c18smj1w`}>
{"BLIZZARD"}
</span>
<span
className={`w-element cs8c5bf c1n2mb3s c1x2cl73 cfi5xza c7gjtl0 czgf5oy crnyoku c1a5zoe2 coc2i9b cr5m6x1 c1q33qzz csi5j4c c1h8voqa c18smj1w`}>
{"NIKE"}
</span>
<span
className={`w-element cs8c5bf c1n2mb3s c1x2cl73 cfi5xza c7gjtl0 czgf5oy crnyoku c1a5zoe2 coc2i9b cr5m6x1 c1q33qzz csi5j4c c1h8voqa c18smj1w`}>
{"APPLE"}
</span>
<span
className={`w-element cs8c5bf c1n2mb3s c1x2cl73 cfi5xza c7gjtl0 czgf5oy crnyoku c1a5zoe2 coc2i9b cr5m6x1 c1q33qzz csi5j4c c1h8voqa c18smj1w`}>
{"ANKAMA"}
</span>
</div>
</div>
</div>
</div>
</div>
<div
className={`w-element cvosddk c16fxgpz c4z8q8l`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cbecs3 clfl6yx c8dcg30 co9ialk`}>
<div
className={`w-element c1yt2itj ctxwvkm c7bm0u5 c1a4y5zf c37lfni c1b5vsk ck5nxcg c1hbd0yi c1v8oixt cb0hn2u`}>
<div
className={`w-element c76gre3 c1v8oixt c1x4ux4e c1b5vsk ck5nxcg`}>
<HtmlEmbed
code={"<video autoplay loop muted playsinline style=\"width: 100%; height: 100%; object-fit: cover; display: block;\">\n  <source src=\"https://dojo.deeamo.fr/videos/demoreel-loop.mp4\" type=\"video/mp4\">\n</video>"}
className={`w-html-embed`} />
<Link
href={"https://dojo.deeamo.fr/reel/"}
className={`w-element c1md3epk cvv7i85 c6pxxaw cjoytku ccvbd7v cmg31ja chq5a8r c1y35qpz c10opg02 c1siyy2s chrek2d c1x2cl73 cfi5xza c7gjtl0 czgf5oy czy0c1a crnbf5c cuublu7 cqunxtp c1vq9g8n c5nio3s cv9snjb cjcb4d8 c1t7t7ja csi5j4c clctm31 c124gw9m`}>
{"▶ WATCH THE DEMO REEL"}
</Link>
</div>
</div>
</div>
</div>
<div
id={"trial"}
className={`w-element cdwlnt0 c4z8q8l c1b5vsk ck5nxcg c17m6a5y c1b8b538 c1m7wt9n c175gm4k c491u62`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cbecs3 clfl6yx c8dcg30 co9ialk`}>
<div
className={`w-element`}>
<p
className={`w-element c1gk286r csi5j4c cwcxm9s c19eyqaw c18rnzxe cwewqqu`}>
{"NOT READY YET?"}
</p>
<h2
className={`w-element c1xbl263 c1sqclu3 cx15901 cwewqqu c1nt8z1c`}>
{"START "}
<span
className={`w-element chyvdwj cfrpxap`}>
{"FOR FREE."}
</span>
</h2>
<p
className={`w-element c1oczgds cqunxtp c10plm6l c1joagfh c1e04msl c17hrn1v`}>
{"Create your account in 30 seconds and unlock your free FX tutorials right away. No credit card."}
</p>
</div>
<div
className={`w-element c1uplpdr cgp6dmr cwf6ek0 cla009f c1o9myb1 cv8j61y c74wwcj`}>
<div
className={`w-element c76gre3 c1jrlqnc c16sex2y c1nwssrt c69hj84 ca737b3 c1b5vsk ck5nxcg c1as2zv0 ccipldi`}>
<Image
src={"/assets/zero-mockup_NdFxNcw7vd_b0hADnIeTv.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cjoytku ceh9ki1 c1qwg0pk c14hlltl cx15901 c1oqiwbv c1tea0pn cxqu7yb c7f82gb c12yd2mc c1k97i06 clwgh1k c1rw8958 c1d5dzjf cuublu7 c1gqqnnq c6zw3pk c1op22ig`}>
{"01 YOUR FIRST FX"}
</span>
</div>
<div
className={`w-element c76gre3 c1jrlqnc c16sex2y c1nwssrt c69hj84 ca737b3 c1b5vsk ck5nxcg c1as2zv0 ccipldi`}>
<Image
src={"/assets/taqa-poster_t7T89rMdJqE_ZlIH8j0c4.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cjoytku ceh9ki1 c1qwg0pk c14hlltl cx15901 c1oqiwbv c1tea0pn cxqu7yb c7f82gb c12yd2mc c1k97i06 clwgh1k c1rw8958 c1d5dzjf cuublu7 c1gqqnnq c6zw3pk c1op22ig`}>
{"02 SABER · RAIN · SCAN"}
</span>
</div>
<div
className={`w-element c76gre3 c1jrlqnc c16sex2y c1nwssrt c69hj84 ca737b3 c1b5vsk ck5nxcg c1as2zv0 ccipldi`}>
<Image
src={"/assets/piliers-1_M-j15LUg8WU1v3IzU8hR5.jpg"}
className={`w-image c1v8oixt c1vjvdrb cnscxic`} />
<span
className={`w-element cjoytku ceh9ki1 c1qwg0pk c14hlltl cx15901 c1oqiwbv c1tea0pn cxqu7yb c7f82gb c12yd2mc c1k97i06 clwgh1k c1rw8958 c1d5dzjf cuublu7 c1gqqnnq c6zw3pk c1op22ig`}>
{"03 THE 5 PILLARS"}
</span>
</div>
</div>
<div
className={`w-element c104dzh9 cdyn38p c3p1lk2 ctwylrj`}>
<Link
href={"/sign-up"}
className={`w-element c1md3epk c14hlltl cx15901 c1x2cl73 cfi5xza c7gjtl0 czgf5oy c1y35qpz c10opg02 c1siyy2s chrek2d cqunxtp cuublu7 czy0c1a cktm0sy c6zw3pk c1vq9g8n c5nio3s cv9snjb cjcb4d8 c1t7t7ja ccipldi c17rs8ej c1qsa2qo`}>
{"START FOR FREE →"}
</Link>
<span
className={`w-element c1d5dzjf cj60eag`}>
{"Free forever · one-click unsubscribe"}
</span>
</div>
</div>
</div>
<div
className={`w-element cdwlnt0 c4z8q8l c1b5vsk ck5nxcg c17m6a5y c1b8b538 c1m7wt9n c1bpwklm c491u62`}>
<div
className={`w-element c1v8oixt c65l9ws c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cdyn38p clfl6yx c8dcg30`}>
<div
className={`w-element cw602p8 c13ege06`}>
<p
className={`w-element c1gk286r csi5j4c c2uhsyn cj60eag cwewqqu c18rnzxe`}>
{"QUESTIONS"}
</p>
<h2
className={`w-element c4tz3sf cqg5v15 cx15901 cax5syv c6zw3pk cwewqqu c1nt8z1c`}>
{"BEFORE "}
<span
className={`w-element c1msitwj`}>
{"YOU CHOOSE."}
</span>
</h2>
</div>
<HtmlEmbed
code={"<style>\n  .dojo-faq-list {\n    width: 100%;\n    font-family: Arial, Roboto, sans-serif;\n  }\n\n  .dojo-faq-item {\n    border-bottom: 1px solid rgba(0, 0, 0, 0.14);\n  }\n\n  .dojo-faq-question {\n    width: 100%;\n    background: transparent;\n    border: none;\n    padding: 24px 0;\n    display: flex;\n    justify-content: space-between;\n    align-items: center;\n    gap: 20px;\n    text-align: left;\n    cursor: pointer;\n    font-size: 16px;\n    font-weight: 700;\n    color: #18181B;\n    transition: color 0.2s ease;\n  }\n\n  .dojo-faq-question:hover {\n    color: #E62415;\n  }\n\n  /* 右侧圆形 + / × 按钮 */\n  .dojo-faq-icon {\n    width: 28px;\n    height: 28px;\n    min-width: 28px;\n    border-radius: 999px;\n    border: 1px solid #18181B;\n    color: #18181B;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-size: 16px;\n    font-weight: 400;\n    line-height: 1;\n    transition: all 0.25s ease;\n  }\n\n  /* 展开状态：圆圈和图标切换为品牌红，+ 旋转 45 度变成 × */\n  .dojo-faq-item.open .dojo-faq-icon {\n    border-color: #E62415;\n    color: #E62415;\n    transform: rotate(45deg);\n  }\n\n  .dojo-faq-answer {\n    max-height: 0;\n    overflow: hidden;\n    transition: max-height 0.32s cubic-bezier(0.22, 1, 0.36, 1), padding-bottom 0.32s ease;\n    padding-bottom: 0;\n  }\n\n  .dojo-faq-item.open .dojo-faq-answer {\n    max-height: 260px;\n    padding-bottom: 24px;\n  }\n\n  .dojo-faq-answer p {\n    margin: 0;\n    font-size: 14.5px;\n    line-height: 1.65;\n    color: #52525B;\n    max-width: 92%;\n  }\n</style>\n\n<div class=\"dojo-faq-list\" id=\"dojo-faq-list\">\n  <!-- 第 1 条：默认展开 -->\n  <div class=\"dojo-faq-item open\">\n    <button class=\"dojo-faq-question\" type=\"button\">\n      <span>I’m a beginner, which one should I take?</span>\n      <span class=\"dojo-faq-icon\">+</span>\n    </button>\n    <div class=\"dojo-faq-answer\">\n      <p>Never animated: take the Epic FX Pack or the Full Pack. You learn Adobe Animate from A to Z, even from zero. You can animate but you’re new to FX: Fire &amp; Explosion, and you leave with two shots to show.</p>\n    </div>\n  </div>\n\n  <!-- 第 2 条 -->\n  <div class=\"dojo-faq-item\">\n    <button class=\"dojo-faq-question\" type=\"button\">\n      <span>I already bought a course. Can I upgrade to the Full Pack?</span>\n      <span class=\"dojo-faq-icon\">+</span>\n    </button>\n    <div class=\"dojo-faq-answer\">\n      <p>Yes. Send me an email at julien.pingault@gmail.com with your purchase receipt and I will send you a personal discount link deducting what you already paid.</p>\n    </div>\n  </div>\n\n  <!-- 第 3 条 -->\n  <div class=\"dojo-faq-item\">\n    <button class=\"dojo-faq-question\" type=\"button\">\n      <span>Which software do I need?</span>\n      <span class=\"dojo-faq-icon\">+</span>\n    </button>\n    <div class=\"dojo-faq-answer\">\n      <p>All lessons are demonstrated in Adobe Animate, but the animation principles, timing, shapes, and compositing workflows apply to any 2D animation software (Toon Boom Harmony, TVPaint, Clip Studio Paint, Krita, Procreate Dreams).</p>\n    </div>\n  </div>\n\n  <!-- 第 4 条 -->\n  <div class=\"dojo-faq-item\">\n    <button class=\"dojo-faq-question\" type=\"button\">\n      <span>Where do I watch the courses?</span>\n      <span class=\"dojo-faq-icon\">+</span>\n    </button>\n    <div class=\"dojo-faq-answer\">\n      <p>Immediately after checkout, you get instant lifetime access to your private student dashboard on Teachable, accessible 24/7 from any computer, tablet, or phone.</p>\n    </div>\n  </div>\n\n  <!-- 第 5 条 -->\n  <div class=\"dojo-faq-item\">\n    <button class=\"dojo-faq-question\" type=\"button\">\n      <span>What if it’s not for me?</span>\n      <span class=\"dojo-faq-icon\">+</span>\n    </button>\n    <div class=\"dojo-faq-answer\">\n      <p>You are covered by a 30-day 100% money-back guarantee. One email is enough and I will refund you in full, with no conditions and no questions asked.</p>\n    </div>\n  </div>\n\n  <!-- 第 6 条 -->\n  <div class=\"dojo-faq-item\">\n    <button class=\"dojo-faq-question\" type=\"button\">\n      <span>Do I own what I create?</span>\n      <span class=\"dojo-faq-icon\">+</span>\n    </button>\n    <div class=\"dojo-faq-answer\">\n      <p>100%. Every shot, FX sequence, and exercise you animate during the training belongs entirely to you—use them freely in your demo reel, portfolio, or commercial projects.</p>\n    </div>\n  </div>\n</div>\n\n<script>\n  (function() {\n    function bindFaqAccordion() {\n      const items = document.querySelectorAll('#dojo-faq-list .dojo-faq-item');\n      if (!items.length) return;\n\n      items.forEach(item => {\n        const btn = item.querySelector('.dojo-faq-question');\n        if (!btn || btn.dataset.faqBound) return;\n        btn.dataset.faqBound = 'true';\n\n        btn.addEventListener('click', function() {\n          const isOpen = item.classList.contains('open');\n          // 先收起其他已展开项\n          items.forEach(el => el.classList.remove('open'));\n          // 若当前未展开则展开\n          if (!isOpen) {\n            item.classList.add('open');\n          }\n        });\n      });\n    }\n\n    bindFaqAccordion();\n    setTimeout(bindFaqAccordion, 800);\n  })();\n</script>"}
clientOnly={true}
executeScriptOnCanvas={true}
className={`w-html-embed`} />
</div>
</div>
<div
className={`w-element cv28i0q cmws6yp c4z8q8l`}>
<div
className={`w-element c1v8oixt c1o7pj8a c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cbecs3 clfl6yx c8dcg30 co9ialk`}>
<div
className={`w-element c1uplpdr c3cipst cwf6ek0 cla009f crhyb4g co9wl5j cbecs3`}>
<div
className={`w-element`}>
<p
className={`w-element c1gk286r csi5j4c cj60eag cwcxm9s c18rnzxe cwewqqu`}>
{"CONTACT"}
</p>
<h2
className={`w-element cwewqqu c1nt8z1c cax5syv c1sqclu3 ceucmz3 cx15901 csi5j4c`}>
{"A QUESTION? "}
<span
className={`w-element c1msitwj`}>
{"WRITE TO ME."}
</span>
</h2>
<p
className={`w-element czdxd5q c1a257sq c1ooa3k2 c1joagfh c1e04msl c1nt8z1c`}>
{"Course access, invoice, technical issue or a simple question: I answer personally."}
</p>
</div>
<div
className={`w-element`}>
<HtmlEmbed
clientOnly={true}
executeScriptOnCanvas={true}
code={"<style>\n  @import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');\n\n  .dojo-contact-box {\n    display: flex;\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 14px;\n    font-family: Arial, Roboto, sans-serif;\n  }\n\n  /* 外层白底黑框大胶囊 */\n  .dojo-email-pill {\n    display: inline-flex;\n    align-items: center;\n    gap: 10px;\n    background: #FFFFFF;\n    border: 1.5px solid #18181B;\n    border-radius: 999px;\n    padding: 6px 6px 6px 20px;\n    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);\n    flex-wrap: wrap;\n  }\n\n  .dojo-email-text {\n    font-family: 'Courier New', Courier, monospace;\n    font-size: 13.5px;\n    font-weight: 700;\n    color: #18181B;\n    margin-right: 4px;\n  }\n\n  .dojo-copy-btn {\n    background: #18181B;\n    color: #FFFFFF;\n    border: none;\n    border-radius: 999px;\n    padding: 9px 16px;\n    font-family: 'Anton', sans-serif;\n    font-size: 12px;\n    letter-spacing: 0.05em;\n    cursor: pointer;\n    transition: background 0.2s ease;\n  }\n\n  .dojo-copy-btn:hover {\n    background: #3f3f46;\n  }\n\n  .dojo-send-btn {\n    background: #E62415;\n    color: #111111;\n    text-decoration: none;\n    border-radius: 999px;\n    padding: 9px 18px;\n    font-family: 'Anton', sans-serif;\n    font-size: 12px;\n    letter-spacing: 0.05em;\n    display: inline-block;\n    transition: transform 0.15s ease;\n  }\n\n  .dojo-send-btn:hover {\n    transform: translateY(-1px);\n  }\n\n  .dojo-ig-link {\n    font-family: 'Courier New', Courier, monospace;\n    font-size: 12px;\n    color: #52525B;\n    text-decoration: underline;\n    text-underline-offset: 4px;\n  }\n\n  .dojo-ig-link:hover {\n    color: #18181B;\n  }\n</style>\n\n<div class=\"dojo-contact-box\">\n  <div class=\"dojo-email-pill\">\n    <span class=\"dojo-email-text\" id=\"dojo-email-addr\">julien.pingault@gmail.com</span>\n    <button type=\"button\" class=\"dojo-copy-btn\" id=\"dojo-copy-email-btn\">COPY</button>\n    <a href=\"mailto:julien.pingault@gmail.com\" class=\"dojo-send-btn\">SEND AN EMAIL</a>\n  </div>\n  <a href=\"https://instagram.com/deeamo_pro\" target=\"_blank\" class=\"dojo-ig-link\">Or DM me on Instagram: @deeamo_pro ↗</a>\n</div>\n\n<script>\n  (function() {\n    function bindCopyBtn() {\n      const btn = document.getElementById('dojo-copy-email-btn');\n      if (!btn || btn.dataset.bound) return;\n      btn.dataset.bound = 'true';\n      btn.addEventListener('click', function() {\n        navigator.clipboard.writeText('julien.pingault@gmail.com').then(() => {\n          btn.textContent = 'COPIED!';\n          btn.style.background = '#16a34a';\n          setTimeout(() => {\n            btn.textContent = 'COPY';\n            btn.style.background = '#18181B';\n          }, 1800);\n        });\n      });\n    }\n    bindCopyBtn();\n    setTimeout(bindCopyBtn, 800);\n  })();\n</script>"}
className={`w-html-embed`} />
<Link
href={"/student-login"}
className={`w-element c1md3epk c3tzm7b c1x2cl73 cfi5xza c7gjtl0 czgf5oy c1l2linw c13d6zu9 ca144bi c1wkz9k3 c1w5p44a cuublu7 cx15901 czy0c1a c6zw3pk c1op22ig`}>
{"ALREADY A STUDENT? STUDENT LOGIN →"}
</Link>
</div>
</div>
</div>
</div>
<div
id={"contact"}
className={`w-element c10ln39s c1u09pff c11k9n5i`}>
<div
className={`w-element c1v8oixt c65l9ws c33nm2q c1of9z1j c1c66cub c1xxvdc cc7wge3 cid5ip4 c104dzh9 c130af8q cg5ohke cdyn38p clfl6yx c8dcg30`}>
<div
className={`w-element cw602p8 c1bt9m7y`}>
<p
className={`w-element c103shd3 c1w5p44a csi5j4c c2uhsyn`}>
{"DEEAMO FULL PACK"}
</p>
<h2
className={`w-element cdbgpvo cax5syv cajgj7e c18y1k3i cwewqqu c1nt8z1c`}>
{"THE ONLY DEGREE"}
{""}
<br />
{""}
{"THAT COUNTS? "}
{""}
<br />
{""}
<span
className={`w-element c1msitwj`}>
{"YOUR PORTFOLIO."}
</span>
</h2>
<Link
href={"/#pack"}
className={`w-element c1md3epk czy0c1a c1e04msl czrznvr c6pxxaw c1bqgc4t cuublu7 c19lqc94 ckspi67 c1qnhd58 c9dlt0w c1x2cl73 cfi5xza c7gjtl0 czgf5oy csi5j4c c1vq9g8n c5nio3s cv9snjb cjcb4d8 c1t7t7ja c1b9fxoj chtypnj cw602p8 clctm31 c124gw9m`}>
{"UNLOCK EVERYTHING · $1,690"}
</Link>
<p
className={`w-element c13957er cobdjwv cwewqqu c1nt8z1c`}>
{"Lifetime access · 30-day guarantee"}
</p>
</div>
<div
className={`w-element c1v8oixt cuuj7og`}>
<div
className={`w-element c104dzh9 cg5ohke cdyn38p c16sdsw0 ch33qnu c1rcy7yp`}>
<div
className={`w-element`}>
<Image
src={"/assets/屏幕截图_2026-12-04_140839_-QcRoQwMXJ_if9Nw77YLx.png"}
className={`w-image`} />
</div>
<div
className={`w-element c104dzh9 c1o9myb1 cv8j61y`}>
<Link
href={"/#courses"}
className={`w-element c1n2mb3s c1gk286r csi5j4c coa35xx czy0c1a c1md3epk`}>
{"COURSES"}
</Link>
<Link
href={"/#pack"}
className={`w-element c1n2mb3s c1gk286r csi5j4c coa35xx czy0c1a c1md3epk`}>
{"FULL PACK"}
</Link>
<Link
href={"/#trial"}
className={`w-element c1n2mb3s c1gk286r csi5j4c coa35xx czy0c1a c1md3epk`}>
{"FREE"}
</Link>
<Link
href={"/#contact"}
className={`w-element c1n2mb3s c1gk286r csi5j4c coa35xx czy0c1a c1md3epk`}>
{"CONTACT"}
</Link>
<Link
href={"/student-login"}
className={`w-element c1n2mb3s c1gk286r csi5j4c coa35xx czy0c1a c1md3epk`}>
{"STUDENT LOGIN"}
</Link>
</div>
<div
className={`w-element c104dzh9 ch33qnu c1rcy7yp`}>
<Link
className={`w-element c1gu6zvo czy0c1a c1gk286r coa35xx csi5j4c c1md3epk`}>
{"LEGAL NOTICE"}
</Link>
<Link
className={`w-element c1gu6zvo czy0c1a c1gk286r coa35xx csi5j4c c1md3epk`}>
{"TERMS"}
</Link>
<Link
className={`w-element c1gu6zvo czy0c1a c1gk286r coa35xx csi5j4c c1md3epk`}>
{"PRIVACY"}
</Link>
</div>
</div>
<p
className={`w-element cj60eag c1gk286r c1hbd0yi c1nt8z1c`}>
{"Deeamo Dojo · 2D FX school · secure checkout via Teachable"}
</p>
</div>
</div>
</div>
<HtmlEmbed
code={"<style>\n  html[lang=\"zh-CN\"] h1,\n  html[lang=\"zh-CN\"] h2,\n  html[lang=\"zh-CN\"] h3,\n  html[lang=\"zh-CN\"] .anton-text {\n    font-family: \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei\", sans-serif !important;\n    font-weight: 900 !important;\n    letter-spacing: -0.02em !important;\n    line-height: 1.15 !important;\n  }\n</style>\n\n<script>\n  (function () {\n    function norm(str) {\n      return str\n        .replace(/[\\u2018\\u2019]/g, \"'\")\n        .replace(/[\\u201C\\u201D]/g, '\"')\n        .replace(/[\\u2013\\u2014]/g, '-')\n        .replace(/\\s+/g, ' ')\n        .trim()\n        .toLowerCase();\n    }\n\n    const rawDict = {\n      // ================= 1. 顶部导航与下拉框 =================\n      \"courses\": \"全部课程\",\n      \"full pack\": \"全套合集\",\n      \"free\": \"免费试学\",\n      \"contact\": \"联系我们\",\n      \"student login\": \"学员登录\",\n      \"unlock everything\": \"解锁全部课程\",\n      \"unlock everything · $1,690\": \"解锁全部课程 · $1,690\",\n      \"unlock everything ·$1,690\": \"解锁全部课程 · $1,690\",\n      \"see the courses\": \"浏览全部课程\",\n      \"see the course →\": \"查看课程详情 →\",\n      \"see forge your style →\": \"查看《锻造个人画风》→\",\n      \"in the full pack →\": \"包含在全套合集中 →\",\n      \"see the whole catalogue →\": \"查看完整课程目录 →\",\n      \"composition & storyboard\": \"构图与分镜设计\",\n      \"style bonus\": \"随画风课附赠\",\n      \"pack only\": \"仅限全套合集\",\n      \"composition & storyboard\": \"构图与分镜设计\",\n      \"master the flame from scratch.\": \"从零开始全面掌控火焰特效。\",\n      \"shapes, timing, heat, dissipation: learn to animate realistic and stylized fire with full control.\": \"形态、节奏、热浪与消散：全面掌控写实与风格化火焰动画的制作秘诀。\",\n      \"1.5+ h · 15 lessons · 5 workshops\": \"1.5+ 小时 · 15 节课程 · 5 个实战案例\",\n      // ================= 合作工作室与代表作跑马灯补全 =================\n      \"blur studio\": \"Blur 工作室\",\n      \"guerrilla games\": \"游骑兵工作室 (Guerrilla)\",\n      \"ubisoft\": \"育碧\",\n      \"predator: killer of killers\": \"《铁血战士：杀戮之王》\",\n\n      // ================= 2. 首屏 Hero 区 =================\n      \"deeamo dojo · 2d fx school\": \"DEEAMO 道场 · 2D 特效学院\",\n      \"every 2d fx course. one access.\": \"全套 2D 特效课程。<span style='color:#FF2415'>一次解锁。</span>\",\n      \"every 2d fx course.one access.\": \"全套 2D 特效课程。<span style='color:#FF2415'>一次解锁。</span>\",\n      \"every 2d\": \"全套 2D\",\n      \"fx course.\": \"特效课程。\",\n      \"one access.\": \"一次解锁。\",\n      \"fire · explosion · epic · style · color · compositing · sakuga\": \"火焰 · 爆破 · 史诗特效 · 个人风格 · 色彩 · 后期合成 · 作画疯魔\",\n      \"lifetime access · 30-day guarantee · one payment or 12 instalments\": \"永久观看权限 · 30天无忧退款保障 · 支持一次性付清或12期分期\",\n\n      // ================= 3. 数据背书与评价卡片 =================\n      \"since 2017\": \"自 2017 年起\",\n      \"i teach what i do in production\": \"只教一线商业实战的核心技术\",\n      \"+57h\": \"+57 小时\",\n      \"+57 h\": \"+57 小时\",\n      \"of training\": \"纯干货系统教学\",\n      \"video lessons\": \"高清实战视频课\",\n      \"riot games\": \"拳头游戏\",\n      \"my method trained artists there\": \"该套方法论已为该工作室培养多名画师\",\n      \"hired at riot games\": \"已入职拳头游戏 (RIOT GAMES)\",\n      \"followed without speaking french\": \"不懂法语也能无障碍跟学\",\n      \"« i've seen plenty of 2d courses, this is by far the best. in many others, you just watch someone draw, without the how or the why. here, you learn why. »\": \"“我看过很多 2D 特效课，这是迄今为止最好的一套。很多课程只是看别人画，不讲方法也不讲原理；而在这里，你能真正学懂背后的底层逻辑。”\",\n      \"« rather than spending 3 to 4 years at a private school paying off a loan, this method is really worth it. in a few days, i understood the principles of fx animation. »\": \"“与其背负贷款在私立学校花上三四年，这套教学法真的物超所值。短短几天内，我就彻底搞懂了特效动画的核心原理。”\",\n      \"« moving through space, deformation and fusion are super interesting, and what i loved most was the impact frames. »\": \"“空间穿梭、形变与融合的讲解非常有趣，我最喜欢的是关于张力帧（Impact Frames）的剖析。”\",\n      \"« really nice and easy to follow introduction course, had a ton of fun. thank you very much for sharing your knowledge. »\": \"“非常棒且通俗易懂的入门课程，学习过程充满乐趣，非常感谢你的无私分享。”\",\n      \"« the step-by-step tutorials are clear and effective, the theory concise and well explained. enough to build a solid workflow. »\": \"“循序渐进的教程清晰高效，理论讲解精炼透彻，足以帮你搭建起一套扎实的商业工作流。”\",\n      \"« i have taken numerous 2d fx courses over the years, but yours is hands down the best. it guides you step by step from level 1, like leveling up in a video game. i don't speak french and followed along with the audio muted, just watching your hand-drawn demos, and it was crystal clear. »\": \"“这些年我上过无数 2D 特效课，你这套无疑是最顶尖的。它像打游戏升级一样带你从 1 级一步步进阶。我完全不懂法语，全程静音只看你的手绘演示，依然清晰明了。”\",\n      \"intro course\": \"免费入门课\",\n      \"self-taught · south korea\": \"自学画师 · 韩国\",\n\n     // ================= 4. 痛点共鸣区 =================\n      \"where you might be right now\": \"你现在可能正面临的困境\",\n      \"you work like crazy. and your portfolio stays silent.\": \"你拼命爆肝练习，可<span style='color:#FF2415'>作品集却依然无人问津。</span>\",\n      \"you have the gear.\": \"设备软件全都有。\",\n      \"the tablet, animate, the adobe suite. maybe even the degree. and still, you don't know what else to do.\": \"数位板、Animate、Adobe 全家桶一应俱全，甚至科班毕业。但你依然不知道下一步该怎么突破。\",\n      \"you apply.\": \"简历作品到处投。\",\n      \"you send your portfolio. you barely get a reply. the jobs go to someone else.\": \"投出作品集却石沉大海，几乎收不到回复，心仪的 Offer 总是被别人拿走。\",\n      \"you've tried it all.\": \"野路子全试过了。\",\n      \"tutorials, streams, expert timelapses. every time, the \\\"aha\\\". and your portfolio? back to square one.\": \"零散教程、直播录屏、大佬延时摄影全看遍了。每次看都觉得“恍然大悟”，一到自己做作品集却又打回原形。\",\n      \"the problem isn't you. you spent hours mastering the software. not yet what makes animation hold up.\": \"问题不在你不够努力。你花了几百小时熟练操作软件，却<span style='color:#FF2415'>还没掌握真正让动画“站得住脚”的核心规律。</span>\",\n      \"the problem isn't you. you spent hours mastering the software.not yet what makes animation hold up.\": \"问题不在你不够努力。你花了几百小时熟练操作软件，却<span style='color:#FF2415'>还没掌握真正让动画“站得住脚”的核心规律。</span>\",\n      \"the problem isn't you. you spent hours mastering the software.\": \"问题不在你不够努力。你花了几百小时熟练操作软件，\",\n      \"not yet what makes animation hold up.\": \"却还没掌握真正让动画“站得住脚”的核心规律。\",\n\n      // ================= 5. 四大能力区 =================\n      \"what you learn\": \"你将学到什么\",\n      \"animate. stylise. color. composite.\": \"动态制作 · 风格塑造 · <span style='color:#FF2415'>色彩把控 · 后期合成。</span>\",\n      \"every skill of an fx artist, in one pack.\": \"一名商业特效师所需的全部核心技能，一站式打包掌握。\",\n      \"01 · animation\": \"01 · 动画动态\",\n      \"learn the secrets of 2d fx animation.\": \"掌握 2D 特效动画的核心奥秘。\",\n      \"timing that snaps. spacing that adds weight. frame by frame, like in a studio.\": \"极具张力的时间节奏（Timing），赋予体积与重量的间距控制（Spacing）。纯正一线工作室级逐帧制作流程。\",\n      \"02 · style\": \"02 · 个人风格\",\n      \"find your signature.\": \"建立独树一帜的视觉签名。\",\n      \"your shapes, your rhythm, your design choices: what makes your fx recognisable at first glance.\": \"你的图形剪影、运动韵律与设计取舍：让你的特效作品一眼就能被认出来。\",\n      \"03 · color\": \"03 · 色彩情绪\",\n      \"create your moods.\": \"驾驭光影与氛围色调。\",\n      \"same flame, another palette, and your shot tells a different story. your colour decides what the viewer feels.\": \"同样的火焰形态，换一套配色方案，镜头就会讲述截然不同的故事。你的色彩决定了观众的情绪体验。\",\n      \"04 · compositing\": \"04 · 后期合成\",\n      \"the finishing touch that goes wow.\": \"点石成金、<span style='color:#FF2415'>令人惊艳的最终质感。</span>\",\n      \"glow, light, integration: that's where your shot goes from \\\"clean\\\" to \\\"wow\\\".\": \"辉光氛围、光影交互与画面融合：正是这一步让你的镜头从“干净利落”跃升至“惊艳全场”。\",\n\n      // ================= 6. 课程卡片目录 =================\n      \"what you unlock\": \"你将解锁的内容\",\n      \"the whole dojo. all 7 courses.\": \"全套道场体系。<span style='color:#FF2415'>全部 7 门核心课程。</span>\",\n      \"the whole dojo.\": \"全套道场体系。\",\n      \"all 7 courses.\": \"全部 7 门核心课程。\",\n      \"beginner\": \"零基础入门\",\n      \"beginner · masterclass\": \"入门 · 大师专项课\",\n      \"total beginner → advanced\": \"纯零基础 → 高阶精通\",\n      \"beginner · intermediate\": \"入门 · 进阶提升\",\n      \"bonus · included in style\": \"赠课 · 含于《锻造画风》中\",\n      \"included in style\": \"随画风课附赠\",\n      \"all levels\": \"全阶段适用\",\n      \"in the full pack\": \"全套合集专属\",\n      \"advanced\": \"高阶专精\",\n      \"fire master\": \"火焰大师\",\n      \"your first fire.\": \"你的第一团高燃火焰。\",\n      \"animate a living flame, frame by frame, from calm fire to stylised fire.\": \"逐帧绘制鲜活跃动的火焰，从平静火苗到强风格化烈焰全面掌控。\",\n      \"11 tutorials · 70 videos · ~4 h\": \"11 个实战章节 · 70 节视频 · 约 4 小时\",\n      \"explosion\": \"极致爆破\",\n      \"the boom that gets a reaction.\": \"引爆视觉冲击的震撼炸裂。\",\n      \"flash, impact, expansion, smoke: the full explosion, a to z.\": \"闪光、冲击波、膨胀与烟尘：从零到一完整拆解全套爆炸流程。\",\n      \"40 min · 9 lessons · 7 workshops\": \"40 分钟精华 · 9 节课程 · 7 个实战案例\",\n      \"epic fx\": \"史诗级特效\",\n      \"bring the chaos to life.\": \"赋予狂暴能量鲜活生命力。\",\n      \"even from zero: animate from a to z, then 44 fx to create. laser, liquid, smoke, impact, reflections.\": \"纯零基础也能上手：从 Animate 软件全套入门到 44 种高燃特效实战，涵盖激光、流体、烟雾、打击感与反射。\",\n      \"14+ h · 90+ videos · 8 modules\": \"14+ 小时 · 90+ 节视频 · 8 大模块\",\n      \"forge your style\": \"锻造个人画风\",\n      \"a visual signature people recognise before they see your name. a 90-day quest.\": \"打造让人未见其名先识其画的个人风格，开启 90 天高强度蜕变之旅。\",\n      \"17+ h · 110+ videos\": \"17+ 小时 · 110+ 节视频\",\n      \"perspective\": \"空间透视法则\",\n      \"the 3rd dimension.\": \"突破平面的三维空间感。\",\n      \"shots that guide the eye.\": \"引导视觉焦点的镜头语言。\",\n      \"framing, readability, staging: your fx serves the shot and reads at first glance.\": \"取景构图、画面可读性与舞台调度：让特效服务于整体镜头，一眼清晰易读。\",\n      \"place your effects in space: depth, volume, fx that come at the camera.\": \"把特效真正放进三维空间：景深、体积感以及迎面冲向镜头的透视张力。\",\n      \"included in forge your style\": \"已包含在《锻造个人画风》中\",\n      \"color samurai\": \"色彩武士\",\n      \"shadows, light, gradients, moods: your palette makes people feel what you want.\": \"阴影、受光、渐变与情绪氛围：用高级配色精准传递视觉感染力。\",\n      \"8.5+ h · 72 videos · 8 modules\": \"8.5+ 小时 · 72 节视频 · 8 大模块\",\n      \"compositing\": \"后期合成\",\n      \"the finishing touch.\": \"点石成金的最终质感。\",\n      \"6.5+ h · 70 videos · 7 steps\": \"6.5+ 小时 · 70 节视频 · 7 大步骤\",\n      \"glow, light, integration: your shot goes from \\\"clean\\\" to \\\"wow\\\".\": \"辉光、光效与画面融合：让你的镜头从“干净利落”跃升至“惊艳全场”。\",\n      \"7 courses. 1 access.\": \"7 门核心课程，<span style='color:#FFFFFF'>一次全部解锁。</span>\",\n      \"7 courses.1 access.\": \"7 门核心课程，<span style='color:#FFFFFF'>一次全部解锁。</span>\",\n      \"1 access.\": \"一次全部解锁。\",\n      \"unlock everything →\": \"解锁全部课程 →\",\n      \"sakuga\": \"作画疯魔 (SAKUGA)\",\n      \"the japanese anime style.\": \"纯正日式热血动画美学。\",\n      \"impact frames, speed lines, shakecam: the shots people pause to watch.\": \"黑白张力帧、速度线与镜头震动：打造让人忍不住逐帧暂停拉片的名场面。\",\n      \"9+ h · 60 videos · 14 sequences\": \"9+ 小时 · 60 节视频 · 14 组高燃镜头\",\n      \"deeamo full pack\": \"Deeamo 全套大礼包\",\n      \"7 courses. 1 access.\": \"7 门核心课程，<span style='color:#FF2415'>一次全部解锁。</span>\",\n      \"don't want to choose? take it all, for life.\": \"不想做选择题？一次打包带走，终身无限次学习。\",\n      \"\\\"deeamo full pack\": \"“DEEAMO 全套大礼包\",\n      \"\\\"deeamo full pack\\\"\": \"“DEEAMO 全套大礼包”\",\n\n      // ================= 7. 选课指南 & 教学方法论 & 冰山能力 =================\n      \"not sure which one to take?\": \"不确定该选哪一门课？\",\n      \"answer one question.\": \"只需回答<span style='color:#FF2415'>一个问题。</span>\",\n      \"where are you in animation today?\": \"你目前的动画基础处于哪个阶段？\",\n      \"i've never animated\": \"我完全没画过动画\",\n      \"epic fx or full pack\": \"《史诗级特效》或《全套合集》\",\n      \"starting from zero: you learn adobe animate from a to z, then your first fx. no prerequisites.\": \"纯零基础起步：从零系统学习 Adobe Animate，随后亲手完成你的第一个特效，无需任何前置基础。\",\n      \"i can animate, i'm new to fx\": \"我有动画基础，但刚接触特效\",\n      \"fire & explosion\": \"《火焰大师》与《极致爆破》\",\n      \"your first fire, then your first explosion. two shots an art director recognises instantly. from $49.\": \"先画好第一团火，再攻克第一次大爆炸。做出两个让主美一眼认可的硬核镜头，仅需 $49 起。\",\n      \"i already animate well\": \"我已经具备扎实的动画功底\",\n      \"impact frames and sequences people pause on. the level of the great japanese animators.\": \"挑战让人逐帧暂停拉片的张力帧与高燃镜头，直达日本顶尖原画师水准。\",\n      \"i want everything\": \"我全都要，一步到位\",\n      \"all 7 courses, in any order. stop choosing, start moving.\": \"全部 7 门课程自由安排学习顺序。告别纠结，立刻开始行动。\",\n      \"the method\": \"核心教学法\",\n      \"execute. propose. get called back.\": \"高效执行 · 主动提案 · 赢得回头客。\",\n      \"a studio looks for two things: someone who delivers right, and someone who brings ideas. the courses train both.\": \"商业工作室看重两点：能准确按时交付的人，以及能提出创意想法的人。这套课程将两者同步训练。\",\n      \"01 · practice\": \"01 · 高强度实战\",\n      \"you animate exactly what you have in mind\": \"把脑海中的画面分毫不差地画出来。\",\n      \"you animate exactly what you have in mind.\": \"把脑海中的画面分毫不差地画出来。\",\n      \"guided exercises, frame by frame. you build flight hours and spot what holds you back.\": \"手把手逐帧引导练习，快速积累实战飞行小时数，精准揪出限制你进步的瓶颈。\",\n      \"02 · technique\": \"02 · 工业级技法\",\n      \"the level a studio expects.\": \"达到商业工作室要求的专业水准。\",\n      \"timing, spacing, workflow, clean files. everything a pro does without thinking. you deliver fast. and right.\": \"节奏、间距、工作流与规范整洁的工程文件。掌握职业画师肌肉记忆般的工作习惯，交付又快又稳。\",\n      \"03 · art\": \"03 · 艺术审美与提案\",\n      \"become the one with ideas.\": \"成为团队里能出点子的核心创作者。\",\n      \"you no longer just follow the reference. you know why a shot works and how to improve it. you propose. people listen.\": \"不再盲目照搬参考图，而是彻底理解镜头为何出彩、如何优化升级。当你提出方案时，团队都会认真倾听。\",\n      \"the summit\": \"最终巅峰目标\",\n      \"your portfolio.\": \"你的个人作品集。\",\n      \"everything you create is yours. every exercise you nail goes straight into your portfolio.\": \"你在课程中创作的所有作品版权完全归你所有，每一个攻克的实战练习都能直接放进求职作品集。\",\n      \"what lies beneath the fx\": \"特效表象之下的底层内功\",\n      \"fx are the visible part of the iceberg.\": \"炫酷的特效只是冰山<span style='color:#FF2415'>露出水面的那一角。</span>\",\n      \"underneath, you train the skills that separate a beginner from an animation samurai.\": \"在水面之下，你将锤炼真正区分新手与“动画武士”的五大底层核心能力。\",\n      \"fire\": \"火焰\",\n      \"epic\": \"史诗特效\",\n      \"style\": \"个人画风\",\n      \"color\": \"色彩\",\n      \"rhythm\": \"节奏感\",\n      \"visual acuity\": \"视觉敏锐度\",\n      \"dexterity\": \"手眼协调力\",\n      \"space\": \"空间感\",\n      \"creativity\": \"创造力\",\n      \"projecting yourself in time. thinking your animation in timing.\": \"在时间轴上推演动态，用时间节奏（Timing）思维构建动画。\",\n      \"thinking in images. seeing details, shapes, colors.\": \"建立画面思维，敏锐捕捉细节、剪影形状与色彩变化。\",\n      \"putting your ideas on the tablet. hand-eye coordination.\": \"在数位板上精准落笔，锤炼流畅自如的手眼协调控制力。\",\n      \"thinking in volumes. animating in depth.\": \"建立三维体积思维，在纵深空间中设计运动轨迹。\",\n      \"daring to leave the refs. inventing your own fx.\": \"敢于脱离现成参考，独立设计并发明属于你自己的原创特效。\",\n\n      // ================= 8. Full Pack 价格与讲师模块 =================\n      \"fire, explosion, epic fx, style, color, compositing, sakuga. everything i know, in any order, for life.\": \"火焰、爆破、史诗特效、个人画风、色彩、后期合成、作画疯魔。我毕生所学的全部技法，自由安排学习顺序，终身有效。\",\n      \"everything included\": \"全套包含以下全部内容\",\n      \"fire master and the explosion masterclass\": \"《火焰大师》与《极致爆破大师课》\",\n      \"epic fx pack\": \"《史诗级特效》完整课程包\",\n      \"forge your style, with its 2 bonuses: composition & storyboard, perspective\": \"《锻造个人画风》及两大附赠专项课：《构图与分镜》、《空间透视》\",\n      \"compositing (only available in the pack)\": \"《后期合成》（仅限全套合集专属提供）\",\n      \"the art of sakuga\": \"《作画疯魔的艺术 (Sakuga)》\",\n      \"updates and courses added to the pack\": \"后续新增课程与内容更新全部免费解锁\",\n      \"7 formations\": \"包含全部 7 套系统课程\",\n      \"à la carte value $2,274\": \"单买总价值 $2,274\",\n      \"that's $584 saved\": \"立省 $584 美元\",\n      \"one-time payment · lifetime access · no subscription\": \"一次性买断 · 永久观看权限 · 无任何后续订阅费\",\n      \"or pay in 12 × $149\": \"或选择 12 期分期付款（每期 $149）\",\n      \"instant access secure teachable checkout 30-day guarantee\": \"支付后立即开通 · Teachable 官方安全支付 · 30 天无理由退款保障\",\n      \"day guarantee. satisfied or refunded.\": \"天无忧保障。不满意全额退款。\",\n      \"30 days to try it. if it's not for you, one email is enough: i refund you in full, no conditions, no questions.\": \"整整 30 天充分体验。如果觉得不适合你，只需发一封邮件即可全额退款，无任何附加条件，绝不追问。\",\n      \"your teacher\": \"你的主讲导师\",\n      \"julien. aka deeamo.\": \"Julien（业内人称 <span style='color:#FF2415'>Deeamo</span>）。\",\n      \"2d fx artist for over 15 years. 8 years at ankama, then freelance for the studios behind the trailers and series you watch.\": \"拥有逾 15 年实战经验的资深 2D 特效师。曾在 Ankama 任职 8 年，随后作为自由特效导演服务于你熟知的各大顶级游戏宣传片与动画剧集工作室。\",\n      \"fx design and art direction on predator: killer of killers. valorant trailer at blur studio. netflix, riot games, blizzard, nike, apple, ubisoft.\": \"曾担任《铁血战士：杀戮之王》特效设计与艺术指导，参与 Blur Studio 制作的《无畏契约 (Valorant)》CG 宣传片，合作客户涵盖 Netflix、拳头游戏、暴雪、耐克、苹果与育碧。\",\n      \"since 2017, i've taught the same techniques i use in production. my method has been used to train artists in-house at riot games.\": \"自 2017 年起，我将商业项目中真正使用的实战技法倾囊相授。我的教学体系更曾被拳头游戏（Riot Games）引入用于内部画师培训。\",\n      \"predator\": \"铁血战士\",\n      \"valorant\": \"无畏契约\",\n      \"netflix\": \"网飞 (Netflix)\",\n      \"riot games\": \"拳头游戏\",\n      \"blizzard\": \"暴雪\",\n      \"nike\": \"耐克\",\n      \"apple\": \"苹果\",\n      \"ankama\": \"Ankama 动画\",\n      \"▶ watch the demo reel\": \"▶ 观看作品集演示\",\n      \"watch the demo reel\": \"观看作品集演示\",\n\n      // ================= 9. 本次截图2与截图3 补齐的全部剩余英文 =================\n      \"not ready yet?\": \"还没准备好直接入手？\",\n      \"start for free.\": \"先从<span style='color:#EAB308'>免费试学</span>开始。\",\n      \"start\": \"先从\",\n      \"for free.\": \"免费试学开始。\",\n      \"create your account in 30 seconds and unlock your free fx tutorials right away. no credit card.\": \"30 秒免费创建账号，立即解锁精选 2D 特效试学教程，无需绑定信用卡。\",\n      \"01 your first fx\": \"01 你的第一个特效\",\n      \"01your first fx\": \"01 你的第一个特效\",\n      \"02 saber · rain · scan\": \"02 光剑 · 雨滴 · 扫描波\",\n      \"02saber · rain · scan\": \"02 光剑 · 雨滴 · 扫描波\",\n      \"03 the 5 pillars\": \"03 特效五大核心支柱\",\n      \"03the 5 pillars\": \"03 特效五大核心支柱\",\n      \"start for free →\": \"免费开始试学 →\",\n      \"free forever · one-click unsubscribe\": \"永久免费试学 · 支持一键退订\",\n      \"questions\": \"常见问题解答\",\n      \"before you choose.\": \"在你<span style='color:#FF2415'>做出决定之前。</span>\",\n      \"yes. send me an email at julien.pingault@gmail.com with your purchase receipt and i will send you a personal discount link deducting what you already paid.\": \"可以的。只需将你的购买收据发送邮件至 julien.pingault@gmail.com，我就会为你生成专属补差价优惠链接，直接全额抵扣你已支付的金额。\",\n      \"all lessons are demonstrated in adobe animate, but the animation principles, timing, shapes, and compositing workflows apply to any 2d animation software (toon boom harmony, tvpaint, clip studio paint, krita, procreate dreams).\": \"所有课程均使用 Adobe Animate 进行演示，但其中传授的动画原理、时间节奏、图形设计与后期合成工作流适用于任何 2D 动画软件（如 Toon Boom Harmony、TVPaint、Clip Studio Paint、Krita、Procreate Dreams 等）。\",\n      \"immediately after checkout, you get instant lifetime access to your private student dashboard on teachable, accessible 24/7 from any computer, tablet, or phone.\": \"结账完成后，你将立即获得 Teachable 专属学员后台的永久访问权限，支持随时随地通过电脑、平板或手机 7×24 小时在线观看。\",\n      \"you are covered by a 30-day 100% money-back guarantee. one email is enough and i will refund you in full, with no conditions and no questions asked.\": \"你享有 30 天 100% 无忧退款保障。只需发一封邮件即可为你全额退款，无任何附加条件，也绝不追问原因。\",\n      \"100%. every shot, fx sequence, and exercise you animate during the training belongs entirely to you-use them freely in your demo reel, portfolio, or commercial projects.\": \"100% 归你所有。你在课程训练中绘制的每一个镜头、特效序列和实战练习的版权均完全属于你——可自由用于你的个人作品集、求职 Demo Reel 或商业项目。\",\n      \"i'm a beginner, which one should i take?\": \"我是纯零基础新手，应该选哪一门课？\",\n      \"never animated: take the epic fx pack or the full pack. you learn adobe animate from a to z, even from zero. you can animate but you're new to fx: fire & explosion, and you leave with two shots to show.\": \"从未画过动画：建议直接选择《史诗级特效》或《全套合集》，课程会带你从零掌握 Adobe Animate；如果你已有动画基础但刚接触特效，推荐从《火焰大师》与《极致爆破》入手，学完就能收获两个拿得出手的硬核镜头。\",\n      \"i already bought a course. can i upgrade to the full pack?\": \"我已经买过其中一门单课了，可以补差价升级到全套合集吗？\",\n      \"which software do i need?\": \"学习这些课程需要准备什么软件？\",\n      \"where do i watch the courses?\": \"购买后在哪里观看课程视频？\",\n      \"what if it's not for me?\": \"如果买完发现不适合自己怎么办？\",\n      \"do i own what i create?\": \"我在课程练习中创作的作品版权归谁？\",\n      \"a question? write to me.\": \"还有疑问？<span style='color:#FF2415'>直接写信给我。</span>\",\n      \"a question?\": \"还有疑问？\",\n      \"write to me.\": \"直接写信给我。\",\n      \"course access, invoice, technical issue or a simple question: i answer personally.\": \"无论是课程权限、发票开具、技术问题还是任何选课咨询，我都会亲自回复。\",\n      \"copy\": \"复制\",\n      \"send an email\": \"发送邮件\",\n      \"or dm me on instagram: @deeamo_pro ↗\": \"或在 Instagram 上私信我：@deeamo_pro ↗\",\n      \"already a student? student login →\": \"已是注册学员？点击登录 →\",\n      \"the only degree that counts? your portfolio.\": \"唯一真正有用的硬核文凭是什么？<span style='color:#FF2415'>你的个人作品集。</span>\",\n      \"the only degree\": \"唯一真正有用的\",\n      \"that counts?\": \"硬核文凭是什么？\",\n      \"your portfolio.\": \"你的个人作品集。\",\n      \"lifetime access · 30-day guarantee\": \"永久观看 · 30天退款保障\",\n      \"legal notice\": \"法律声明\",\n      \"terms\": \"服务条款\",\n      \"privacy\": \"隐私政策\",\n      \"all 7 courses · lifetime access · 30-day guarantee\": \"涵盖全部 7 门核心课 · 永久有效 · 30天退款保障\"\n    };\n\n    const dict = {};\n    Object.keys(rawDict).forEach(k => {\n      dict[norm(k)] = rawDict[k];\n    });\n\n    function indexAllContent() {\n      // 1. 优先扫描不含图片/媒体标签的标题与段落容器\n      document.querySelectorAll('h1, h2, h3, h4, p, a, button, span, div, li, text').forEach(el => {\n        if (el.closest('#dojo-lang-switch') || el.dataset.en) return;\n        // 严格保护包含图片、SVG、视频或块级子元素的容器，绝不覆盖其 innerHTML\n        if (el.querySelector('img, svg, video, div, section, p, h1, h2, h3, ul, ol')) return;\n        const key = norm(el.textContent);\n        if (key && dict[key]) {\n          el.dataset.en = el.innerHTML;\n          el.dataset.zh = dict[key];\n        }\n      });\n\n      // 2. 再扫描独立纯文本节点（安全替换 textNode，绝对不触碰旁边的 img 标签）\n      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);\n      let node;\n      while ((node = walker.nextNode())) {\n        const parent = node.parentElement;\n        if (!parent || parent.closest('#dojo-lang-switch') || parent.closest('[data-en]') || ['SCRIPT', 'STYLE'].includes(parent.tagName)) continue;\n        const key = norm(node.nodeValue);\n        if (key && dict[key] && !parent.dataset.en) {\n          // 如果父元素里还混着 img/svg，仅绑定在当前文本节点上，不破坏兄弟图片\n          if (parent.querySelector('img, svg, video')) {\n            node._enText = node.nodeValue;\n            node._zhText = dict[key].replace(/<[^>]+>/g, '');\n            node._isDualText = true;\n          } else {\n            parent.dataset.en = parent.innerHTML;\n            parent.dataset.zh = dict[key];\n          }\n        }\n      }\n    }\n\n    function setLanguage(lang) {\n      const optEn = document.getElementById('lang-opt-en');\n      const optCn = document.getElementById('lang-opt-cn');\n\n      if (optEn && optCn) {\n        optEn.style.transition = 'background-color 0.2s ease, color 0.2s ease';\n        optCn.style.transition = 'background-color 0.2s ease, color 0.2s ease';\n\n        if (lang === 'zh') {\n          optEn.style.backgroundColor = 'transparent';\n          optEn.style.color = '#71717A';\n          optCn.style.backgroundColor = '#18181B';\n          optCn.style.color = '#FFFFFF';\n          optCn.style.borderRadius = '999px';\n        } else {\n          optEn.style.backgroundColor = '#18181B';\n          optEn.style.color = '#FFFFFF';\n          optEn.style.borderRadius = '999px';\n          optCn.style.backgroundColor = 'transparent';\n          optCn.style.color = '#71717A';\n        }\n      }\n\n      document.querySelectorAll('[data-en][data-zh]').forEach(el => {\n        el.innerHTML = lang === 'zh' ? el.dataset.zh : el.dataset.en;\n      });\n\n      // 同步切换混排文本节点\n      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);\n      let node;\n      while ((node = walker.nextNode())) {\n        if (node._isDualText) {\n          node.nodeValue = lang === 'zh' ? node._zhText : node._enText;\n        }\n      }\n\n      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';\n      localStorage.setItem('dojo_lang', lang);\n    }\n\n    function bindLangButton() {\n      indexAllContent();\n      const btn = document.getElementById('dojo-lang-switch');\n      if (!btn || btn.dataset.langBound) return;\n      btn.dataset.langBound = 'true';\n      btn.style.cursor = 'pointer';\n\n      const current = localStorage.getItem('dojo_lang') || 'en';\n      setLanguage(current);\n\n      btn.addEventListener('click', function (e) {\n        e.preventDefault();\n        e.stopPropagation();\n        const now = localStorage.getItem('dojo_lang') || 'en';\n        setLanguage(now === 'en' ? 'zh' : 'en');\n      });\n    }\n\n    bindLangButton();\n    setTimeout(bindLangButton, 500);\n    setTimeout(bindLangButton, 1500);\n  })();\n</script>"}
clientOnly={true}
executeScriptOnCanvas={true}
className={`w-html-embed`} />
<HtmlEmbed
clientOnly={true}
executeScriptOnCanvas={true}
code={"<style>\n  html {\n    scroll-behavior: smooth;\n  }\n  /* 自动为所有带 ID 的锚点板块顶部留出 90px 安全间距，防止标题被悬浮导航栏遮挡 */\n  section[id], div[id] {\n    scroll-margin-top: 90px;\n  }\n</style>\n\n<script>\n  (function () {\n    // 拦截所有站内 #锚点 链接，强制使用丝滑滚动并自动收起下拉菜单\n    document.addEventListener(\"click\", function (e) {\n      const link = e.target.closest('a[href^=\"#\"], a[href^=\"/#\"]');\n      if (!link) return;\n\n      const rawHref = link.getAttribute(\"href\");\n      const hashIndex = rawHref.indexOf(\"#\");\n      if (hashIndex === -1) return;\n\n      const targetId = rawHref.slice(hashIndex + 1);\n      if (!targetId) return;\n\n      const targetEl = document.getElementById(targetId);\n      if (targetEl) {\n        e.preventDefault();\n\n        // 如果是从“全部课程”下拉面板点击的，顺便收起面板\n        const dropdown = document.getElementById(\"dojo-nav-dropdown\");\n        if (dropdown) dropdown.classList.remove(\"is-open\");\n\n        // 计算扣除顶部悬浮导航栏高度（约 85px）后的精准位置并平滑滑动\n        const navOffset = 85;\n        const elementPosition = targetEl.getBoundingClientRect().top;\n        const offsetPosition = elementPosition + window.pageYOffset - navOffset;\n\n        window.scrollTo({\n          top: offsetPosition,\n          behavior: \"smooth\"\n        });\n      }\n    });\n  })();\n\n  (function () {\n    function resumeHomeVideos() {\n      const videos = document.querySelectorAll(\"video\");\n      videos.forEach((v) => {\n        // 强制补齐浏览器允许自动播放的必要属性\n        v.muted = true;\n        v.playsInline = true;\n        v.loop = true;\n\n        // 如果视频还没加载出画面，先重载再播放\n        if (v.readyState === 0) {\n          v.load();\n        }\n        if (v.paused) {\n          v.play().catch(() => {});\n        }\n      });\n    }\n\n    // 1. 首次加载执行\n    resumeHomeVideos();\n    setTimeout(resumeHomeVideos, 300);\n\n    // 2. 监听 Webstudio 单页路由切回主页（DOM 新增 video 节点或地址栏变化时立即唤醒）\n    if (!window.__HOME_VIDEO_WATCHER__) {\n      window.__HOME_VIDEO_WATCHER__ = true;\n      window.addEventListener(\"popstate\", () => setTimeout(resumeHomeVideos, 150));\n      window.addEventListener(\"pageshow\", () => setTimeout(resumeHomeVideos, 150));\n\n      const observer = new MutationObserver(() => {\n        if (document.querySelector(\"video\")) {\n          resumeHomeVideos();\n        }\n      });\n      observer.observe(document.body, { childList: true, subtree: true });\n    }\n  })();\n</script>"}
className={`w-html-embed`} />
</Body>
}


      export { Page }
    