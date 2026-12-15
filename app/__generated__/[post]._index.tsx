/* eslint-disable */
      /* This is a auto generated file for building the project */ 


      import { Fragment, useState } from "react";
      import { renderText, useResource, useVariableState } from "@webstudio-is/react-sdk/runtime";
      import { Body as Body, Link as Link } from "@webstudio-is/sdk-components-react-router";
import { Input as Input, HtmlEmbed as HtmlEmbed } from "@webstudio-is/sdk-components-react/components";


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
className={`w-element c1055mdr c1c66cub c1xxvdc c1re7p77 ${""}`}>
<div
className={`w-element ceeacck c1xhdmz5 cuuj7og c33nm2q c1of9z1j c1v8oixt c1kcxbvc cc8b5v3 csl6vw5 cryii1v c104dzh9 cdyn38p cog6ts0 cuvzhpk c1mjad2e c187qvak cam1ifp cnym60n ${""}`}>
<div
className={`w-element c104dzh9 cg5ohke cuuj7og cdyn38p c1v8oixt c1aoyvun czz8hgw c1o7pj8a c33nm2q c1of9z1j`}>
<Link
href={"/forum"}
className={`w-element c1md3epk czy0c1a c1ser7bi c1x2cl73 cfi5xza c7gjtl0 czgf5oy crnyoku c1a5zoe2 clwgh1k c1rw8958 c1jbm2zm c11gkekt`}>
{"返回学员社区"}
</Link>
<Link
href={"/student-login"}
className={`w-element c1md3epk c1ser7bi czy0c1a ${"global-auth-trigger"}`}>
{"登录"}
</Link>
</div>
</div>
<div
className={`w-element c1v8oixt cxnmygb cdcmntz c107qkgy c33nm2q c1of9z1j ctz4p8j cgv7fsc c104dzh9 c130af8q c1o9myb1 cv8j61y chrbyq ${"pd-container"}`}>
<div
className={`w-element cuvzhpk ctxwvkm c7bm0u5 c1a4y5zf c37lfni cv9xv8f ci6ow5v`}>
<div
className={`w-element c104dzh9 c1izlbed c3p1lk2 ctwylrj cg5ohke cdyn38p`}>
<div
className={`w-element c104dzh9 c1izlbed c3p1lk2 ctwylrj cdyn38p`}>
<p
className={`w-element ${"pd-author"}`}>
{"MOTTO MBONGUE LOUIS"}
</p>
<p
className={`w-element c1nt8z1c cwewqqu c1dh8qhu c1d5dzjf c1x2cl73 cfi5xza c7gjtl0 czgf5oy c12qbuar c8o5084 clwgh1k c1rw8958 c1ehmxp4 c1w9tud6 ${"pd-category"}`}>
{"学员评价"}
</p>
<span
className={`w-element c178nzxz c1mrwkxu c1x2cl73 cfi5xza c7gjtl0 czgf5oy cm8yxt7 crnyoku c1a5zoe2 clwgh1k c1rw8958 c1rfynis ${"pd-featured"}`}>
{"★ 讲师已点评"}
</span>
</div>
<p
className={`w-element c1piz63y ${"pd-time"}`}>
{"2小时前"}
</p>
</div>
<h2
className={`w-element ${"pd-title"}`}>
{"从零基础到独立做出全流程风格化水墨特效——学习心得与作品复盘"}
</h2>
<p
className={`w-element cwewqqu c1nt8z1c c6bd0al c8voeqp c1ooa3k2 ${"post-content"}`}>
{"与其背负贷款在私立学校花上三四年，这套教学法真的物超所值。短短几天内，我就彻底搞懂了特效动画的核心原理。顺便分享一下在 Houdini 和 UE5 Niagara 联调中解决材质噪点与消散边缘过渡的心得，欢迎同期学员交流。"}
<br />
{""}
<br />
{"一、核心制作思路复盘"}
<br />
{"之前自己摸索水墨刀光时，总是把重点放在贴图绘制上，结果进引擎后边缘非常生硬，缺乏水墨在宣纸上晕染的呼吸感。跟着课程拆解后，我把流程重新梳理成了三步："}
<br />
{"1. Houdini 路径与属性驱动：利用 Curve 配合 Sweep 生成基础刀光网格，在 Attribute Wrangle 中写入沿切线方向的渐变衰减属性（@Cd 与 @Alpha），并导出带自定义 UV 的低面数模型。"}
<br />
{"2. 材质双层噪点扰动：在 UE5 材质编辑器里，用一张低频 Flowmap 扭曲 UV 制造水墨流动感，再叠加一张高频分形噪点控制边缘溶解阈值，避免了单一噪点带来的机械重复感。"}
<br />
{"3. Niagara 粒子拖尾补细节：在主刀光消散的瞬间，通过 Sample Static Mesh 采样网格表面，生成几缕细碎的墨点粒子向切线外侧飘散，整体层次感瞬间拉满。"}
<br />
{""}
<br />
{"二、踩坑与参数微调记录"}
<br />
{"刚开始导入 UE5 时，发现刀光在高速挥动帧会出现明显的贴图拉伸和边缘锯齿。后来排查发现是 UV 流动速度与粒子生命周期曲线（Scale Color / Dynamic Parameter）没有对齐。把溶解曲线改成前快后慢的指数缓动，并开启材质的双面软混合后，水墨晕开的质感终于顺滑了。"}
<br />
{""}
<br />
{"感谢 DEEAMO 讲师在作业群里的逐帧指导，接下来准备挑战下一章节的复杂破阵冲击波案例！"}
<br />
{""}
</p>
<div
className={`w-element c104dzh9 c1izlbed cdyn38p cl7d0ek c1u0nhwd c19lqc94 c17j8cdc c1okg0m3 clya02w cagh9h3`}>
<button
className={`w-element cuvzhpk c1agjevj c1i1ijba c1hnald5 cnh9jrz cmev9iz c1hn576j c1as19ly c8mp9yi c1x2cl73 cfi5xza c7gjtl0 czgf5oy c5ibgdx c1g1oalw c1d173qw cjngeem c88hweo c11lvddw ct635hl ${"pd-like-btn"}`}>
{"♡ 赞同 55"}
</button>
<button
className={`w-element cuvzhpk c1agjevj c1i1ijba c1hnald5 cnh9jrz cmev9iz c1hn576j c1as19ly c8mp9yi c1x2cl73 cfi5xza c7gjtl0 czgf5oy c5ibgdx c1g1oalw c1d173qw cjngeem c88hweo c11lvddw ct635hl ${"pd-bookmark-btn"}`}>
{"☆ 收藏"}
</button>
<p
className={`w-element cwewqqu c1nt8z1c c88hweo c18kj29k c1jbm2zm ${"pd-reply-count"}`}>
{"💬 共 3 条回复"}
</p>
</div>
</div>
<div
className={`w-element cuvzhpk ctxwvkm c7bm0u5 c1a4y5zf c37lfni cu0ajgk c16d34v0 czxz326 ck3bvat c104dzh9 c130af8q ch33qnu c1rcy7yp cv9xv8f`}>
<div
className={`w-element c104dzh9 cg5ohke cdyn38p`}>
<p
className={`w-element cc5rbny ct635hl csi5j4c ${"pd-comments-title"}`}>
{"全部评论(3)"}
</p>
<p
className={`w-element c19l0qr5 c1piz63y ${"pd-role-hint"}`}>
{"欢迎参与技术交流与点评"}
</p>
</div>
<div
className={`w-element c104dzh9 c130af8q cnaulik c4tohm7 c1ueibq9 cv5hu76 c1okg0m3 c17ted5u cagh9h3`}>
<Input
placeholder={"写下你的学习心得、技术提问或交流看法..."}
className={`w-element c1quut3c c1v8oixt c1lvaf5b c11e3hcz c12eoyqi cdsetp5 ccn3b5c c1y35qpz c10opg02 cuh3gkl c8u5ejm c1agjevj c1i1ijba c1hnald5 cnh9jrz cmev9iz c1hn576j c1as19ly c8mp9yi ${"pd-comment-input"}`} />
<div
className={`w-element c104dzh9 c1izlbed cdyn38p cg5ohke`}>
<p
className={`w-element c1w5p44a c18kj29k ${"pd-identity-tip"}`}>
{"你当前未登录，"}
<Link
href={"/student-login"}
className={`w-element cgvltwj`}>
{"立即登录"}
</Link>
{"后即可参与互动"}
</p>
<button
className={`w-element c1deco27 c1x2cl73 cfi5xza c7gjtl0 czgf5oy c12miwg1 c16ej9it c1b8g3ti c13d6zu9 c1wkz9k3 csi5j4c c9k759y ${"pd-submit-btn"}`}>
{"去登录并评论"}
</button>
</div>
</div>
<div
className={`w-element c104dzh9 c130af8q cxmwtrb c2tjr1r ${"pd-comment-list"}`}>
<div
className={`w-element cxhbi40 c11e3hcz c12eoyqi cdsetp5 ccn3b5c c19lqc94 ckspi67 cpc30lu c1164mdb c104dzh9 csgclps c1ltt8ze c130af8q c67pbo8`}>
<div
className={`w-element c104dzh9 c1izlbed cdyn38p cg5ohke`}>
<div
className={`w-element c104dzh9 c1izlbed csgclps c1ltt8ze cdyn38p`}>
<p
className={`w-element c88hweo ct635hl c1jbm2zm`}>
{"DEEAMO 讲师"}
</p>
<span
className={`w-element csi5j4c c12miwg1 c1x2cl73 cfi5xza c7gjtl0 czgf5oy c1deco27 c16m6tri cm7m6ug cz7v41p c67sj7a c1gk286r c1rfynis ${"pd-featured"}`}>
{"★ 讲师管理员"}
</span>
</div>
<div
className={`w-element c104dzh9 c1izlbed cnaulik c4tohm7 cdyn38p`}>
<p
className={`w-element c1d5dzjf c1piz63y cuvzhpk`}>
{"1小时前"}
</p>
<button
className={`w-element cuvzhpk c1a7j3r5 cf2d3gx c1055g0c cmcgdoi c1agjevj c1i1ijba c1hnald5 cnh9jrz c1x2cl73 cfi5xza c7gjtl0 czgf5oy cgvltwj c1d5dzjf c12qbuar clwgh1k c1rw8958`}>
{"删除"}
</button>
</div>
</div>
<p
className={`w-element c1a257sq c1tt2ig c1r3hym`}>
{"总结得非常到位！双层噪点（低频 Flowmap + 高频细节）正是避免水墨边缘出现“塑料感”的关键。你在 Niagara 里用切线速度驱动墨点飘散的处理也很细腻，继续保持这个节奏，期待你的破阵冲击波作业！"}
</p>
</div>
<div
className={`w-element c4gh70t c11e3hcz c12eoyqi cdsetp5 ccn3b5c c19lqc94 ckspi67 cpc30lu c1164mdb c104dzh9 csgclps c1ltt8ze c130af8q c1hex5du`}>
<div
className={`w-element c104dzh9 c1izlbed cdyn38p cg5ohke`}>
<div
className={`w-element c104dzh9 c1izlbed csgclps c1ltt8ze cdyn38p`}>
<p
className={`w-element c88hweo ct635hl c1jbm2zm`}>
{"CHEN_VFX"}
</p>
<span
className={`w-element csi5j4c c1dt8up9 c1x2cl73 cfi5xza c7gjtl0 czgf5oy c1kbb99l c16m6tri cm7m6ug cz7v41p c67sj7a c1gk286r c1rfynis ${"pd-featured"}`}>
{"学员"}
</span>
</div>
<div
className={`w-element c104dzh9 c1izlbed cnaulik c4tohm7 cdyn38p`}>
<p
className={`w-element c1d5dzjf c1piz63y cuvzhpk`}>
{"42分钟前"}
</p>
<button
className={`w-element cuvzhpk c1a7j3r5 cf2d3gx c1055g0c cmcgdoi c1agjevj c1i1ijba c1hnald5 cnh9jrz c1x2cl73 cfi5xza c7gjtl0 czgf5oy cgvltwj c1d5dzjf c12qbuar clwgh1k c1rw8958`}>
{"删除"}
</button>
</div>
</div>
<p
className={`w-element c1a257sq c1tt2ig c1r3hym`}>
{"太及时了！我昨天做水墨剑气的时候也是溶解边缘特别生硬，原来是 UV 流动速度和 Dynamic Parameter 曲线没对齐，马上去改一下曲线斜率试试。"}
</p>
</div>
<div
className={`w-element c4gh70t c11e3hcz c12eoyqi cdsetp5 ccn3b5c c19lqc94 ckspi67 cpc30lu c1164mdb c104dzh9 csgclps c1ltt8ze c130af8q c1hex5du`}>
<div
className={`w-element c104dzh9 c1izlbed cdyn38p cg5ohke`}>
<div
className={`w-element c104dzh9 c1izlbed csgclps c1ltt8ze cdyn38p`}>
<p
className={`w-element c88hweo ct635hl c1jbm2zm`}>
{"KAI_SHADER"}
</p>
<span
className={`w-element csi5j4c c1dt8up9 c1x2cl73 cfi5xza c7gjtl0 czgf5oy c1kbb99l c16m6tri cm7m6ug cz7v41p c67sj7a c1gk286r c1rfynis ${"pd-featured"}`}>
{"学员"}
</span>
</div>
<div
className={`w-element c104dzh9 c1izlbed cnaulik c4tohm7 cdyn38p`}>
<p
className={`w-element c1d5dzjf c1piz63y cuvzhpk`}>
{"18分钟前"}
</p>
<button
className={`w-element cuvzhpk c1a7j3r5 cf2d3gx c1055g0c cmcgdoi c1agjevj c1i1ijba c1hnald5 cnh9jrz c1x2cl73 cfi5xza c7gjtl0 czgf5oy cgvltwj c1d5dzjf c12qbuar clwgh1k c1rw8958`}>
{"删除"}
</button>
</div>
</div>
<p
className={`w-element c1a257sq c1tt2ig c1r3hym`}>
{"请问楼主在 Houdini 导出刀光网格时，UV 是直接用 Sweep 自带的 uv 还是在 VEX 里按弧长重新归一化的？"}
</p>
</div>
</div>
</div>
</div>
<HtmlEmbed
code={"<style>\n  /* 主帖底部点赞按钮激活态与悬停 */\n  .pd-like-btn {\n    cursor: pointer !important;\n    transition: all 0.15s ease;\n    user-select: none;\n  }\n  .pd-like-btn:hover {\n    border-color: rgba(230, 46, 27, 0.45) !important;\n  }\n  .pd-like-btn.is-liked {\n    border-color: rgba(230, 46, 27, 0.35) !important;\n    background-color: rgba(230, 46, 27, 0.08) !important;\n    color: #E62E1B !important;\n    font-weight: 700 !important;\n  }\n\n  /* 发表评论提交按钮 */\n  .pd-submit-btn {\n    cursor: pointer !important;\n    transition: opacity 0.2s ease, transform 0.1s ease;\n  }\n  .pd-submit-btn:hover {\n    opacity: 0.9;\n  }\n  .pd-submit-btn:active {\n    transform: scale(0.98);\n  }\n\n  /* 楼中楼正在回复提示栏（自动挂载在输入框上方） */\n  .pd-replying-banner {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 7px 14px;\n    margin-bottom: 8px;\n    border-radius: 10px;\n    background: rgba(230, 46, 27, 0.06);\n    border: 1px solid rgba(230, 46, 27, 0.2);\n    font-size: 12.5px;\n    color: #1C1C1E;\n  }\n  .pd-replying-banner strong {\n    color: #E62E1B;\n    font-weight: 700;\n  }\n  .pd-cancel-reply-btn {\n    border: none;\n    background: none;\n    color: #8E8E93;\n    font-size: 12px;\n    cursor: pointer;\n    padding: 2px 6px;\n  }\n  .pd-cancel-reply-btn:hover {\n    color: #E62E1B;\n  }\n\n  /* 评论列表挂载容器内每条评论的卡片样式 */\n  .pd-comment-item {\n    padding: 16px 18px;\n    border-radius: 14px;\n    background: #F9F9FB;\n    border: 1px solid #F0F0F5;\n    display: flex;\n    flex-direction: column;\n    gap: 8px;\n  }\n  .pd-comment-item.is-admin-comment {\n    background: rgba(230, 46, 27, 0.03);\n    border-color: rgba(230, 46, 27, 0.18);\n  }\n  .pd-comment-top {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 10px;\n    flex-wrap: wrap;\n  }\n  .pd-comment-user {\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    font-size: 13.5px;\n    font-weight: 700;\n    color: #1C1C1E;\n  }\n\n  .pd-admin-tag,\n  .pd-student-tag {\n    display: inline-flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    width: auto !important;\n    min-width: unset !important;\n    max-width: fit-content !important;\n    padding: 2px 9px !important;\n    margin: 0 !important;\n    border-radius: 999px !important;\n    font-size: 11px !important;\n    font-weight: 700 !important;\n    font-style: normal !important;\n    line-height: 1.4 !important;\n    white-space: nowrap !important;\n  }\n  .pd-admin-tag {\n    background: #E62E1B !important;\n    color: #FFFFFF !important;\n  }\n  .pd-student-tag {\n    background: #E5E5EA !important;\n    color: #4A4A52 !important;\n  }\n\n  .pd-comment-actions {\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    font-size: 12px;\n    color: #8E8E93;\n  }\n\n    /* 评论点赞、回复与删除小胶囊按钮（覆盖全站默认 button 宽大样式） */\n  .pd-cmt-action-btn,\n  .pd-del-comment-btn {\n    display: inline-flex !important;\n    align-items: center !important;\n    justify-content: center !important;\n    gap: 4px !important;\n    width: auto !important;\n    min-width: unset !important;\n    max-width: fit-content !important;\n    height: auto !important;\n    min-height: unset !important;\n    padding: 2px 9px !important;\n    margin: 0 !important;\n    border-radius: 999px !important;\n    font-size: 11.5px !important;\n    font-weight: 600 !important;\n    line-height: 1.35 !important;\n    white-space: nowrap !important;\n    cursor: pointer !important;\n    transition: all 0.15s ease;\n  }\n\n  .pd-cmt-action-btn {\n    border: 1px solid #E5E5EA !important;\n    background: #FFFFFF !important;\n    color: #636366 !important;\n  }\n  .pd-cmt-action-btn:hover {\n    border-color: rgba(230, 46, 27, 0.4) !important;\n    color: #E62E1B !important;\n  }\n  .pd-cmt-action-btn.is-liked {\n    border-color: rgba(230, 46, 27, 0.35) !important;\n    background: rgba(230, 46, 27, 0.08) !important;\n    color: #E62E1B !important;\n  }\n\n  .pd-del-comment-btn {\n    border: 1px solid rgba(230, 46, 27, 0.35) !important;\n    background: #FFFFFF !important;\n    color: #E62E1B !important;\n  }\n  .pd-del-comment-btn:hover {\n    background: #E62E1B !important;\n    color: #FFFFFF !important;\n  }\n\n\n  .pd-comment-text {\n    margin: 0;\n    font-size: 14.5px;\n    line-height: 1.65;\n    color: #2C2C2E;\n    white-space: pre-wrap;\n    word-break: break-word;\n  }\n  .pd-mention-tag {\n    color: #E62E1B;\n    font-weight: 700;\n    background: rgba(230, 46, 27, 0.07);\n    padding: 1px 6px;\n    border-radius: 6px;\n    margin-right: 4px;\n  }\n  .pd-empty-comments {\n    text-align: center;\n    padding: 32px 0;\n    color: #8E8E93;\n    font-size: 14px;\n  }\n  .pd-bookmark-btn.is-liked { \n    border-color: rgba(230, 46, 27, 0.35) !important; \n    background-color: rgba(230, 46, 27, 0.08) !important; \n    color: #E62E1B !important; \n    font-weight: 700 !important; \n  }\n</style>\n\n<script>\n  (function () {\n    const POSTS_STORE_KEY = \"DEEAMO_FORUM_POSTS_DB\";\n    const COMMENTS_STORE_KEY = \"DEEAMO_FORUM_COMMENTS_DB\";\n    const BOOKMARKS_STORE_KEY = \"DEEAMO_USER_BOOKMARKS_DB\";\n    const ACTIVE_POST_SESSION_KEY = \"DEEAMO_ACTIVE_POST_ID\";\n    const DEFAULT_POST_ID = \"post_motto_ink_vfx\";\n\n    let activeReplyTarget = null;\n\n    const DEFAULT_FULL_CONTENT = `与其背负贷款在私立学校花上三四年，这套教学法真的物超所值。短短几天内，我就彻底搞懂了特效动画的核心原理。顺便分享一下在 Houdini 和 UE5 Niagara 联调中解决材质噪点与消散边缘过渡的心得，欢迎同期学员交流。\n\n一、核心制作思路复盘\n之前自己摸索水墨刀光时，总是把重点放在贴图绘制上，结果进引擎后边缘非常生硬，缺乏水墨在宣纸上晕染的呼吸感。跟着课程拆解后，我把流程重新梳理成了三步：\n1. Houdini 路径与属性驱动：利用 Curve 配合 Sweep 生成基础刀光网格，在 Attribute Wrangle 中写入沿切线方向的渐变衰减属性（@Cd 与 @Alpha），并导出带自定义 UV 的低面数模型。\n2. 材质双层噪点扰动：在 UE5 材质编辑器里，用一张低频 Flowmap 扭曲 UV 制造水墨流动感，再叠加一张高频分形噪点控制边缘溶解阈值，避免了单一噪点带来的机械重复感。\n3. Niagara 粒子拖尾补细节：在主刀光消散的瞬间，通过 Sample Static Mesh 采样网格表面，生成几缕细碎的墨点粒子向切线外侧飘散，整体层次感瞬间拉满。\n\n二、踩坑与参数微调记录\n刚开始导入 UE5 时，发现刀光在高速挥动帧会出现明显的贴图拉伸和边缘锯齿。后来排查发现是 UV 流动速度与粒子生命周期曲线（Scale Color / Dynamic Parameter）没有对齐。把溶解曲线改成前快后慢的指数缓动，并开启材质的双面软混合后，水墨晕开的质感终于顺滑了。\n\n感谢 DEEAMO 讲师在作业群里的逐帧指导，接下来准备挑战下一章节的复杂破阵冲击波案例！`;\n\n    const SEED_COMMENTS = [\n      {\n        id: \"cmt_seed_1\",\n        authorName: \"DEEAMO 讲师\",\n        authorEmail: \"admin@deeamo.com\",\n        role: \"admin\",\n        content:\n          \"总结得非常到位！双层噪点（低频 Flowmap + 高频细节）正是避免水墨边缘出现“塑料感”的关键。你在 Niagara 里用切线速度驱动墨点飘散的处理也很细腻，继续保持这个节奏，期待你的破阵冲击波作业！\",\n        createdAt: \"1小时前\",\n        likes: 12,\n        likedBy: []\n      },\n      {\n        id: \"cmt_seed_2\",\n        authorName: \"CHEN_VFX\",\n        authorEmail: \"chen_vfx@qq.com\",\n        role: \"student\",\n        content:\n          \"太及时了！我昨天做水墨剑气的时候也是溶解边缘特别生硬，原来是 UV 流动速度和 Dynamic Parameter 曲线没对齐，马上去改一下曲线斜率试试。\",\n        createdAt: \"42分钟前\",\n        likes: 5,\n        likedBy: []\n      },\n      {\n        id: \"cmt_seed_3\",\n        authorName: \"KAI_SHADER\",\n        authorEmail: \"vfx_student@qq.com\",\n        role: \"student\",\n        replyToName: \"MOTTO MBONGUE LOUIS\",\n        content:\n          \"请问楼主在 Houdini 导出刀光网格时，UV 是直接用 Sweep 自带的 uv 还是在 VEX 里按弧长重新归一化的？\",\n        createdAt: \"18分钟前\",\n        likes: 3,\n        likedBy: []\n      }\n    ];\n\n    // 判断当前是否确实处于帖子详情页（防止 SPA 切换回 /forum 时误改导航栏标题）\n    function isCurrentPostPage() {\n      const path = window.location.pathname || \"\";\n      if (path.includes(\"/forum\") || path.includes(\"/profile\") || path.includes(\"/checkout\")) {\n        return false;\n      }\n      return (\n        path.includes(\"/post\") ||\n        Boolean(document.querySelector(\".pd-comment-list\") || document.querySelector(\".pd-title\"))\n      );\n    }\n\n    function resolveCurrentPostId() {\n      const params = new URLSearchParams(window.location.search);\n      const urlId = params.get(\"id\");\n      if (urlId) {\n        try {\n          localStorage.setItem(ACTIVE_POST_SESSION_KEY, urlId);\n          sessionStorage.setItem(ACTIVE_POST_SESSION_KEY, urlId);\n        } catch (e) {}\n        return urlId;\n      }\n      try {\n        return (\n          sessionStorage.getItem(ACTIVE_POST_SESSION_KEY) ||\n          localStorage.getItem(ACTIVE_POST_SESSION_KEY) ||\n          DEFAULT_POST_ID\n        );\n      } catch (e) {\n        return DEFAULT_POST_ID;\n      }\n    }\n\n    function getAuthUser() {\n      if (typeof window.getCurrentUser === \"function\") {\n        return window.getCurrentUser();\n      }\n      try {\n        const raw = localStorage.getItem(\"DEEAMO_GLOBAL_USER\");\n        if (raw) return JSON.parse(raw);\n        if (localStorage.getItem(\"dojo_logged_in\") === \"true\") {\n          const email = localStorage.getItem(\"dojo_user_email\") || \"\";\n          const isAdmin = email.toLowerCase() === \"admin@deeamo.com\";\n          return {\n            email: email,\n            name: isAdmin ? \"DEEAMO 讲师\" : email.split(\"@\")[0].toUpperCase() || \"学员\",\n            role: isAdmin ? \"admin\" : \"student\"\n          };\n        }\n      } catch (e) {}\n      return null;\n    }\n\n    function getPostsDB() {\n      try {\n        return JSON.parse(localStorage.getItem(POSTS_STORE_KEY) || \"{}\");\n      } catch (e) {\n        return {};\n      }\n    }\n\n    function savePostsDB(db) {\n      localStorage.setItem(POSTS_STORE_KEY, JSON.stringify(db));\n    }\n\n    function getCommentsDB() {\n      try {\n        return JSON.parse(localStorage.getItem(COMMENTS_STORE_KEY) || \"{}\");\n      } catch (e) {\n        return {};\n      }\n    }\n\n    function saveCommentsDB(db) {\n      localStorage.setItem(COMMENTS_STORE_KEY, JSON.stringify(db));\n    }\n\n    function getBookmarksDB() {\n      try {\n        return JSON.parse(localStorage.getItem(BOOKMARKS_STORE_KEY) || \"{}\");\n      } catch (e) {\n        return {};\n      }\n    }\n\n    function saveBookmarksDB(db) {\n      localStorage.setItem(BOOKMARKS_STORE_KEY, JSON.stringify(db));\n    }\n\n    function escapeHTML(str) {\n      return String(str)\n        .replace(/&/g, \"&amp;\")\n        .replace(/</g, \"&lt;\")\n        .replace(/>/g, \"&gt;\")\n        .replace(/\"/g, \"&quot;\");\n    }\n\n    function formatNowTime() {\n      const d = new Date();\n      const pad = (n) => String(n).padStart(2, \"0\");\n      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;\n    }\n\n    function ensurePostAndComments(postId) {\n      const pDB = getPostsDB();\n      let post = pDB[postId];\n\n      if (!post) {\n        post = {\n          id: postId,\n          author: \"MOTTO MBONGUE LOUIS\",\n          title: \"从零基础到独立做出全流程风格化水墨特效——学习心得与作品复盘\",\n          content: DEFAULT_FULL_CONTENT,\n          categoryName: \"学员评价\",\n          timeText: \"2小时前\",\n          featured: true,\n          likes: 38,\n          liked: false,\n          repliesCount: SEED_COMMENTS.length\n        };\n        pDB[postId] = post;\n        savePostsDB(pDB);\n      } else if (\n        (postId === DEFAULT_POST_ID || (post.author && post.author.includes(\"MOTTO\"))) &&\n        (!post.content || post.content.length < 180)\n      ) {\n        post.content = DEFAULT_FULL_CONTENT;\n        pDB[postId] = post;\n        savePostsDB(pDB);\n      }\n\n      const cDB = getCommentsDB();\n      if (!cDB[postId]) {\n        cDB[postId] = postId === DEFAULT_POST_ID ? [...SEED_COMMENTS] : [];\n        saveCommentsDB(cDB);\n      }\n\n      return { post, commentList: cDB[postId] };\n    }\n\n    function renderReplyingBanner(commentInput) {\n      if (!commentInput || !commentInput.parentElement) return;\n      const parent = commentInput.parentElement;\n      let banner = parent.querySelector(\".pd-replying-banner\");\n\n      if (!activeReplyTarget) {\n        if (banner) banner.remove();\n        return;\n      }\n\n      if (!banner) {\n        banner = document.createElement(\"div\");\n        banner.className = \"pd-replying-banner\";\n        parent.insertBefore(banner, commentInput);\n      }\n      banner.innerHTML = `\n        <span>正在回复 <strong>@${escapeHTML(activeReplyTarget.authorName)}</strong></span>\n        <button type=\"button\" class=\"pd-cancel-reply-btn\">取消回复</button>\n      `;\n    }\n\n    function syncManualLayoutData() {\n      // 【防误伤守卫】非详情页环境下直接退出，不触碰导航栏标题\n      if (!isCurrentPostPage()) return;\n\n      const postId = resolveCurrentPostId();\n      const { post, commentList } = ensurePostAndComments(postId);\n\n      // 仅匹配正文容器内的标题，绝不匹配 header / nav 内的标题\n      const titleEl =\n        document.querySelector(\".pd-title\") ||\n        Array.from(document.querySelectorAll(\"h1, h2\")).find((el) => !el.closest(\"header, nav\"));\n      const contentEl =\n        document.querySelector(\".pd-content\") ||\n        (titleEl && titleEl.nextElementSibling ? titleEl.nextElementSibling : null);\n      const authorEl = document.querySelector(\".pd-author\");\n      const catEl = document.querySelector(\".pd-category\");\n      const featuredEl = document.querySelector(\".pd-featured\");\n      const timeEl = document.querySelector(\".pd-time\");\n      const likeBtn = document.querySelector(\".pd-like-btn\");\n      const bmBtn = document.querySelector(\".pd-bookmark-btn\");\n      const replyCountEl = document.querySelector(\".pd-reply-count\");\n\n      const commentsTitleEl = document.querySelector(\".pd-comments-title\");\n      const roleHintEl = document.querySelector(\".pd-role-hint\");\n      const identityTipEl = document.querySelector(\".pd-identity-tip\");\n      const commentInput = document.querySelector(\".pd-comment-input\");\n      const submitBtn = document.querySelector(\".pd-submit-btn\");\n      const commentListEl = document.querySelector(\".pd-comment-list\");\n\n      if (authorEl) authorEl.textContent = post.author;\n      if (catEl) catEl.textContent = post.categoryName || \"学员评价\";\n      if (timeEl) timeEl.textContent = post.timeText || \"2小时前\";\n      if (titleEl) titleEl.textContent = post.title;\n      if (contentEl) {\n        contentEl.style.whiteSpace = \"pre-wrap\";\n        contentEl.innerHTML = \"\";\n        contentEl.textContent = post.content || \"该学员暂未填写更多详细正文。\";\n      }\n      if (featuredEl) {\n        featuredEl.style.display = post.featured ? \"\" : \"none\";\n      }\n\n      const user = getAuthUser();\n      const isAdmin = Boolean(user && user.role === \"admin\");\n      const currentUserKey = user ? (user.email || user.name).toLowerCase() : \"guest\";\n\n      if (likeBtn) {\n        likeBtn.classList.toggle(\"is-liked\", Boolean(post.liked));\n        likeBtn.textContent = `${post.liked ? \"♥\" : \"♡\"} 赞同 ${post.likes || 0}`;\n      }\n\n      if (bmBtn) {\n        bmBtn.style.cursor = \"pointer\";\n        const bmDB = getBookmarksDB();\n        const isBookmarked = Boolean(\n          user && Array.isArray(bmDB[currentUserKey]) && bmDB[currentUserKey].includes(postId)\n        );\n        bmBtn.classList.toggle(\"is-liked\", isBookmarked);\n        bmBtn.textContent = isBookmarked ? \"★ 已收藏\" : \"☆ 收藏\";\n      }\n\n      if (replyCountEl) {\n        replyCountEl.textContent = `💬 共 ${commentList.length} 条回复`;\n      }\n      if (commentsTitleEl) {\n        commentsTitleEl.textContent = `全部评论（${commentList.length}）`;\n      }\n\n      if (roleHintEl) {\n        roleHintEl.textContent = \"欢迎参与技术交流与点评\";\n      }\n\n      if (identityTipEl) {\n        if (user) {\n          identityTipEl.innerHTML = `当前发言身份：<strong>${escapeHTML(user.name)}</strong>（${\n            isAdmin ? \"讲师管理员\" : \"学员\"\n          }）`;\n        } else {\n          const backUrl = encodeURIComponent(window.location.pathname + window.location.search);\n          identityTipEl.innerHTML = `你当前未登录，<a href=\"/student-login?redirect=${backUrl}\" style=\"color:#E62E1B;font-weight:600;text-decoration:underline;\">立即登录</a> 后即可参与互动`;\n        }\n      }\n\n      renderReplyingBanner(commentInput);\n\n      if (commentInput) {\n        if (!user) {\n          commentInput.placeholder = \"请先登录后再发表评论...\";\n        } else if (activeReplyTarget) {\n          commentInput.placeholder = `回复 @${activeReplyTarget.authorName}...`;\n        } else {\n          commentInput.placeholder = isAdmin\n            ? \"以讲师管理员身份发表点评或回复...\"\n            : \"写下你的学习心得、技术提问或交流看法...\";\n        }\n      }\n\n      if (submitBtn) {\n        submitBtn.textContent = user ? (activeReplyTarget ? \"发送回复\" : \"发表评论\") : \"去登录并评论\";\n      }\n\n      if (commentListEl) {\n        if (commentList.length === 0) {\n          commentListEl.innerHTML = `<div class=\"pd-empty-comments\">暂无评论，来发表第一条交流或点评吧！</div>`;\n        } else {\n          commentListEl.innerHTML = commentList\n            .map((c) => {\n              const isCommentByAdmin = c.role === \"admin\";\n              const isOwner = Boolean(\n                user &&\n                  c.authorEmail &&\n                  user.email &&\n                  c.authorEmail.toLowerCase() === user.email.toLowerCase()\n              );\n              const canDelete = isAdmin || isOwner;\n\n              const likedByArr = Array.isArray(c.likedBy) ? c.likedBy : [];\n              const isCmtLiked = likedByArr.includes(currentUserKey);\n              const cmtLikes = typeof c.likes === \"number\" ? c.likes : 0;\n\n              const mentionHTML = c.replyToName\n                ? `<span class=\"pd-mention-tag\">@${escapeHTML(c.replyToName)}</span>`\n                : \"\";\n\n              return `\n                <div class=\"pd-comment-item ${isCommentByAdmin ? \"is-admin-comment\" : \"\"}\">\n                  <div class=\"pd-comment-top\">\n                    <div class=\"pd-comment-user\">\n                      <span>${escapeHTML(c.authorName)}</span>\n                      <span class=\"${isCommentByAdmin ? \"pd-admin-tag\" : \"pd-student-tag\"}\">\n                        ${isCommentByAdmin ? \"★ 讲师管理员\" : \"学员\"}\n                      </span>\n                    </div>\n                    <div class=\"pd-comment-actions\">\n                      <span>${escapeHTML(c.createdAt)}</span>\n                      <button type=\"button\" class=\"pd-cmt-action-btn ${isCmtLiked ? \"is-liked\" : \"\"}\" data-like-cid=\"${c.id}\">\n                        ${isCmtLiked ? \"♥\" : \"♡\"} ${cmtLikes}\n                      </button>\n                      <button type=\"button\" class=\"pd-cmt-action-btn\" data-reply-cid=\"${c.id}\" data-reply-author=\"${escapeHTML(c.authorName)}\">\n                        回复\n                      </button>\n                      ${\n                        canDelete\n                          ? `<button type=\"button\" class=\"pd-del-comment-btn\" data-del-cid=\"${c.id}\">删除</button>`\n                          : \"\"\n                      }\n                    </div>\n                  </div>\n                  <p class=\"pd-comment-text\">${mentionHTML}${escapeHTML(c.content)}</p>\n                </div>\n              `;\n            })\n            .join(\"\");\n        }\n      }\n    }\n\n    if (!window.__MANUAL_POST_DETAIL_BOUND__) {\n      window.__MANUAL_POST_DETAIL_BOUND__ = true;\n\n      document.addEventListener(\"click\", function (e) {\n        if (!isCurrentPostPage()) return;\n        const postId = resolveCurrentPostId();\n\n        // 0. 收藏按钮切换\n        if (e.target.closest(\".pd-bookmark-btn\")) {\n          e.preventDefault();\n          const u = getAuthUser();\n          if (!u) {\n            const backUrl = encodeURIComponent(window.location.pathname + window.location.search);\n            const link = document.createElement(\"a\");\n            link.href = `/student-login?redirect=${backUrl}`;\n            document.body.appendChild(link);\n            link.click();\n            link.remove();\n            return;\n          }\n          const uKey = (u.email || u.name).toLowerCase();\n          const bmDB = getBookmarksDB();\n          if (!Array.isArray(bmDB[uKey])) bmDB[uKey] = [];\n          const idx = bmDB[uKey].indexOf(postId);\n          if (idx === -1) bmDB[uKey].push(postId);\n          else bmDB[uKey].splice(idx, 1);\n          saveBookmarksDB(bmDB);\n          syncManualLayoutData();\n          return;\n        }\n\n        // 1. 主帖点赞切换\n        if (e.target.closest(\".pd-like-btn\") && !e.target.closest(\".pd-bookmark-btn\")) {\n          e.preventDefault();\n          const db = getPostsDB();\n          if (!db[postId]) return;\n          db[postId].liked = !db[postId].liked;\n          db[postId].likes = Math.max(0, (db[postId].likes || 0) + (db[postId].liked ? 1 : -1));\n          savePostsDB(db);\n          syncManualLayoutData();\n          return;\n        }\n\n        // 2. 单条评论点赞切换\n        const cmtLikeBtn = e.target.closest(\"[data-like-cid]\");\n        if (cmtLikeBtn) {\n          e.preventDefault();\n          const cid = cmtLikeBtn.getAttribute(\"data-like-cid\");\n          const user = getAuthUser();\n          const userKey = user ? (user.email || user.name).toLowerCase() : \"guest\";\n\n          const cDB = getCommentsDB();\n          const list = cDB[postId] || [];\n          const target = list.find((item) => item.id === cid);\n          if (!target) return;\n\n          if (!Array.isArray(target.likedBy)) target.likedBy = [];\n          const idx = target.likedBy.indexOf(userKey);\n          if (idx === -1) {\n            target.likedBy.push(userKey);\n            target.likes = (target.likes || 0) + 1;\n          } else {\n            target.likedBy.splice(idx, 1);\n            target.likes = Math.max(0, (target.likes || 0) - 1);\n          }\n\n          saveCommentsDB(cDB);\n          syncManualLayoutData();\n          return;\n        }\n\n        // 3. 点击评论右侧“回复”按钮\n        const cmtReplyBtn = e.target.closest(\"[data-reply-cid]\");\n        if (cmtReplyBtn) {\n          e.preventDefault();\n          const currentUser = getAuthUser();\n          if (!currentUser) {\n            const backUrl = encodeURIComponent(window.location.pathname + window.location.search);\n            const link = document.createElement(\"a\");\n            link.href = `/student-login?redirect=${backUrl}`;\n            document.body.appendChild(link);\n            link.click();\n            link.remove();\n            return;\n          }\n\n          activeReplyTarget = {\n            id: cmtReplyBtn.getAttribute(\"data-reply-cid\"),\n            authorName: cmtReplyBtn.getAttribute(\"data-reply-author\") || \"学员\"\n          };\n          syncManualLayoutData();\n\n          const commentInput = document.querySelector(\".pd-comment-input\");\n          if (commentInput) {\n            commentInput.scrollIntoView({ behavior: \"smooth\", block: \"center\" });\n            commentInput.focus();\n          }\n          return;\n        }\n\n        // 4. 取消楼中楼回复\n        if (e.target.closest(\".pd-cancel-reply-btn\")) {\n          e.preventDefault();\n          activeReplyTarget = null;\n          syncManualLayoutData();\n          return;\n        }\n\n        // 5. 发表评论 / 发送楼中楼回复\n        if (e.target.closest(\".pd-submit-btn\")) {\n          e.preventDefault();\n          const currentUser = getAuthUser();\n          if (!currentUser) {\n            const backUrl = encodeURIComponent(window.location.pathname + window.location.search);\n            const link = document.createElement(\"a\");\n            link.href = `/student-login?redirect=${backUrl}`;\n            document.body.appendChild(link);\n            link.click();\n            link.remove();\n            return;\n          }\n\n          const commentInput = document.querySelector(\".pd-comment-input\");\n          const text = commentInput ? commentInput.value.trim() : \"\";\n          if (!text) {\n            alert(\"请输入内容后再提交！\");\n            if (commentInput) commentInput.focus();\n            return;\n          }\n\n          const cDB = getCommentsDB();\n          if (!cDB[postId]) cDB[postId] = [];\n          cDB[postId].push({\n            id: \"cmt_\" + Date.now() + \"_\" + Math.random().toString(36).slice(2, 6),\n            authorName: currentUser.name,\n            authorEmail: currentUser.email,\n            role: currentUser.role || \"student\",\n            replyToName: activeReplyTarget ? activeReplyTarget.authorName : \"\",\n            content: text,\n            createdAt: formatNowTime(),\n            likes: 0,\n            likedBy: []\n          });\n          saveCommentsDB(cDB);\n\n          const pDB = getPostsDB();\n          if (pDB[postId]) {\n            pDB[postId].repliesCount = cDB[postId].length;\n            savePostsDB(pDB);\n          }\n\n          activeReplyTarget = null;\n          if (commentInput) commentInput.value = \"\";\n          syncManualLayoutData();\n          return;\n        }\n\n        // 6. 删除评论\n        const delBtn = e.target.closest(\"[data-del-cid]\");\n        if (delBtn) {\n          e.preventDefault();\n          const cid = delBtn.getAttribute(\"data-del-cid\");\n          const currentUser = getAuthUser();\n          if (!currentUser) return;\n\n          const cDB = getCommentsDB();\n          const list = cDB[postId] || [];\n          const target = list.find((item) => item.id === cid);\n          if (!target) return;\n\n          const allowAdmin = currentUser.role === \"admin\";\n          const allowOwner =\n            target.authorEmail &&\n            currentUser.email &&\n            target.authorEmail.toLowerCase() === currentUser.email.toLowerCase();\n\n          if (!allowAdmin && !allowOwner) {\n            alert(\"权限不足：普通用户只能删除自己发表的评论！\");\n            return;\n          }\n\n          if (!confirm(allowAdmin && !allowOwner ? \"【管理员操作】确定删除该用户的评论吗？\" : \"确定删除这条评论吗？\")) {\n            return;\n          }\n\n          cDB[postId] = list.filter((item) => item.id !== cid);\n          saveCommentsDB(cDB);\n\n          const pDB = getPostsDB();\n          if (pDB[postId]) {\n            pDB[postId].repliesCount = cDB[postId].length;\n            savePostsDB(pDB);\n          }\n\n          syncManualLayoutData();\n        }\n      });\n\n      window.addEventListener(\"deeamo:auth-changed\", syncManualLayoutData);\n      window.addEventListener(\"storage\", function (e) {\n        if (\n          e.key === \"DEEAMO_GLOBAL_USER\" ||\n          e.key === \"dojo_logged_in\" ||\n          e.key === COMMENTS_STORE_KEY ||\n          e.key === BOOKMARKS_STORE_KEY\n        ) {\n          syncManualLayoutData();\n        }\n      });\n      window.addEventListener(\"popstate\", () => setTimeout(syncManualLayoutData, 100));\n    }\n\n    syncManualLayoutData();\n    setTimeout(syncManualLayoutData, 250);\n  })();\n</script>\n\n\n\n\n"}
clientOnly={true}
executeScriptOnCanvas={true}
className={`w-html-embed`} />
</Body>
}


      export { Page }
    