/* GENERATED FILE: edit src/assistant-widget.js and rebuild with npm run build:assistant-widget */
(() => {
  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // node_modules/marked/lib/marked.esm.js
  function M() {
    return { async: false, breaks: false, extensions: null, gfm: true, hooks: null, pedantic: false, renderer: null, silent: false, tokenizer: null, walkTokens: null };
  }
  var T = M();
  function G(u3) {
    T = u3;
  }
  var _ = { exec: () => null };
  function k(u3, e = "") {
    let t = typeof u3 == "string" ? u3 : u3.source, n = { replace: (r, i) => {
      let s = typeof i == "string" ? i : i.source;
      return s = s.replace(m.caret, "$1"), t = t.replace(r, s), n;
    }, getRegex: () => new RegExp(t, e) };
    return n;
  }
  var Re = (() => {
    try {
      return !!new RegExp("(?<=1)(?<!1)");
    } catch {
      return false;
    }
  })();
  var m = { codeRemoveIndent: /^(?: {1,4}| {0,3}\t)/gm, outputLinkReplace: /\\([\[\]])/g, indentCodeCompensation: /^(\s+)(?:```)/, beginningSpace: /^\s+/, endingHash: /#$/, startingSpaceChar: /^ /, endingSpaceChar: / $/, nonSpaceChar: /[^ ]/, newLineCharGlobal: /\n/g, tabCharGlobal: /\t/g, multipleSpaceGlobal: /\s+/g, blankLine: /^[ \t]*$/, doubleBlankLine: /\n[ \t]*\n[ \t]*$/, blockquoteStart: /^ {0,3}>/, blockquoteSetextReplace: /\n {0,3}((?:=+|-+) *)(?=\n|$)/g, blockquoteSetextReplace2: /^ {0,3}>[ \t]?/gm, listReplaceNesting: /^ {1,4}(?=( {4})*[^ ])/g, listIsTask: /^\[[ xX]\] +\S/, listReplaceTask: /^\[[ xX]\] +/, listTaskCheckbox: /\[[ xX]\]/, anyLine: /\n.*\n/, hrefBrackets: /^<(.*)>$/, tableDelimiter: /[:|]/, tableAlignChars: /^\||\| *$/g, tableRowBlankLine: /\n[ \t]*$/, tableAlignRight: /^ *-+: *$/, tableAlignCenter: /^ *:-+: *$/, tableAlignLeft: /^ *:-+ *$/, startATag: /^<a /i, endATag: /^<\/a>/i, startPreScriptTag: /^<(pre|code|kbd|script)(\s|>)/i, endPreScriptTag: /^<\/(pre|code|kbd|script)(\s|>)/i, startAngleBracket: /^</, endAngleBracket: />$/, pedanticHrefTitle: /^([^'"]*[^\s])\s+(['"])(.*)\2/, unicodeAlphaNumeric: /[\p{L}\p{N}]/u, escapeTest: /[&<>"']/, escapeReplace: /[&<>"']/g, escapeTestNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/, escapeReplaceNoEncode: /[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g, caret: /(^|[^\[])\^/g, percentDecode: /%25/g, findPipe: /\|/g, splitPipe: / \|/, slashPipe: /\\\|/g, carriageReturn: /\r\n|\r/g, spaceLine: /^ +$/gm, notSpaceStart: /^\S*/, endingNewline: /\n$/, listItemRegex: (u3) => new RegExp(`^( {0,3}${u3})((?:[	 ][^\\n]*)?(?:\\n|$))`), nextBulletRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`), hrRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`), fencesBeginRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}(?:\`\`\`|~~~)`), headingBeginRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}#`), htmlBeginRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}<(?:[a-z].*>|!--)`, "i"), blockquoteBeginRegex: (u3) => new RegExp(`^ {0,${Math.min(3, u3 - 1)}}>`) };
  var Te = /^(?:[ \t]*(?:\n|$))+/;
  var Oe = /^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/;
  var we = /^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/;
  var A = /^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/;
  var ye = /^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/;
  var N = / {0,3}(?:[*+-]|\d{1,9}[.)])/;
  var re = /^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/;
  var se = k(re).replace(/bull/g, N).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/\|table/g, "").getRegex();
  var Pe = k(re).replace(/bull/g, N).replace(/blockCode/g, /(?: {4}| {0,3}\t)/).replace(/fences/g, / {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g, / {0,3}>/).replace(/heading/g, / {0,3}#{1,6}/).replace(/html/g, / {0,3}<[^\n>]+>\n/).replace(/table/g, / {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex();
  var Q = /^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/;
  var Se = /^[^\n]+/;
  var j = /(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/;
  var $e = k(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label", j).replace("title", /(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex();
  var _e = k(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g, N).getRegex();
  var q = "address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul";
  var F = /<!--(?:-?>|[\s\S]*?(?:-->|$))/;
  var Le = k("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))", "i").replace("comment", F).replace("tag", q).replace("attribute", / +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex();
  var ie = k(Q).replace("hr", A).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("|table", "").replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", q).getRegex();
  var Me = k(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph", ie).getRegex();
  var U = { blockquote: Me, code: Oe, def: $e, fences: we, heading: ye, hr: A, html: Le, lheading: se, list: _e, newline: Te, paragraph: ie, table: _, text: Se };
  var te = k("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr", A).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("blockquote", " {0,3}>").replace("code", "(?: {4}| {0,3}	)[^\\n]").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", q).getRegex();
  var ze = { ...U, lheading: Pe, table: te, paragraph: k(Q).replace("hr", A).replace("heading", " {0,3}#{1,6}(?:\\s|$)").replace("|lheading", "").replace("table", te).replace("blockquote", " {0,3}>").replace("fences", " {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list", " {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html", "</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag", q).getRegex() };
  var Ee = { ...U, html: k(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment", F).replace(/tag/g, "(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(), def: /^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/, heading: /^(#{1,6})(.*)(?:\n+|$)/, fences: _, lheading: /^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/, paragraph: k(Q).replace("hr", A).replace("heading", ` *#{1,6} *[^
]`).replace("lheading", se).replace("|table", "").replace("blockquote", " {0,3}>").replace("|fences", "").replace("|list", "").replace("|html", "").replace("|tag", "").getRegex() };
  var Ie = /^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/;
  var Ae = /^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/;
  var oe = /^( {2,}|\\)\n(?!\s*$)/;
  var Ce = /^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/;
  var v = /[\p{P}\p{S}]/u;
  var K = /[\s\p{P}\p{S}]/u;
  var ae = /[^\s\p{P}\p{S}]/u;
  var Be = k(/^((?![*_])punctSpace)/, "u").replace(/punctSpace/g, K).getRegex();
  var le = /(?!~)[\p{P}\p{S}]/u;
  var De = /(?!~)[\s\p{P}\p{S}]/u;
  var qe = /(?:[^\s\p{P}\p{S}]|~)/u;
  var ue = /(?![*_])[\p{P}\p{S}]/u;
  var ve = /(?![*_])[\s\p{P}\p{S}]/u;
  var He = /(?:[^\s\p{P}\p{S}]|[*_])/u;
  var Ge = k(/link|precode-code|html/, "g").replace("link", /\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-", Re ? "(?<!`)()" : "(^^|[^`])").replace("code", /(?<b>`+)[^`]+\k<b>(?!`)/).replace("html", /<(?! )[^<>]*?>/).getRegex();
  var pe = /^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/;
  var Ze = k(pe, "u").replace(/punct/g, v).getRegex();
  var Ne = k(pe, "u").replace(/punct/g, le).getRegex();
  var ce = "^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)";
  var Qe = k(ce, "gu").replace(/notPunctSpace/g, ae).replace(/punctSpace/g, K).replace(/punct/g, v).getRegex();
  var je = k(ce, "gu").replace(/notPunctSpace/g, qe).replace(/punctSpace/g, De).replace(/punct/g, le).getRegex();
  var Fe = k("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)", "gu").replace(/notPunctSpace/g, ae).replace(/punctSpace/g, K).replace(/punct/g, v).getRegex();
  var Ue = k(/^~~?(?:((?!~)punct)|[^\s~])/, "u").replace(/punct/g, ue).getRegex();
  var Ke = "^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)";
  var We = k(Ke, "gu").replace(/notPunctSpace/g, He).replace(/punctSpace/g, ve).replace(/punct/g, ue).getRegex();
  var Xe = k(/\\(punct)/, "gu").replace(/punct/g, v).getRegex();
  var Je = k(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme", /[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email", /[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex();
  var Ve = k(F).replace("(?:-->|$)", "-->").getRegex();
  var Ye = k("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment", Ve).replace("attribute", /\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex();
  var D = /(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+[^`]*?`+(?!`)|[^\[\]\\`])*?/;
  var et = k(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace("label", D).replace("href", /<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title", /"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex();
  var he = k(/^!?\[(label)\]\[(ref)\]/).replace("label", D).replace("ref", j).getRegex();
  var ke = k(/^!?\[(ref)\](?:\[\])?/).replace("ref", j).getRegex();
  var tt = k("reflink|nolink(?!\\()", "g").replace("reflink", he).replace("nolink", ke).getRegex();
  var ne = /[hH][tT][tT][pP][sS]?|[fF][tT][pP]/;
  var W = { _backpedal: _, anyPunctuation: Xe, autolink: Je, blockSkip: Ge, br: oe, code: Ae, del: _, delLDelim: _, delRDelim: _, emStrongLDelim: Ze, emStrongRDelimAst: Qe, emStrongRDelimUnd: Fe, escape: Ie, link: et, nolink: ke, punctuation: Be, reflink: he, reflinkSearch: tt, tag: Ye, text: Ce, url: _ };
  var nt = { ...W, link: k(/^!?\[(label)\]\((.*?)\)/).replace("label", D).getRegex(), reflink: k(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label", D).getRegex() };
  var Z = { ...W, emStrongRDelimAst: je, emStrongLDelim: Ne, delLDelim: Ue, delRDelim: We, url: k(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol", ne).replace("email", /[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(), _backpedal: /(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/, del: /^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/, text: k(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol", ne).getRegex() };
  var rt = { ...Z, br: k(oe).replace("{2,}", "*").getRegex(), text: k(Z.text).replace("\\b_", "\\b_| {2,}\\n").replace(/\{2,\}/g, "*").getRegex() };
  var C = { normal: U, gfm: ze, pedantic: Ee };
  var z = { normal: W, gfm: Z, breaks: rt, pedantic: nt };
  var st = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var de = (u3) => st[u3];
  function O(u3, e) {
    if (e) {
      if (m.escapeTest.test(u3)) return u3.replace(m.escapeReplace, de);
    } else if (m.escapeTestNoEncode.test(u3)) return u3.replace(m.escapeReplaceNoEncode, de);
    return u3;
  }
  function X(u3) {
    try {
      u3 = encodeURI(u3).replace(m.percentDecode, "%");
    } catch {
      return null;
    }
    return u3;
  }
  function J(u3, e) {
    let t = u3.replace(m.findPipe, (i, s, a) => {
      let o = false, l = s;
      for (; --l >= 0 && a[l] === "\\"; ) o = !o;
      return o ? "|" : " |";
    }), n = t.split(m.splitPipe), r = 0;
    if (n[0].trim() || n.shift(), n.length > 0 && !n.at(-1)?.trim() && n.pop(), e) if (n.length > e) n.splice(e);
    else for (; n.length < e; ) n.push("");
    for (; r < n.length; r++) n[r] = n[r].trim().replace(m.slashPipe, "|");
    return n;
  }
  function E(u3, e, t) {
    let n = u3.length;
    if (n === 0) return "";
    let r = 0;
    for (; r < n; ) {
      let i = u3.charAt(n - r - 1);
      if (i === e && !t) r++;
      else if (i !== e && t) r++;
      else break;
    }
    return u3.slice(0, n - r);
  }
  function ge(u3, e) {
    if (u3.indexOf(e[1]) === -1) return -1;
    let t = 0;
    for (let n = 0; n < u3.length; n++) if (u3[n] === "\\") n++;
    else if (u3[n] === e[0]) t++;
    else if (u3[n] === e[1] && (t--, t < 0)) return n;
    return t > 0 ? -2 : -1;
  }
  function fe(u3, e = 0) {
    let t = e, n = "";
    for (let r of u3) if (r === "	") {
      let i = 4 - t % 4;
      n += " ".repeat(i), t += i;
    } else n += r, t++;
    return n;
  }
  function me(u3, e, t, n, r) {
    let i = e.href, s = e.title || null, a = u3[1].replace(r.other.outputLinkReplace, "$1");
    n.state.inLink = true;
    let o = { type: u3[0].charAt(0) === "!" ? "image" : "link", raw: t, href: i, title: s, text: a, tokens: n.inlineTokens(a) };
    return n.state.inLink = false, o;
  }
  function it(u3, e, t) {
    let n = u3.match(t.other.indentCodeCompensation);
    if (n === null) return e;
    let r = n[1];
    return e.split(`
`).map((i) => {
      let s = i.match(t.other.beginningSpace);
      if (s === null) return i;
      let [a] = s;
      return a.length >= r.length ? i.slice(r.length) : i;
    }).join(`
`);
  }
  var w = class {
    constructor(e) {
      __publicField(this, "options");
      __publicField(this, "rules");
      __publicField(this, "lexer");
      this.options = e || T;
    }
    space(e) {
      let t = this.rules.block.newline.exec(e);
      if (t && t[0].length > 0) return { type: "space", raw: t[0] };
    }
    code(e) {
      let t = this.rules.block.code.exec(e);
      if (t) {
        let n = t[0].replace(this.rules.other.codeRemoveIndent, "");
        return { type: "code", raw: t[0], codeBlockStyle: "indented", text: this.options.pedantic ? n : E(n, `
`) };
      }
    }
    fences(e) {
      let t = this.rules.block.fences.exec(e);
      if (t) {
        let n = t[0], r = it(n, t[3] || "", this.rules);
        return { type: "code", raw: n, lang: t[2] ? t[2].trim().replace(this.rules.inline.anyPunctuation, "$1") : t[2], text: r };
      }
    }
    heading(e) {
      let t = this.rules.block.heading.exec(e);
      if (t) {
        let n = t[2].trim();
        if (this.rules.other.endingHash.test(n)) {
          let r = E(n, "#");
          (this.options.pedantic || !r || this.rules.other.endingSpaceChar.test(r)) && (n = r.trim());
        }
        return { type: "heading", raw: t[0], depth: t[1].length, text: n, tokens: this.lexer.inline(n) };
      }
    }
    hr(e) {
      let t = this.rules.block.hr.exec(e);
      if (t) return { type: "hr", raw: E(t[0], `
`) };
    }
    blockquote(e) {
      let t = this.rules.block.blockquote.exec(e);
      if (t) {
        let n = E(t[0], `
`).split(`
`), r = "", i = "", s = [];
        for (; n.length > 0; ) {
          let a = false, o = [], l;
          for (l = 0; l < n.length; l++) if (this.rules.other.blockquoteStart.test(n[l])) o.push(n[l]), a = true;
          else if (!a) o.push(n[l]);
          else break;
          n = n.slice(l);
          let p = o.join(`
`), c = p.replace(this.rules.other.blockquoteSetextReplace, `
    $1`).replace(this.rules.other.blockquoteSetextReplace2, "");
          r = r ? `${r}
${p}` : p, i = i ? `${i}
${c}` : c;
          let d = this.lexer.state.top;
          if (this.lexer.state.top = true, this.lexer.blockTokens(c, s, true), this.lexer.state.top = d, n.length === 0) break;
          let h = s.at(-1);
          if (h?.type === "code") break;
          if (h?.type === "blockquote") {
            let R = h, f = R.raw + `
` + n.join(`
`), S = this.blockquote(f);
            s[s.length - 1] = S, r = r.substring(0, r.length - R.raw.length) + S.raw, i = i.substring(0, i.length - R.text.length) + S.text;
            break;
          } else if (h?.type === "list") {
            let R = h, f = R.raw + `
` + n.join(`
`), S = this.list(f);
            s[s.length - 1] = S, r = r.substring(0, r.length - h.raw.length) + S.raw, i = i.substring(0, i.length - R.raw.length) + S.raw, n = f.substring(s.at(-1).raw.length).split(`
`);
            continue;
          }
        }
        return { type: "blockquote", raw: r, tokens: s, text: i };
      }
    }
    list(e) {
      let t = this.rules.block.list.exec(e);
      if (t) {
        let n = t[1].trim(), r = n.length > 1, i = { type: "list", raw: "", ordered: r, start: r ? +n.slice(0, -1) : "", loose: false, items: [] };
        n = r ? `\\d{1,9}\\${n.slice(-1)}` : `\\${n}`, this.options.pedantic && (n = r ? n : "[*+-]");
        let s = this.rules.other.listItemRegex(n), a = false;
        for (; e; ) {
          let l = false, p = "", c = "";
          if (!(t = s.exec(e)) || this.rules.block.hr.test(e)) break;
          p = t[0], e = e.substring(p.length);
          let d = fe(t[2].split(`
`, 1)[0], t[1].length), h = e.split(`
`, 1)[0], R = !d.trim(), f = 0;
          if (this.options.pedantic ? (f = 2, c = d.trimStart()) : R ? f = t[1].length + 1 : (f = d.search(this.rules.other.nonSpaceChar), f = f > 4 ? 1 : f, c = d.slice(f), f += t[1].length), R && this.rules.other.blankLine.test(h) && (p += h + `
`, e = e.substring(h.length + 1), l = true), !l) {
            let S = this.rules.other.nextBulletRegex(f), V = this.rules.other.hrRegex(f), Y = this.rules.other.fencesBeginRegex(f), ee = this.rules.other.headingBeginRegex(f), xe = this.rules.other.htmlBeginRegex(f), be = this.rules.other.blockquoteBeginRegex(f);
            for (; e; ) {
              let H = e.split(`
`, 1)[0], I;
              if (h = H, this.options.pedantic ? (h = h.replace(this.rules.other.listReplaceNesting, "  "), I = h) : I = h.replace(this.rules.other.tabCharGlobal, "    "), Y.test(h) || ee.test(h) || xe.test(h) || be.test(h) || S.test(h) || V.test(h)) break;
              if (I.search(this.rules.other.nonSpaceChar) >= f || !h.trim()) c += `
` + I.slice(f);
              else {
                if (R || d.replace(this.rules.other.tabCharGlobal, "    ").search(this.rules.other.nonSpaceChar) >= 4 || Y.test(d) || ee.test(d) || V.test(d)) break;
                c += `
` + h;
              }
              R = !h.trim(), p += H + `
`, e = e.substring(H.length + 1), d = I.slice(f);
            }
          }
          i.loose || (a ? i.loose = true : this.rules.other.doubleBlankLine.test(p) && (a = true)), i.items.push({ type: "list_item", raw: p, task: !!this.options.gfm && this.rules.other.listIsTask.test(c), loose: false, text: c, tokens: [] }), i.raw += p;
        }
        let o = i.items.at(-1);
        if (o) o.raw = o.raw.trimEnd(), o.text = o.text.trimEnd();
        else return;
        i.raw = i.raw.trimEnd();
        for (let l of i.items) {
          if (this.lexer.state.top = false, l.tokens = this.lexer.blockTokens(l.text, []), l.task) {
            if (l.text = l.text.replace(this.rules.other.listReplaceTask, ""), l.tokens[0]?.type === "text" || l.tokens[0]?.type === "paragraph") {
              l.tokens[0].raw = l.tokens[0].raw.replace(this.rules.other.listReplaceTask, ""), l.tokens[0].text = l.tokens[0].text.replace(this.rules.other.listReplaceTask, "");
              for (let c = this.lexer.inlineQueue.length - 1; c >= 0; c--) if (this.rules.other.listIsTask.test(this.lexer.inlineQueue[c].src)) {
                this.lexer.inlineQueue[c].src = this.lexer.inlineQueue[c].src.replace(this.rules.other.listReplaceTask, "");
                break;
              }
            }
            let p = this.rules.other.listTaskCheckbox.exec(l.raw);
            if (p) {
              let c = { type: "checkbox", raw: p[0] + " ", checked: p[0] !== "[ ]" };
              l.checked = c.checked, i.loose ? l.tokens[0] && ["paragraph", "text"].includes(l.tokens[0].type) && "tokens" in l.tokens[0] && l.tokens[0].tokens ? (l.tokens[0].raw = c.raw + l.tokens[0].raw, l.tokens[0].text = c.raw + l.tokens[0].text, l.tokens[0].tokens.unshift(c)) : l.tokens.unshift({ type: "paragraph", raw: c.raw, text: c.raw, tokens: [c] }) : l.tokens.unshift(c);
            }
          }
          if (!i.loose) {
            let p = l.tokens.filter((d) => d.type === "space"), c = p.length > 0 && p.some((d) => this.rules.other.anyLine.test(d.raw));
            i.loose = c;
          }
        }
        if (i.loose) for (let l of i.items) {
          l.loose = true;
          for (let p of l.tokens) p.type === "text" && (p.type = "paragraph");
        }
        return i;
      }
    }
    html(e) {
      let t = this.rules.block.html.exec(e);
      if (t) return { type: "html", block: true, raw: t[0], pre: t[1] === "pre" || t[1] === "script" || t[1] === "style", text: t[0] };
    }
    def(e) {
      let t = this.rules.block.def.exec(e);
      if (t) {
        let n = t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal, " "), r = t[2] ? t[2].replace(this.rules.other.hrefBrackets, "$1").replace(this.rules.inline.anyPunctuation, "$1") : "", i = t[3] ? t[3].substring(1, t[3].length - 1).replace(this.rules.inline.anyPunctuation, "$1") : t[3];
        return { type: "def", tag: n, raw: t[0], href: r, title: i };
      }
    }
    table(e) {
      let t = this.rules.block.table.exec(e);
      if (!t || !this.rules.other.tableDelimiter.test(t[2])) return;
      let n = J(t[1]), r = t[2].replace(this.rules.other.tableAlignChars, "").split("|"), i = t[3]?.trim() ? t[3].replace(this.rules.other.tableRowBlankLine, "").split(`
`) : [], s = { type: "table", raw: t[0], header: [], align: [], rows: [] };
      if (n.length === r.length) {
        for (let a of r) this.rules.other.tableAlignRight.test(a) ? s.align.push("right") : this.rules.other.tableAlignCenter.test(a) ? s.align.push("center") : this.rules.other.tableAlignLeft.test(a) ? s.align.push("left") : s.align.push(null);
        for (let a = 0; a < n.length; a++) s.header.push({ text: n[a], tokens: this.lexer.inline(n[a]), header: true, align: s.align[a] });
        for (let a of i) s.rows.push(J(a, s.header.length).map((o, l) => ({ text: o, tokens: this.lexer.inline(o), header: false, align: s.align[l] })));
        return s;
      }
    }
    lheading(e) {
      let t = this.rules.block.lheading.exec(e);
      if (t) return { type: "heading", raw: t[0], depth: t[2].charAt(0) === "=" ? 1 : 2, text: t[1], tokens: this.lexer.inline(t[1]) };
    }
    paragraph(e) {
      let t = this.rules.block.paragraph.exec(e);
      if (t) {
        let n = t[1].charAt(t[1].length - 1) === `
` ? t[1].slice(0, -1) : t[1];
        return { type: "paragraph", raw: t[0], text: n, tokens: this.lexer.inline(n) };
      }
    }
    text(e) {
      let t = this.rules.block.text.exec(e);
      if (t) return { type: "text", raw: t[0], text: t[0], tokens: this.lexer.inline(t[0]) };
    }
    escape(e) {
      let t = this.rules.inline.escape.exec(e);
      if (t) return { type: "escape", raw: t[0], text: t[1] };
    }
    tag(e) {
      let t = this.rules.inline.tag.exec(e);
      if (t) return !this.lexer.state.inLink && this.rules.other.startATag.test(t[0]) ? this.lexer.state.inLink = true : this.lexer.state.inLink && this.rules.other.endATag.test(t[0]) && (this.lexer.state.inLink = false), !this.lexer.state.inRawBlock && this.rules.other.startPreScriptTag.test(t[0]) ? this.lexer.state.inRawBlock = true : this.lexer.state.inRawBlock && this.rules.other.endPreScriptTag.test(t[0]) && (this.lexer.state.inRawBlock = false), { type: "html", raw: t[0], inLink: this.lexer.state.inLink, inRawBlock: this.lexer.state.inRawBlock, block: false, text: t[0] };
    }
    link(e) {
      let t = this.rules.inline.link.exec(e);
      if (t) {
        let n = t[2].trim();
        if (!this.options.pedantic && this.rules.other.startAngleBracket.test(n)) {
          if (!this.rules.other.endAngleBracket.test(n)) return;
          let s = E(n.slice(0, -1), "\\");
          if ((n.length - s.length) % 2 === 0) return;
        } else {
          let s = ge(t[2], "()");
          if (s === -2) return;
          if (s > -1) {
            let o = (t[0].indexOf("!") === 0 ? 5 : 4) + t[1].length + s;
            t[2] = t[2].substring(0, s), t[0] = t[0].substring(0, o).trim(), t[3] = "";
          }
        }
        let r = t[2], i = "";
        if (this.options.pedantic) {
          let s = this.rules.other.pedanticHrefTitle.exec(r);
          s && (r = s[1], i = s[3]);
        } else i = t[3] ? t[3].slice(1, -1) : "";
        return r = r.trim(), this.rules.other.startAngleBracket.test(r) && (this.options.pedantic && !this.rules.other.endAngleBracket.test(n) ? r = r.slice(1) : r = r.slice(1, -1)), me(t, { href: r && r.replace(this.rules.inline.anyPunctuation, "$1"), title: i && i.replace(this.rules.inline.anyPunctuation, "$1") }, t[0], this.lexer, this.rules);
      }
    }
    reflink(e, t) {
      let n;
      if ((n = this.rules.inline.reflink.exec(e)) || (n = this.rules.inline.nolink.exec(e))) {
        let r = (n[2] || n[1]).replace(this.rules.other.multipleSpaceGlobal, " "), i = t[r.toLowerCase()];
        if (!i) {
          let s = n[0].charAt(0);
          return { type: "text", raw: s, text: s };
        }
        return me(n, i, n[0], this.lexer, this.rules);
      }
    }
    emStrong(e, t, n = "") {
      let r = this.rules.inline.emStrongLDelim.exec(e);
      if (!r || r[3] && n.match(this.rules.other.unicodeAlphaNumeric)) return;
      if (!(r[1] || r[2] || "") || !n || this.rules.inline.punctuation.exec(n)) {
        let s = [...r[0]].length - 1, a, o, l = s, p = 0, c = r[0][0] === "*" ? this.rules.inline.emStrongRDelimAst : this.rules.inline.emStrongRDelimUnd;
        for (c.lastIndex = 0, t = t.slice(-1 * e.length + s); (r = c.exec(t)) != null; ) {
          if (a = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !a) continue;
          if (o = [...a].length, r[3] || r[4]) {
            l += o;
            continue;
          } else if ((r[5] || r[6]) && s % 3 && !((s + o) % 3)) {
            p += o;
            continue;
          }
          if (l -= o, l > 0) continue;
          o = Math.min(o, o + l + p);
          let d = [...r[0]][0].length, h = e.slice(0, s + r.index + d + o);
          if (Math.min(s, o) % 2) {
            let f = h.slice(1, -1);
            return { type: "em", raw: h, text: f, tokens: this.lexer.inlineTokens(f) };
          }
          let R = h.slice(2, -2);
          return { type: "strong", raw: h, text: R, tokens: this.lexer.inlineTokens(R) };
        }
      }
    }
    codespan(e) {
      let t = this.rules.inline.code.exec(e);
      if (t) {
        let n = t[2].replace(this.rules.other.newLineCharGlobal, " "), r = this.rules.other.nonSpaceChar.test(n), i = this.rules.other.startingSpaceChar.test(n) && this.rules.other.endingSpaceChar.test(n);
        return r && i && (n = n.substring(1, n.length - 1)), { type: "codespan", raw: t[0], text: n };
      }
    }
    br(e) {
      let t = this.rules.inline.br.exec(e);
      if (t) return { type: "br", raw: t[0] };
    }
    del(e, t, n = "") {
      let r = this.rules.inline.delLDelim.exec(e);
      if (!r) return;
      if (!(r[1] || "") || !n || this.rules.inline.punctuation.exec(n)) {
        let s = [...r[0]].length - 1, a, o, l = s, p = this.rules.inline.delRDelim;
        for (p.lastIndex = 0, t = t.slice(-1 * e.length + s); (r = p.exec(t)) != null; ) {
          if (a = r[1] || r[2] || r[3] || r[4] || r[5] || r[6], !a || (o = [...a].length, o !== s)) continue;
          if (r[3] || r[4]) {
            l += o;
            continue;
          }
          if (l -= o, l > 0) continue;
          o = Math.min(o, o + l);
          let c = [...r[0]][0].length, d = e.slice(0, s + r.index + c + o), h = d.slice(s, -s);
          return { type: "del", raw: d, text: h, tokens: this.lexer.inlineTokens(h) };
        }
      }
    }
    autolink(e) {
      let t = this.rules.inline.autolink.exec(e);
      if (t) {
        let n, r;
        return t[2] === "@" ? (n = t[1], r = "mailto:" + n) : (n = t[1], r = n), { type: "link", raw: t[0], text: n, href: r, tokens: [{ type: "text", raw: n, text: n }] };
      }
    }
    url(e) {
      let t;
      if (t = this.rules.inline.url.exec(e)) {
        let n, r;
        if (t[2] === "@") n = t[0], r = "mailto:" + n;
        else {
          let i;
          do
            i = t[0], t[0] = this.rules.inline._backpedal.exec(t[0])?.[0] ?? "";
          while (i !== t[0]);
          n = t[0], t[1] === "www." ? r = "http://" + t[0] : r = t[0];
        }
        return { type: "link", raw: t[0], text: n, href: r, tokens: [{ type: "text", raw: n, text: n }] };
      }
    }
    inlineText(e) {
      let t = this.rules.inline.text.exec(e);
      if (t) {
        let n = this.lexer.state.inRawBlock;
        return { type: "text", raw: t[0], text: t[0], escaped: n };
      }
    }
  };
  var x = class u {
    constructor(e) {
      __publicField(this, "tokens");
      __publicField(this, "options");
      __publicField(this, "state");
      __publicField(this, "inlineQueue");
      __publicField(this, "tokenizer");
      this.tokens = [], this.tokens.links = /* @__PURE__ */ Object.create(null), this.options = e || T, this.options.tokenizer = this.options.tokenizer || new w(), this.tokenizer = this.options.tokenizer, this.tokenizer.options = this.options, this.tokenizer.lexer = this, this.inlineQueue = [], this.state = { inLink: false, inRawBlock: false, top: true };
      let t = { other: m, block: C.normal, inline: z.normal };
      this.options.pedantic ? (t.block = C.pedantic, t.inline = z.pedantic) : this.options.gfm && (t.block = C.gfm, this.options.breaks ? t.inline = z.breaks : t.inline = z.gfm), this.tokenizer.rules = t;
    }
    static get rules() {
      return { block: C, inline: z };
    }
    static lex(e, t) {
      return new u(t).lex(e);
    }
    static lexInline(e, t) {
      return new u(t).inlineTokens(e);
    }
    lex(e) {
      e = e.replace(m.carriageReturn, `
`), this.blockTokens(e, this.tokens);
      for (let t = 0; t < this.inlineQueue.length; t++) {
        let n = this.inlineQueue[t];
        this.inlineTokens(n.src, n.tokens);
      }
      return this.inlineQueue = [], this.tokens;
    }
    blockTokens(e, t = [], n = false) {
      for (this.options.pedantic && (e = e.replace(m.tabCharGlobal, "    ").replace(m.spaceLine, "")); e; ) {
        let r;
        if (this.options.extensions?.block?.some((s) => (r = s.call({ lexer: this }, e, t)) ? (e = e.substring(r.raw.length), t.push(r), true) : false)) continue;
        if (r = this.tokenizer.space(e)) {
          e = e.substring(r.raw.length);
          let s = t.at(-1);
          r.raw.length === 1 && s !== void 0 ? s.raw += `
` : t.push(r);
          continue;
        }
        if (r = this.tokenizer.code(e)) {
          e = e.substring(r.raw.length);
          let s = t.at(-1);
          s?.type === "paragraph" || s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.text, this.inlineQueue.at(-1).src = s.text) : t.push(r);
          continue;
        }
        if (r = this.tokenizer.fences(e)) {
          e = e.substring(r.raw.length), t.push(r);
          continue;
        }
        if (r = this.tokenizer.heading(e)) {
          e = e.substring(r.raw.length), t.push(r);
          continue;
        }
        if (r = this.tokenizer.hr(e)) {
          e = e.substring(r.raw.length), t.push(r);
          continue;
        }
        if (r = this.tokenizer.blockquote(e)) {
          e = e.substring(r.raw.length), t.push(r);
          continue;
        }
        if (r = this.tokenizer.list(e)) {
          e = e.substring(r.raw.length), t.push(r);
          continue;
        }
        if (r = this.tokenizer.html(e)) {
          e = e.substring(r.raw.length), t.push(r);
          continue;
        }
        if (r = this.tokenizer.def(e)) {
          e = e.substring(r.raw.length);
          let s = t.at(-1);
          s?.type === "paragraph" || s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.raw, this.inlineQueue.at(-1).src = s.text) : this.tokens.links[r.tag] || (this.tokens.links[r.tag] = { href: r.href, title: r.title }, t.push(r));
          continue;
        }
        if (r = this.tokenizer.table(e)) {
          e = e.substring(r.raw.length), t.push(r);
          continue;
        }
        if (r = this.tokenizer.lheading(e)) {
          e = e.substring(r.raw.length), t.push(r);
          continue;
        }
        let i = e;
        if (this.options.extensions?.startBlock) {
          let s = 1 / 0, a = e.slice(1), o;
          this.options.extensions.startBlock.forEach((l) => {
            o = l.call({ lexer: this }, a), typeof o == "number" && o >= 0 && (s = Math.min(s, o));
          }), s < 1 / 0 && s >= 0 && (i = e.substring(0, s + 1));
        }
        if (this.state.top && (r = this.tokenizer.paragraph(i))) {
          let s = t.at(-1);
          n && s?.type === "paragraph" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = s.text) : t.push(r), n = i.length !== e.length, e = e.substring(r.raw.length);
          continue;
        }
        if (r = this.tokenizer.text(e)) {
          e = e.substring(r.raw.length);
          let s = t.at(-1);
          s?.type === "text" ? (s.raw += (s.raw.endsWith(`
`) ? "" : `
`) + r.raw, s.text += `
` + r.text, this.inlineQueue.pop(), this.inlineQueue.at(-1).src = s.text) : t.push(r);
          continue;
        }
        if (e) {
          let s = "Infinite loop on byte: " + e.charCodeAt(0);
          if (this.options.silent) {
            console.error(s);
            break;
          } else throw new Error(s);
        }
      }
      return this.state.top = true, t;
    }
    inline(e, t = []) {
      return this.inlineQueue.push({ src: e, tokens: t }), t;
    }
    inlineTokens(e, t = []) {
      let n = e, r = null;
      if (this.tokens.links) {
        let o = Object.keys(this.tokens.links);
        if (o.length > 0) for (; (r = this.tokenizer.rules.inline.reflinkSearch.exec(n)) != null; ) o.includes(r[0].slice(r[0].lastIndexOf("[") + 1, -1)) && (n = n.slice(0, r.index) + "[" + "a".repeat(r[0].length - 2) + "]" + n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex));
      }
      for (; (r = this.tokenizer.rules.inline.anyPunctuation.exec(n)) != null; ) n = n.slice(0, r.index) + "++" + n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);
      let i;
      for (; (r = this.tokenizer.rules.inline.blockSkip.exec(n)) != null; ) i = r[2] ? r[2].length : 0, n = n.slice(0, r.index + i) + "[" + "a".repeat(r[0].length - i - 2) + "]" + n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);
      n = this.options.hooks?.emStrongMask?.call({ lexer: this }, n) ?? n;
      let s = false, a = "";
      for (; e; ) {
        s || (a = ""), s = false;
        let o;
        if (this.options.extensions?.inline?.some((p) => (o = p.call({ lexer: this }, e, t)) ? (e = e.substring(o.raw.length), t.push(o), true) : false)) continue;
        if (o = this.tokenizer.escape(e)) {
          e = e.substring(o.raw.length), t.push(o);
          continue;
        }
        if (o = this.tokenizer.tag(e)) {
          e = e.substring(o.raw.length), t.push(o);
          continue;
        }
        if (o = this.tokenizer.link(e)) {
          e = e.substring(o.raw.length), t.push(o);
          continue;
        }
        if (o = this.tokenizer.reflink(e, this.tokens.links)) {
          e = e.substring(o.raw.length);
          let p = t.at(-1);
          o.type === "text" && p?.type === "text" ? (p.raw += o.raw, p.text += o.text) : t.push(o);
          continue;
        }
        if (o = this.tokenizer.emStrong(e, n, a)) {
          e = e.substring(o.raw.length), t.push(o);
          continue;
        }
        if (o = this.tokenizer.codespan(e)) {
          e = e.substring(o.raw.length), t.push(o);
          continue;
        }
        if (o = this.tokenizer.br(e)) {
          e = e.substring(o.raw.length), t.push(o);
          continue;
        }
        if (o = this.tokenizer.del(e, n, a)) {
          e = e.substring(o.raw.length), t.push(o);
          continue;
        }
        if (o = this.tokenizer.autolink(e)) {
          e = e.substring(o.raw.length), t.push(o);
          continue;
        }
        if (!this.state.inLink && (o = this.tokenizer.url(e))) {
          e = e.substring(o.raw.length), t.push(o);
          continue;
        }
        let l = e;
        if (this.options.extensions?.startInline) {
          let p = 1 / 0, c = e.slice(1), d;
          this.options.extensions.startInline.forEach((h) => {
            d = h.call({ lexer: this }, c), typeof d == "number" && d >= 0 && (p = Math.min(p, d));
          }), p < 1 / 0 && p >= 0 && (l = e.substring(0, p + 1));
        }
        if (o = this.tokenizer.inlineText(l)) {
          e = e.substring(o.raw.length), o.raw.slice(-1) !== "_" && (a = o.raw.slice(-1)), s = true;
          let p = t.at(-1);
          p?.type === "text" ? (p.raw += o.raw, p.text += o.text) : t.push(o);
          continue;
        }
        if (e) {
          let p = "Infinite loop on byte: " + e.charCodeAt(0);
          if (this.options.silent) {
            console.error(p);
            break;
          } else throw new Error(p);
        }
      }
      return t;
    }
  };
  var y = class {
    constructor(e) {
      __publicField(this, "options");
      __publicField(this, "parser");
      this.options = e || T;
    }
    space(e) {
      return "";
    }
    code({ text: e, lang: t, escaped: n }) {
      let r = (t || "").match(m.notSpaceStart)?.[0], i = e.replace(m.endingNewline, "") + `
`;
      return r ? '<pre><code class="language-' + O(r) + '">' + (n ? i : O(i, true)) + `</code></pre>
` : "<pre><code>" + (n ? i : O(i, true)) + `</code></pre>
`;
    }
    blockquote({ tokens: e }) {
      return `<blockquote>
${this.parser.parse(e)}</blockquote>
`;
    }
    html({ text: e }) {
      return e;
    }
    def(e) {
      return "";
    }
    heading({ tokens: e, depth: t }) {
      return `<h${t}>${this.parser.parseInline(e)}</h${t}>
`;
    }
    hr(e) {
      return `<hr>
`;
    }
    list(e) {
      let t = e.ordered, n = e.start, r = "";
      for (let a = 0; a < e.items.length; a++) {
        let o = e.items[a];
        r += this.listitem(o);
      }
      let i = t ? "ol" : "ul", s = t && n !== 1 ? ' start="' + n + '"' : "";
      return "<" + i + s + `>
` + r + "</" + i + `>
`;
    }
    listitem(e) {
      return `<li>${this.parser.parse(e.tokens)}</li>
`;
    }
    checkbox({ checked: e }) {
      return "<input " + (e ? 'checked="" ' : "") + 'disabled="" type="checkbox"> ';
    }
    paragraph({ tokens: e }) {
      return `<p>${this.parser.parseInline(e)}</p>
`;
    }
    table(e) {
      let t = "", n = "";
      for (let i = 0; i < e.header.length; i++) n += this.tablecell(e.header[i]);
      t += this.tablerow({ text: n });
      let r = "";
      for (let i = 0; i < e.rows.length; i++) {
        let s = e.rows[i];
        n = "";
        for (let a = 0; a < s.length; a++) n += this.tablecell(s[a]);
        r += this.tablerow({ text: n });
      }
      return r && (r = `<tbody>${r}</tbody>`), `<table>
<thead>
` + t + `</thead>
` + r + `</table>
`;
    }
    tablerow({ text: e }) {
      return `<tr>
${e}</tr>
`;
    }
    tablecell(e) {
      let t = this.parser.parseInline(e.tokens), n = e.header ? "th" : "td";
      return (e.align ? `<${n} align="${e.align}">` : `<${n}>`) + t + `</${n}>
`;
    }
    strong({ tokens: e }) {
      return `<strong>${this.parser.parseInline(e)}</strong>`;
    }
    em({ tokens: e }) {
      return `<em>${this.parser.parseInline(e)}</em>`;
    }
    codespan({ text: e }) {
      return `<code>${O(e, true)}</code>`;
    }
    br(e) {
      return "<br>";
    }
    del({ tokens: e }) {
      return `<del>${this.parser.parseInline(e)}</del>`;
    }
    link({ href: e, title: t, tokens: n }) {
      let r = this.parser.parseInline(n), i = X(e);
      if (i === null) return r;
      e = i;
      let s = '<a href="' + e + '"';
      return t && (s += ' title="' + O(t) + '"'), s += ">" + r + "</a>", s;
    }
    image({ href: e, title: t, text: n, tokens: r }) {
      r && (n = this.parser.parseInline(r, this.parser.textRenderer));
      let i = X(e);
      if (i === null) return O(n);
      e = i;
      let s = `<img src="${e}" alt="${O(n)}"`;
      return t && (s += ` title="${O(t)}"`), s += ">", s;
    }
    text(e) {
      return "tokens" in e && e.tokens ? this.parser.parseInline(e.tokens) : "escaped" in e && e.escaped ? e.text : O(e.text);
    }
  };
  var $ = class {
    strong({ text: e }) {
      return e;
    }
    em({ text: e }) {
      return e;
    }
    codespan({ text: e }) {
      return e;
    }
    del({ text: e }) {
      return e;
    }
    html({ text: e }) {
      return e;
    }
    text({ text: e }) {
      return e;
    }
    link({ text: e }) {
      return "" + e;
    }
    image({ text: e }) {
      return "" + e;
    }
    br() {
      return "";
    }
    checkbox({ raw: e }) {
      return e;
    }
  };
  var b = class u2 {
    constructor(e) {
      __publicField(this, "options");
      __publicField(this, "renderer");
      __publicField(this, "textRenderer");
      this.options = e || T, this.options.renderer = this.options.renderer || new y(), this.renderer = this.options.renderer, this.renderer.options = this.options, this.renderer.parser = this, this.textRenderer = new $();
    }
    static parse(e, t) {
      return new u2(t).parse(e);
    }
    static parseInline(e, t) {
      return new u2(t).parseInline(e);
    }
    parse(e) {
      let t = "";
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        if (this.options.extensions?.renderers?.[r.type]) {
          let s = r, a = this.options.extensions.renderers[s.type].call({ parser: this }, s);
          if (a !== false || !["space", "hr", "heading", "code", "table", "blockquote", "list", "html", "def", "paragraph", "text"].includes(s.type)) {
            t += a || "";
            continue;
          }
        }
        let i = r;
        switch (i.type) {
          case "space": {
            t += this.renderer.space(i);
            break;
          }
          case "hr": {
            t += this.renderer.hr(i);
            break;
          }
          case "heading": {
            t += this.renderer.heading(i);
            break;
          }
          case "code": {
            t += this.renderer.code(i);
            break;
          }
          case "table": {
            t += this.renderer.table(i);
            break;
          }
          case "blockquote": {
            t += this.renderer.blockquote(i);
            break;
          }
          case "list": {
            t += this.renderer.list(i);
            break;
          }
          case "checkbox": {
            t += this.renderer.checkbox(i);
            break;
          }
          case "html": {
            t += this.renderer.html(i);
            break;
          }
          case "def": {
            t += this.renderer.def(i);
            break;
          }
          case "paragraph": {
            t += this.renderer.paragraph(i);
            break;
          }
          case "text": {
            t += this.renderer.text(i);
            break;
          }
          default: {
            let s = 'Token with "' + i.type + '" type was not found.';
            if (this.options.silent) return console.error(s), "";
            throw new Error(s);
          }
        }
      }
      return t;
    }
    parseInline(e, t = this.renderer) {
      let n = "";
      for (let r = 0; r < e.length; r++) {
        let i = e[r];
        if (this.options.extensions?.renderers?.[i.type]) {
          let a = this.options.extensions.renderers[i.type].call({ parser: this }, i);
          if (a !== false || !["escape", "html", "link", "image", "strong", "em", "codespan", "br", "del", "text"].includes(i.type)) {
            n += a || "";
            continue;
          }
        }
        let s = i;
        switch (s.type) {
          case "escape": {
            n += t.text(s);
            break;
          }
          case "html": {
            n += t.html(s);
            break;
          }
          case "link": {
            n += t.link(s);
            break;
          }
          case "image": {
            n += t.image(s);
            break;
          }
          case "checkbox": {
            n += t.checkbox(s);
            break;
          }
          case "strong": {
            n += t.strong(s);
            break;
          }
          case "em": {
            n += t.em(s);
            break;
          }
          case "codespan": {
            n += t.codespan(s);
            break;
          }
          case "br": {
            n += t.br(s);
            break;
          }
          case "del": {
            n += t.del(s);
            break;
          }
          case "text": {
            n += t.text(s);
            break;
          }
          default: {
            let a = 'Token with "' + s.type + '" type was not found.';
            if (this.options.silent) return console.error(a), "";
            throw new Error(a);
          }
        }
      }
      return n;
    }
  };
  var _a;
  var P = (_a = class {
    constructor(e) {
      __publicField(this, "options");
      __publicField(this, "block");
      this.options = e || T;
    }
    preprocess(e) {
      return e;
    }
    postprocess(e) {
      return e;
    }
    processAllTokens(e) {
      return e;
    }
    emStrongMask(e) {
      return e;
    }
    provideLexer() {
      return this.block ? x.lex : x.lexInline;
    }
    provideParser() {
      return this.block ? b.parse : b.parseInline;
    }
  }, __publicField(_a, "passThroughHooks", /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens", "emStrongMask"])), __publicField(_a, "passThroughHooksRespectAsync", /* @__PURE__ */ new Set(["preprocess", "postprocess", "processAllTokens"])), _a);
  var B = class {
    constructor(...e) {
      __publicField(this, "defaults", M());
      __publicField(this, "options", this.setOptions);
      __publicField(this, "parse", this.parseMarkdown(true));
      __publicField(this, "parseInline", this.parseMarkdown(false));
      __publicField(this, "Parser", b);
      __publicField(this, "Renderer", y);
      __publicField(this, "TextRenderer", $);
      __publicField(this, "Lexer", x);
      __publicField(this, "Tokenizer", w);
      __publicField(this, "Hooks", P);
      this.use(...e);
    }
    walkTokens(e, t) {
      let n = [];
      for (let r of e) switch (n = n.concat(t.call(this, r)), r.type) {
        case "table": {
          let i = r;
          for (let s of i.header) n = n.concat(this.walkTokens(s.tokens, t));
          for (let s of i.rows) for (let a of s) n = n.concat(this.walkTokens(a.tokens, t));
          break;
        }
        case "list": {
          let i = r;
          n = n.concat(this.walkTokens(i.items, t));
          break;
        }
        default: {
          let i = r;
          this.defaults.extensions?.childTokens?.[i.type] ? this.defaults.extensions.childTokens[i.type].forEach((s) => {
            let a = i[s].flat(1 / 0);
            n = n.concat(this.walkTokens(a, t));
          }) : i.tokens && (n = n.concat(this.walkTokens(i.tokens, t)));
        }
      }
      return n;
    }
    use(...e) {
      let t = this.defaults.extensions || { renderers: {}, childTokens: {} };
      return e.forEach((n) => {
        let r = { ...n };
        if (r.async = this.defaults.async || r.async || false, n.extensions && (n.extensions.forEach((i) => {
          if (!i.name) throw new Error("extension name required");
          if ("renderer" in i) {
            let s = t.renderers[i.name];
            s ? t.renderers[i.name] = function(...a) {
              let o = i.renderer.apply(this, a);
              return o === false && (o = s.apply(this, a)), o;
            } : t.renderers[i.name] = i.renderer;
          }
          if ("tokenizer" in i) {
            if (!i.level || i.level !== "block" && i.level !== "inline") throw new Error("extension level must be 'block' or 'inline'");
            let s = t[i.level];
            s ? s.unshift(i.tokenizer) : t[i.level] = [i.tokenizer], i.start && (i.level === "block" ? t.startBlock ? t.startBlock.push(i.start) : t.startBlock = [i.start] : i.level === "inline" && (t.startInline ? t.startInline.push(i.start) : t.startInline = [i.start]));
          }
          "childTokens" in i && i.childTokens && (t.childTokens[i.name] = i.childTokens);
        }), r.extensions = t), n.renderer) {
          let i = this.defaults.renderer || new y(this.defaults);
          for (let s in n.renderer) {
            if (!(s in i)) throw new Error(`renderer '${s}' does not exist`);
            if (["options", "parser"].includes(s)) continue;
            let a = s, o = n.renderer[a], l = i[a];
            i[a] = (...p) => {
              let c = o.apply(i, p);
              return c === false && (c = l.apply(i, p)), c || "";
            };
          }
          r.renderer = i;
        }
        if (n.tokenizer) {
          let i = this.defaults.tokenizer || new w(this.defaults);
          for (let s in n.tokenizer) {
            if (!(s in i)) throw new Error(`tokenizer '${s}' does not exist`);
            if (["options", "rules", "lexer"].includes(s)) continue;
            let a = s, o = n.tokenizer[a], l = i[a];
            i[a] = (...p) => {
              let c = o.apply(i, p);
              return c === false && (c = l.apply(i, p)), c;
            };
          }
          r.tokenizer = i;
        }
        if (n.hooks) {
          let i = this.defaults.hooks || new P();
          for (let s in n.hooks) {
            if (!(s in i)) throw new Error(`hook '${s}' does not exist`);
            if (["options", "block"].includes(s)) continue;
            let a = s, o = n.hooks[a], l = i[a];
            P.passThroughHooks.has(s) ? i[a] = (p) => {
              if (this.defaults.async && P.passThroughHooksRespectAsync.has(s)) return (async () => {
                let d = await o.call(i, p);
                return l.call(i, d);
              })();
              let c = o.call(i, p);
              return l.call(i, c);
            } : i[a] = (...p) => {
              if (this.defaults.async) return (async () => {
                let d = await o.apply(i, p);
                return d === false && (d = await l.apply(i, p)), d;
              })();
              let c = o.apply(i, p);
              return c === false && (c = l.apply(i, p)), c;
            };
          }
          r.hooks = i;
        }
        if (n.walkTokens) {
          let i = this.defaults.walkTokens, s = n.walkTokens;
          r.walkTokens = function(a) {
            let o = [];
            return o.push(s.call(this, a)), i && (o = o.concat(i.call(this, a))), o;
          };
        }
        this.defaults = { ...this.defaults, ...r };
      }), this;
    }
    setOptions(e) {
      return this.defaults = { ...this.defaults, ...e }, this;
    }
    lexer(e, t) {
      return x.lex(e, t ?? this.defaults);
    }
    parser(e, t) {
      return b.parse(e, t ?? this.defaults);
    }
    parseMarkdown(e) {
      return (n, r) => {
        let i = { ...r }, s = { ...this.defaults, ...i }, a = this.onError(!!s.silent, !!s.async);
        if (this.defaults.async === true && i.async === false) return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));
        if (typeof n > "u" || n === null) return a(new Error("marked(): input parameter is undefined or null"));
        if (typeof n != "string") return a(new Error("marked(): input parameter is of type " + Object.prototype.toString.call(n) + ", string expected"));
        if (s.hooks && (s.hooks.options = s, s.hooks.block = e), s.async) return (async () => {
          let o = s.hooks ? await s.hooks.preprocess(n) : n, p = await (s.hooks ? await s.hooks.provideLexer() : e ? x.lex : x.lexInline)(o, s), c = s.hooks ? await s.hooks.processAllTokens(p) : p;
          s.walkTokens && await Promise.all(this.walkTokens(c, s.walkTokens));
          let h = await (s.hooks ? await s.hooks.provideParser() : e ? b.parse : b.parseInline)(c, s);
          return s.hooks ? await s.hooks.postprocess(h) : h;
        })().catch(a);
        try {
          s.hooks && (n = s.hooks.preprocess(n));
          let l = (s.hooks ? s.hooks.provideLexer() : e ? x.lex : x.lexInline)(n, s);
          s.hooks && (l = s.hooks.processAllTokens(l)), s.walkTokens && this.walkTokens(l, s.walkTokens);
          let c = (s.hooks ? s.hooks.provideParser() : e ? b.parse : b.parseInline)(l, s);
          return s.hooks && (c = s.hooks.postprocess(c)), c;
        } catch (o) {
          return a(o);
        }
      };
    }
    onError(e, t) {
      return (n) => {
        if (n.message += `
Please report this to https://github.com/markedjs/marked.`, e) {
          let r = "<p>An error occurred:</p><pre>" + O(n.message + "", true) + "</pre>";
          return t ? Promise.resolve(r) : r;
        }
        if (t) return Promise.reject(n);
        throw n;
      };
    }
  };
  var L = new B();
  function g(u3, e) {
    return L.parse(u3, e);
  }
  g.options = g.setOptions = function(u3) {
    return L.setOptions(u3), g.defaults = L.defaults, G(g.defaults), g;
  };
  g.getDefaults = M;
  g.defaults = T;
  g.use = function(...u3) {
    return L.use(...u3), g.defaults = L.defaults, G(g.defaults), g;
  };
  g.walkTokens = function(u3, e) {
    return L.walkTokens(u3, e);
  };
  g.parseInline = L.parseInline;
  g.Parser = b;
  g.parser = b.parse;
  g.Renderer = y;
  g.TextRenderer = $;
  g.Lexer = x;
  g.lexer = x.lex;
  g.Tokenizer = w;
  g.Hooks = P;
  g.parse = g;
  var Ut = g.options;
  var Kt = g.setOptions;
  var Wt = g.use;
  var Xt = g.walkTokens;
  var Jt = g.parseInline;
  var Yt = b.parse;
  var en = x.lex;

  // helpers/widget-config.js
  var DEFAULT_PRIMARY_COLOR = "#ffffff";
  var DEFAULT_SECONDARY_COLOR = "#1a1a1a";
  var DEFAULT_WIDGET_SHAPE = "squared";
  var DEFAULT_WIDGET_UI_VERSION = "p1";
  var DEFAULT_PERSONA_MODE = "avatar";
  var DEFAULT_LAYOUT_MODE = "side";
  var DEFAULT_SIDE_POSITION = "right";
  var DEFAULT_GREETING_LANGUAGE_CODE = "en";
  var DEFAULT_GREETING_LANGUAGE_SETTING = "auto";
  var SUPPORTED_GREETING_LANGUAGE_CODES = /* @__PURE__ */ new Set([
    "en",
    "hi",
    "bn",
    "te",
    "mr",
    "ta",
    "ur",
    "gu",
    "kn",
    "ml",
    "pa",
    "or"
  ]);
  var LEGACY_BAD_PRIMARY_COLORS = /* @__PURE__ */ new Set([
    "#0000ff",
    "#0b5fff",
    "#1d4ed8",
    "#2563eb",
    "#3b82f6",
    "#60a5fa"
  ]);
  function normalizeBooleanFlag(value, fallback = true) {
    if (typeof value === "boolean") {
      return value;
    }
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "true" || normalized === "1" || normalized === "yes" || normalized === "on") {
      return true;
    }
    if (normalized === "false" || normalized === "0" || normalized === "no" || normalized === "off") {
      return false;
    }
    return fallback;
  }
  function normalizeLeadCaptureMode(value) {
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "email" || normalized === "phone" || normalized === "none") {
      return normalized;
    }
    return "email";
  }
  function normalizeHexColor(value, fallback) {
    const normalized = String(value || "").trim().toLowerCase();
    if (/^#[0-9a-f]{6}$/.test(normalized)) {
      return normalized;
    }
    return fallback;
  }
  function normalizePrimaryColor(value, fallback = DEFAULT_PRIMARY_COLOR) {
    const normalized = normalizeHexColor(value, fallback);
    if (LEGACY_BAD_PRIMARY_COLORS.has(normalized)) {
      return DEFAULT_PRIMARY_COLOR;
    }
    return normalized;
  }
  function normalizeProjectKind(value) {
    return String(value || "").trim().toLowerCase() === "widget" ? "widget" : "project";
  }
  function normalizeWidgetShape(value) {
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "chip" || normalized === "squared") {
      return normalized;
    }
    return DEFAULT_WIDGET_SHAPE;
  }
  function normalizeWidgetUiVersion(value) {
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "p2") {
      return "p2";
    }
    return DEFAULT_WIDGET_UI_VERSION;
  }
  function normalizePersonaMode(value, fallback = DEFAULT_PERSONA_MODE) {
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "avatar" || normalized === "non_avatar") {
      return normalized;
    }
    return fallback;
  }
  function normalizeLayoutMode(value, fallback = DEFAULT_LAYOUT_MODE) {
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "center" || normalized === "side") {
      return normalized;
    }
    return fallback;
  }
  function normalizeSidePosition(value, fallback = DEFAULT_SIDE_POSITION) {
    const normalized = String(value || "").trim().toLowerCase();
    if (normalized === "left" || normalized === "right") {
      return normalized;
    }
    return fallback;
  }
  function normalizeGreetingLanguageCode(value, fallback = DEFAULT_GREETING_LANGUAGE_CODE) {
    const raw = String(value || "").trim().toLowerCase();
    if (!raw) {
      return fallback;
    }
    const primaryCode = raw.split(",")[0].trim().split(";")[0].trim();
    const match = primaryCode.match(/^[a-z]{2,3}/);
    const normalized = match ? match[0] : fallback;
    return SUPPORTED_GREETING_LANGUAGE_CODES.has(normalized) ? normalized : fallback;
  }
  function normalizeGreetingLanguageSetting(value, fallback = DEFAULT_GREETING_LANGUAGE_SETTING) {
    const raw = String(value || "").trim().toLowerCase();
    if (!raw) {
      return fallback;
    }
    if (raw === DEFAULT_GREETING_LANGUAGE_SETTING || raw === "default") {
      return DEFAULT_GREETING_LANGUAGE_SETTING;
    }
    return normalizeGreetingLanguageCode(raw, fallback);
  }

  // src/assistant-widget/widget-ui.js
  function createWidgetUi(dependencies) {
    const {
      canCancelVoiceInput,
      escapeHtml,
      getAnswerLinkColor,
      getConfig,
      getEmptyChatMessage,
      getLogoUrl,
      getShapeTokens,
      getTheme,
      isBackgroundDark,
      isLeadCaptureEnabled,
      markdownToHtml,
      shouldRenderLeadField,
      state,
      TEMP_CHAT_EMPTY_MESSAGE,
      TEMP_NUDGE_TEXT,
      TEMP_PERSONA_AGENT_ROLE,
      TEMP_PERSONA_AVATAR_URL,
      TEMP_PERSONA_CTA,
      TEMP_PERSONA_NAME,
      TEMP_PERSONA_ROLE,
      TEMP_WHATSAPP_URL
    } = dependencies;
    const CHAT_ACTION_ICON_PATH = '<path stroke-linecap="round" stroke-linejoin="round" d="M8 10h8M8 14h4m-1 8-4-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3l-4 4Z"></path>';
    const CHAT_ACTION_ICON_SVG = '<svg class="lh-choice-chat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.1" aria-hidden="true">' + CHAT_ACTION_ICON_PATH + "</svg>";
    const MESSAGE_ACTION_ICON_SVG = '<svg class="lh-incoming-message-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.1" aria-hidden="true">' + CHAT_ACTION_ICON_PATH + "</svg>";
    const ANSWER_CLOSE_ICON_SVG = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18"/></svg>';
    const ANSWER_MINIMIZE_ICON_SVG = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12h12"/></svg>';
    const ANSWER_RESTORE_ICON_SVG = '<svg class="lh-answer-restore-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.1" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8 16l8-8"></path><path stroke-linecap="round" stroke-linejoin="round" d="M9 8h7v7"></path></svg>';
    const NAVIGATION_EVENT_ICON_SVG = '<svg class="lh-chat-navigate-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 6h7v7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path><path d="M13.5 6.5 6 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    function formatNavigationTarget(value) {
      var rawValue = String(value || "").trim();
      if (!rawValue) {
        return "";
      }
      try {
        var parsed = new URL(rawValue, window.location.href);
        var path = String(parsed.pathname || "/").replace(/\/+$/, "") || "/";
        var suffix = String(parsed.search || "") + String(parsed.hash || "");
        var targetPath = path + suffix;
        return parsed.origin === window.location.origin ? targetPath : parsed.hostname + (targetPath === "/" ? "" : targetPath);
      } catch (_2) {
        return rawValue;
      }
    }
    function renderNavigationChip(targetText, idAttr) {
      var safeTargetText = escapeHtml(formatNavigationTarget(targetText));
      return '<div class="lh-chat-row navigate"' + idAttr + '><div class="lh-chat-navigate-chip"><span class="lh-chat-navigate-icon-wrap">' + NAVIGATION_EVENT_ICON_SVG + '</span><span class="lh-chat-navigate-label">Opened</span><strong class="lh-chat-navigate-target">' + safeTargetText + "</strong></div></div>";
    }
    function renderFollowUpSuggestions(suggestions) {
      if (!Array.isArray(suggestions) || !suggestions.length) {
        return "";
      }
      return '<div class="lh-followup-group"><span class="lh-followup-label">Ask next</span><div class="lh-followup-row">' + suggestions.map(function(suggestion, index) {
        return '<button type="button" class="lh-followup-chip" data-follow-up-index="' + index + '">' + escapeHtml(suggestion) + "</button>";
      }).join("") + "</div></div>";
    }
    function render(elements) {
      var config = getConfig();
      var whatsappUrl = String(config.whatsappUrl || "").trim();
      var isCenterLayout = config.layoutMode === "center";
      var isRtl = config.textDirection === "rtl";
      var sidePosition = config.sidePosition === "left" ? "left" : "right";
      var isVoice = state.mode === "voice";
      var isBillingBlocked = state.billingBlocked;
      var isListening = state.aiState === "listening";
      var isThinking = state.aiState === "thinking" || state.aiState === "transcribing";
      var isSpeaking = state.aiState === "speaking" || state.callState === "llm_tts";
      var inCall = state.callActive;
      var showCallThinking = inCall && isThinking;
      var showCallWaves = inCall && !showCallThinking && (isListening || isSpeaking);
      var hasTranscript = !inCall && Boolean(state.partialTranscript);
      var showCancelVoiceInput = canCancelVoiceInput();
      var showCancelPendingVoiceSubmit = isVoice && state.pendingVoiceSubmit && state.isSending && state.aiState === "thinking";
      var showIncoming = state.callNudgeVisible && isVoice && !showCancelVoiceInput && !inCall;
      var showNudge = !isCenterLayout && state.proactiveNudgeVisible && isVoice && !showIncoming && !inCall && !state.personaExpanded;
      var showVoiceAnswer = state.answerCardOpen && Boolean(state.latestCardText);
      var showTextAnswer = Boolean(state.textHistory.length);
      var showLeadCaptureCard = isLeadCaptureEnabled() && (state.leadForm.visible || state.leadForm.submitted) && (showVoiceAnswer || showTextAnswer);
      var showChatWindow = !inCall && !showIncoming && !state.callNudgeVisible && state.mode === "text";
      var showInlineLeadCapture = showChatWindow && showLeadCaptureCard;
      if (state.answerCardMinimized && (!state.answerCardOpen || !state.latestCardText || String(state.latestCardText || "").trim() !== String(state.answerCardMinimizedText || "").trim())) {
        state.answerCardMinimized = false;
        state.answerCardMinimizedText = "";
      }
      var showStandaloneAnswerCard = !showChatWindow && !state.answerCardMinimized && (showVoiceAnswer || showLeadCaptureCard);
      var showAnswerRestoreBtn = state.mode === "voice" && !showChatWindow && state.answerCardMinimized && state.answerCardOpen && Boolean(state.latestCardText) && (state.personaExpanded || inCall);
      var shouldMinimizeAnswerCard = state.mode === "voice" && (state.personaExpanded || state.callActive);
      var isMobileViewport = typeof window !== "undefined" && (window.matchMedia ? window.matchMedia("(max-width: 640px)").matches : window.innerWidth <= 640);
      var dockState = showChatWindow ? "hidden" : inCall ? "active" : showIncoming ? "incoming" : isCenterLayout || state.personaExpanded ? "choice" : "minimized";
      elements.host.style.display = state.visible ? "" : "none";
      elements.root.className = "lh-root" + (state.mountedInline ? " mounted" : "") + " dock-" + dockState + (isCenterLayout ? "" : " side-" + sidePosition) + (isRtl ? " rtl" : " ltr") + (isCenterLayout ? " center-layout" : "");
      elements.root.setAttribute("dir", isRtl ? "rtl" : "ltr");
      if (!state.visible) return;
      elements.nudge.className = "lh-nudge" + (showNudge ? " visible" : "");
      elements.chatWindow.className = "lh-chat-window" + (showChatWindow ? " visible" : "");
      elements.bar.className = "lh-widget-bar" + (dockState === "active" ? " active-scale" : "");
      elements.bar.style.display = showChatWindow ? "none" : "";
      if (elements.answerRestoreBtn) {
        if (showAnswerRestoreBtn) {
          if (dockState === "active") {
            if (elements.answerRestoreBtn.parentNode !== elements.activeControls) {
              elements.activeControls.insertBefore(
                elements.answerRestoreBtn,
                elements.activeMuteBtn
              );
            }
            elements.answerRestoreBtn.className = "lh-active-control-btn lh-answer-restore-inline";
          } else if (dockState === "choice") {
            var choiceRestoreParent = isMobileViewport && elements.choicePersona ? elements.choicePersona : elements.choiceActions;
            var choiceRestoreBefore = choiceRestoreParent === elements.choicePersona ? elements.choiceMeta : elements.choiceVoiceBtn;
            if (elements.answerRestoreBtn.parentNode !== choiceRestoreParent) {
              choiceRestoreParent.insertBefore(
                elements.answerRestoreBtn,
                choiceRestoreBefore
              );
            } else if (choiceRestoreBefore && elements.answerRestoreBtn.nextSibling !== choiceRestoreBefore) {
              choiceRestoreParent.insertBefore(
                elements.answerRestoreBtn,
                choiceRestoreBefore
              );
            }
            elements.answerRestoreBtn.className = "lh-choice-chat-btn lh-answer-restore-inline";
          }
          elements.answerRestoreBtn.style.display = "inline-flex";
          elements.answerRestoreBtn.setAttribute("title", "Show answer");
        } else {
          elements.answerRestoreBtn.className = "lh-answer-restore";
          elements.answerRestoreBtn.style.display = "none";
          if (elements.answerRestoreBtn.parentNode !== elements.root) {
            elements.root.appendChild(elements.answerRestoreBtn);
          }
        }
      }
      if (elements.whatsappLink) {
        elements.whatsappLink.style.display = whatsappUrl ? "" : "none";
        if (whatsappUrl && elements.whatsappLink.href !== whatsappUrl) {
          elements.whatsappLink.href = whatsappUrl;
        }
      }
      elements.stateMinimized.className = "lh-state lh-state-minimized" + (dockState === "minimized" ? " visible" : "");
      elements.stateChoice.className = "lh-state lh-state-choice" + (dockState === "choice" ? " visible" : "") + (dockState === "choice" && showAnswerRestoreBtn ? " has-answer-restore" : "");
      elements.stateIncoming.className = "lh-state lh-state-incoming" + (dockState === "incoming" ? " visible" : "");
      elements.stateActiveWrapper.className = "lh-state-active-wrapper" + (dockState === "active" ? " visible" : "");
      elements.voicePanel.className = "lh-persona-pill";
      elements.voicePanel.setAttribute(
        "aria-expanded",
        isCenterLayout || state.personaExpanded ? "true" : "false"
      );
      elements.voiceStatusDot.className = "lh-avatar-status-dot" + (isListening || inCall ? " listening" : "");
      const nudgeAvatarWrap = elements.nudge.querySelector(".lh-avatar-wrap");
      if (nudgeAvatarWrap && !nudgeAvatarWrap.querySelector(".lh-avatar-status-dot")) {
        const dot = document.createElement("div");
        dot.className = "lh-avatar-status-dot nudge-dot";
        nudgeAvatarWrap.appendChild(dot);
      }
      if (elements.stateMinimized.classList.contains("visible")) {
        elements.voiceLabelText.textContent = TEMP_PERSONA_CTA;
        elements.voiceLabelSubtext.textContent = TEMP_PERSONA_ROLE;
      } else if (dockState === "choice") {
        elements.voiceLabelText.textContent = TEMP_PERSONA_NAME || "Solaine";
        elements.voiceLabelSubtext.textContent = TEMP_PERSONA_AGENT_ROLE || "AI Agent";
      } else {
        elements.voiceLabelText.textContent = TEMP_PERSONA_CTA;
        elements.voiceLabelSubtext.textContent = TEMP_PERSONA_ROLE;
      }
      elements.choiceVoiceBtn.className = "lh-choice-call-btn" + (isThinking && isVoice ? " loading" : "");
      elements.choiceChatBtn.className = "lh-choice-chat-btn" + (showCancelVoiceInput ? " cancel" : "");
      elements.choiceCloseBtn.className = "lh-choice-close-btn" + (showCancelPendingVoiceSubmit ? " pending-cancel" : "");
      elements.choiceCloseBtn.style.display = isCenterLayout ? "none" : "";
      elements.choiceChatBtn.setAttribute(
        "aria-label",
        showCancelVoiceInput ? "Cancel voice input" : "Open chat"
      );
      elements.choiceCloseBtn.setAttribute(
        "aria-label",
        showCancelPendingVoiceSubmit ? "Cancel sending voice message" : "Collapse assistant"
      );
      elements.choiceVoiceBtn.disabled = state.isSending && !showCancelPendingVoiceSubmit;
      elements.micIcon.className = "lh-mic-icon" + (inCall ? " hidden" : "");
      elements.redDotWrap.className = "lh-red-dot-wrap" + (isListening || inCall && state.callState === "idle" ? " visible" : "");
      elements.voiceLabel.className = "lh-voice-label" + (hasTranscript ? " transcript-visible" : "");
      elements.transcript.className = "lh-transcript" + (hasTranscript ? " visible" : "");
      if (!hasTranscript) {
        elements.transcript.innerHTML = "";
      }
      elements.listeningGroup.className = "lh-listening-group" + (isListening || inCall ? " visible" : "");
      elements.voiceSendCancelBtn.className = "lh-voice-send-cancel" + (showCancelPendingVoiceSubmit ? " visible" : "");
      elements.input.disabled = state.isSending || isBillingBlocked;
      elements.input.placeholder = isBillingBlocked ? state.billingBlockedMessage : config.placeholder;
      elements.sendBtn.disabled = state.isSending || isBillingBlocked;
      elements.sendBtn.className = "lh-chat-send" + (state.isSending ? " loading" : "");
      var poweredBy = elements.poweredByLogo?.parentNode || null;
      if (showInlineLeadCapture) {
        elements.leadCapture.classList.add("lh-lead-capture-inline");
        if (elements.leadCapture.parentNode !== elements.chatWindow) {
          elements.chatWindow.insertBefore(
            elements.leadCapture,
            elements.chatForm
          );
        }
      } else {
        elements.leadCapture.classList.remove("lh-lead-capture-inline");
        if (elements.leadCapture.parentNode !== elements.answerCard) {
          if (poweredBy && poweredBy.parentNode === elements.answerCard) {
            elements.answerCard.insertBefore(elements.leadCapture, poweredBy);
          } else {
            elements.answerCard.appendChild(elements.leadCapture);
          }
        }
      }
      if (showChatWindow) {
        var messages = state.textHistory.length ? state.textHistory : !state.pendingTextReply ? [{ role: "assistant", text: getEmptyChatMessage() }] : [];
        var chatHtml = messages.slice(-8).map(function(msg, idx) {
          var isLast = idx === messages.slice(-8).length - 1 && !state.pendingTextReply;
          var idAttr = isLast ? ' id="lh-last-chat-msg"' : "";
          if (msg.role === "user") {
            return '<div class="lh-chat-row user"' + idAttr + '><div class="lh-chat-bubble user">' + escapeHtml(msg.text) + '</div><span class="lh-chat-read-receipt"><svg class="lh-receipt-check" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>Read</span></div>';
          }
          if (msg.role === "navigate") {
            return renderNavigationChip(msg.text, idAttr);
          }
          var displayText = msg.text.replace(/<navigate>[\s\S]*?<\/navigate>/gi, "").trim();
          return '<div class="lh-chat-row assistant"' + idAttr + '><img src="' + TEMP_PERSONA_AVATAR_URL + '" class="lh-chat-avatar-img" alt="" /><div class="lh-chat-bubble assistant">' + markdownToHtml(displayText) + "</div></div>";
        }).join("");
        if (state.pendingTextReply) {
          chatHtml += '<div class="lh-chat-row assistant" id="lh-last-chat-msg"><img src="' + TEMP_PERSONA_AVATAR_URL + '" class="lh-chat-avatar-img" alt="" /><div class="lh-chat-thinking-shell"><span class="lh-chat-thinking-dots" aria-hidden="true"><span class="lh-chat-thinking-dot dot-a"></span><span class="lh-chat-thinking-dot dot-b"></span><span class="lh-chat-thinking-dot dot-c"></span></span></div></div>';
        } else if (state.followUpSuggestions.length) {
          chatHtml += renderFollowUpSuggestions(state.followUpSuggestions);
        }
        elements.chatMessages.innerHTML = chatHtml;
        var lastChatMsg = elements.chatMessages.querySelector("#lh-last-chat-msg");
        if (lastChatMsg && state.pendingChatScroll) {
          lastChatMsg.scrollIntoView({
            block: state.pendingChatScroll === "assistant" ? "start" : "end"
          });
          state.pendingChatScroll = "";
        }
      } else {
        elements.chatMessages.innerHTML = "";
      }
      elements.answerCard.style.display = showStandaloneAnswerCard ? "block" : "none";
      elements.answerBody.style.display = showVoiceAnswer ? "block" : "none";
      elements.answerBodyContent.classList.toggle(
        "has-floating-close",
        showVoiceAnswer
      );
      elements.answerBodyContent.innerHTML = showVoiceAnswer ? markdownToHtml(state.latestCardText || "") : "";
      elements.answerCloseBtn.innerHTML = shouldMinimizeAnswerCard ? ANSWER_MINIMIZE_ICON_SVG : ANSWER_CLOSE_ICON_SVG;
      elements.answerCloseBtn.setAttribute(
        "aria-label",
        shouldMinimizeAnswerCard ? "Minimize answer" : "Close answer"
      );
      if (showVoiceAnswer) {
        elements.poweredByLogo.src = getLogoUrl(
          isBackgroundDark(elements.answerCard)
        );
      }
      elements.leadCapture.style.display = showLeadCaptureCard ? "block" : "none";
      elements.leadCopy.textContent = "Please leave your contact:";
      elements.leadCopy.style.display = state.leadForm.submitted ? "none" : "block";
      elements.leadCaptureEmail.placeholder = "Email address";
      elements.leadCapturePhone.placeholder = "Phone number";
      elements.leadCaptureEmail.value = state.leadForm.email;
      elements.leadCapturePhone.value = state.leadForm.phone;
      elements.leadCaptureEmail.disabled = state.leadForm.submitting || state.isSending;
      elements.leadCapturePhone.disabled = state.leadForm.submitting || state.isSending;
      elements.leadCaptureSubmit.disabled = state.leadForm.submitting || state.isSending;
      elements.leadCaptureSubmit.textContent = state.leadForm.submitting ? "Sending..." : "Send";
      elements.leadCaptureError.textContent = state.leadForm.error || "";
      elements.leadCaptureThanks.style.display = state.leadForm.submitted ? "flex" : "none";
      elements.leadCaptureSubmit.style.display = state.leadForm.submitted ? "none" : "inline-flex";
      elements.leadCaptureError.style.display = state.leadForm.submitted || !state.leadForm.error ? "none" : "block";
      elements.leadCaptureEmailWrap.style.display = state.leadForm.submitted ? "none" : shouldRenderLeadField("email") ? "block" : "none";
      elements.leadCapturePhoneWrap.style.display = state.leadForm.submitted ? "none" : shouldRenderLeadField("phone") ? "block" : "none";
      elements.activeMuteIconOn.style.display = state.callMuted ? "none" : "block";
      elements.activeMuteIconOff.style.display = state.callMuted ? "block" : "none";
      elements.activeWaves.className = "lh-active-waves" + (showCallWaves ? "" : " hidden");
      elements.activeThinking.className = "lh-active-thinking" + (showCallThinking ? " visible" : "");
      elements.activeStatusMeta.textContent = showCallThinking ? "Thinking" : state.callMuted ? "Muted" : "Connected";
    }
    function createRoot() {
      const config = getConfig();
      const theme = getTheme();
      const shapeTokens = getShapeTokens();
      const answerLinkColor = getAnswerLinkColor();
      const invertMessageBubbleColors = Boolean(config.invertMessageBubbleColors);
      const expandedHeaderBackground = invertMessageBubbleColors ? theme.secondary : theme.primary;
      const expandedHeaderText = invertMessageBubbleColors ? theme.secondaryText : theme.primaryText;
      const expandedHeaderMutedText = invertMessageBubbleColors ? theme.secondaryMutedText : theme.primaryMutedText;
      const expandedCloseBackground = invertMessageBubbleColors ? theme.primary : theme.secondary;
      const expandedCloseBackgroundHover = invertMessageBubbleColors ? theme.primaryHover : theme.secondary;
      const expandedCloseIcon = invertMessageBubbleColors ? theme.secondary : theme.primary;
      const expandedUserBubbleBackground = invertMessageBubbleColors ? theme.secondary : theme.primary;
      const expandedUserBubbleBorder = invertMessageBubbleColors ? theme.secondaryBorder : "transparent";
      const expandedUserBubbleText = invertMessageBubbleColors ? theme.secondaryText : theme.primaryText;
      const expandedAssistantBubbleBackground = invertMessageBubbleColors ? theme.primaryTextSoftBg : theme.secondarySoftBg;
      const expandedAssistantBubbleBorder = invertMessageBubbleColors ? theme.primaryTextSoftBgStrong : theme.secondaryBorder;
      const expandedAssistantBubbleText = invertMessageBubbleColors ? theme.primaryText : theme.secondaryText;
      const expandedAssistantLink = invertMessageBubbleColors ? theme.secondary : answerLinkColor;
      const expandedChatWindowBackground = invertMessageBubbleColors ? theme.primary : theme.secondaryElevated;
      const expandedChatWindowBorder = invertMessageBubbleColors ? theme.primarySoftBorder : theme.secondaryBorder;
      const expandedComposerWrapBackground = invertMessageBubbleColors ? theme.primary : theme.secondaryElevated;
      const expandedComposerWrapBorder = invertMessageBubbleColors ? theme.secondary : theme.secondaryBorder;
      const expandedInputShellBackground = invertMessageBubbleColors ? theme.primaryTextSoftBg : theme.secondarySoftBg;
      const expandedInputShellBorder = invertMessageBubbleColors ? theme.primaryTextSoftBgStrong : theme.secondaryBorder;
      const expandedInputShellFocusBackground = invertMessageBubbleColors ? theme.primaryTextSoftBg : theme.secondary;
      const expandedInputShellFocusBorder = invertMessageBubbleColors ? theme.primaryTextSoftBgStrong : theme.secondaryBorderStrong;
      const expandedInputText = invertMessageBubbleColors ? theme.primaryText : theme.secondaryText;
      const expandedInputPlaceholder = invertMessageBubbleColors ? theme.primaryMutedText : theme.secondarySubtleText;
      const expandedSendBackground = invertMessageBubbleColors ? theme.secondary : theme.primary;
      const expandedSendText = expandedUserBubbleText;
      const expandedSendShadow = invertMessageBubbleColors ? theme.secondarySoftBgStrong : theme.primarySoftBgStrong;
      const container = document.createElement("div");
      container.id = "lh-assistant-widget-root";
      if (config.mountTo) {
        container.setAttribute("data-mount-target", String(config.mountTo));
      }
      document.body.appendChild(container);
      const shadow = container.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent = `
      :host { all: initial; }
      .lh-root, .lh-root *, .lh-root *::before, .lh-root *::after { box-sizing: border-box; }
      .lh-root button,
      .lh-root input,
      .lh-root textarea,
      .lh-root select {
        font-family: inherit;
        font-size: inherit;
        line-height: inherit;
        color: inherit;
        text-align: inherit;
      }
      .lh-root {
        --lh-font-primary: 'Space Grotesk', 'Inter', sans-serif;
        --lh-font-secondary: 'Inter', sans-serif;
        --lh-primary: ${theme.primary};
        --lh-primary-hover: ${theme.primaryHover};
        --lh-primary-text: ${theme.primaryText};
        --lh-primary-muted-text: ${theme.primaryMutedText};
        --lh-primary-text-soft-bg: ${theme.primaryTextSoftBg};
        --lh-primary-text-soft-bg-strong: ${theme.primaryTextSoftBgStrong};
        --lh-primary-soft-bg: ${theme.primarySoftBg};
        --lh-primary-soft-bg-strong: ${theme.primarySoftBgStrong};
        --lh-primary-soft-border: ${theme.primarySoftBorder};
        --lh-primary-focus-ring: ${theme.primaryFocusRing};
        --lh-secondary: ${theme.secondary};
        --lh-secondary-elevated: ${theme.secondaryElevated};
        --lh-secondary-hover: ${theme.secondaryHover};
        --lh-secondary-text: ${theme.secondaryText};
        --lh-utility-text: ${theme.utilityText};
        --lh-secondary-muted-text: ${theme.secondaryMutedText};
        --lh-secondary-subtle-text: ${theme.secondarySubtleText};
        --lh-secondary-soft-bg: ${theme.secondarySoftBg};
        --lh-secondary-soft-bg-strong: ${theme.secondarySoftBgStrong};
        --lh-secondary-border: ${theme.secondaryBorder};
        --lh-secondary-border-strong: ${theme.secondaryBorderStrong};
        --lh-secondary-code-bg: ${theme.secondaryCodeBg};
        --lh-success: ${theme.success};
        --lh-success-hover: ${theme.successHover};
        --lh-success-text: ${theme.successText};
        --lh-success-soft-bg: ${theme.successSoftBg};
        --lh-success-border: ${theme.successBorder};
        --lh-danger: ${theme.danger};
        --lh-danger-hover: ${theme.dangerHover};
        --lh-danger-text: ${theme.dangerText};
        --lh-danger-soft-bg: ${theme.dangerSoftBg};
        --lh-danger-border: ${theme.dangerBorder};
        --lh-link: ${answerLinkColor};
        --lh-expanded-header-bg: ${expandedHeaderBackground};
        --lh-expanded-header-text: ${expandedHeaderText};
        --lh-expanded-header-muted-text: ${expandedHeaderMutedText};
        --lh-expanded-close-bg: ${expandedCloseBackground};
        --lh-expanded-close-bg-hover: ${expandedCloseBackgroundHover};
        --lh-expanded-close-icon: ${expandedCloseIcon};
        --lh-expanded-user-bubble-bg: ${expandedUserBubbleBackground};
        --lh-expanded-user-bubble-border: ${expandedUserBubbleBorder};
        --lh-expanded-user-bubble-text: ${expandedUserBubbleText};
        --lh-expanded-assistant-bubble-bg: ${expandedAssistantBubbleBackground};
        --lh-expanded-assistant-bubble-border: ${expandedAssistantBubbleBorder};
        --lh-expanded-assistant-bubble-text: ${expandedAssistantBubbleText};
        --lh-expanded-assistant-link: ${expandedAssistantLink};
        --lh-expanded-chat-window-bg: ${expandedChatWindowBackground};
        --lh-expanded-chat-window-border: ${expandedChatWindowBorder};
        --lh-expanded-composer-wrap-bg: ${expandedComposerWrapBackground};
        --lh-expanded-composer-wrap-border: ${expandedComposerWrapBorder};
        --lh-expanded-input-shell-bg: ${expandedInputShellBackground};
        --lh-expanded-input-shell-border: ${expandedInputShellBorder};
        --lh-expanded-input-shell-focus-bg: ${expandedInputShellFocusBackground};
        --lh-expanded-input-shell-focus-border: ${expandedInputShellFocusBorder};
        --lh-expanded-input-text: ${expandedInputText};
        --lh-expanded-input-placeholder: ${expandedInputPlaceholder};
        --lh-expanded-send-bg: ${expandedSendBackground};
        --lh-expanded-send-text: ${expandedSendText};
        --lh-expanded-send-shadow: ${expandedSendShadow};
        --lh-call-track-start: ${theme.callTrackStart};
        --lh-call-track-end: ${theme.callTrackEnd};
        --lh-call-track-text: ${theme.callTrackText};
        --lh-call-track-glow: ${theme.callTrackGlow};
        --lh-call-track-hover-overlay: ${theme.callTrackHoverOverlay};
        --lh-radius-bar: ${shapeTokens.bar};
        --lh-radius-card: ${shapeTokens.card};
        --lh-radius-input: ${shapeTokens.input};
        --lh-radius-pill: ${shapeTokens.pill};
        --lh-radius-button: ${shapeTokens.button};
        --lh-radius-bubble: ${shapeTokens.bubble};
        position: fixed;
        right: 32px;
        left: auto;
        bottom: 32px;
        z-index: 2147483000;
        width: auto;
        max-width: min(92vw, 414px);
        overflow: visible;
        font-family: var(--lh-font-secondary);
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 12px;
        animation: lh-fade-in-corner 0.45s ease-out both;
      }
      .lh-root.side-left {
        left: 32px;
        right: auto;
        align-items: flex-start;
      }
      .lh-root.mounted {
        position: relative;
        right: auto;
        left: auto;
        bottom: auto;
        width: fit-content;
        max-width: 100%;
        margin: 0;
      }
      .lh-root.center-layout {
        left: 50%;
        right: auto;
        bottom: 24px;
        transform: translateX(-50%);
        width: min(92vw, 414px);
        align-items: center;
        animation: lh-fade-in-up 0.45s ease-out both;
      }
      .lh-root.mounted.center-layout {
        left: auto;
        bottom: auto;
        transform: none;
        margin: 0 auto;
      }
      .lh-root.mounted:not(.center-layout) {
        margin-left: auto;
      }
      .lh-root.mounted.side-left {
        margin-left: 0;
        margin-right: auto;
      }
      @keyframes lh-fade-in-corner {
        0% { transform: translateY(20px); opacity: 0; }
        100% { transform: none; opacity: 1; }
      }
      @keyframes lh-fade-in-up {
        0% { transform: translate(-50%, 20px); opacity: 0; }
        100% { transform: translate(-50%, 0); opacity: 1; }
      }
      @keyframes lh-zoom-in {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes lh-slide-up {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes lh-slide-right {
        from { opacity: 0; transform: translateX(14px); }
        to { opacity: 1; transform: translateX(0); }
      }
      .lh-nudge,
      .lh-chat-window,
      .lh-answer,
      .lh-state,
      .lh-state-active-wrapper {
        display: none;
      }
      .lh-nudge.visible,
      .lh-chat-window.visible,
      .lh-state.visible,
      .lh-state-active-wrapper.visible {
        display: flex;
      }
      .lh-widget-bar {
        pointer-events: auto;
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        transition: transform 220ms ease;
      }
      .lh-widget-bar.active-scale {
        transform: scale(1.06);
        transform-origin: bottom right;
      }
      .lh-root.side-left .lh-widget-bar.active-scale {
        transform-origin: bottom left;
      }
      .lh-root.center-layout .lh-widget-bar.active-scale {
        transform-origin: bottom center;
      }
      .lh-state {
        animation: lh-zoom-in 0.32s cubic-bezier(0.2, 0.8, 0.2, 1) both;
      }
      .lh-state-minimized,
      .lh-state-choice,
      .lh-state-incoming {
        align-items: center;
      }
      .lh-state-minimized {
        gap: 16px;
      }
      .lh-persona-pill,
      .lh-choice-shell,
      .lh-active-pill,
      .lh-incoming-pill {
        background: var(--lh-secondary);
        color: var(--lh-secondary-text);
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        border: 1px solid var(--lh-secondary-border);
      }
      .lh-persona-pill {
        display: flex;
        align-items: center;
        gap: 12px;
        border-radius: 999px;
        padding: 8px 24px 8px 8px;
        cursor: pointer;
        border-width: 2px;
        border-style: solid;
        border-color: rgba(255, 255, 255, 0.15);
        transition: border-color 180ms ease, transform 180ms ease, box-shadow 180ms ease, color 180ms ease;
      }
      .lh-root[dir="rtl"] .lh-persona-pill {
        padding-inline-start: 16px;
        padding-inline-end: 10px;
      }
      .lh-persona-pill:hover,
      .lh-persona-pill:focus-visible {
        border-color: var(--lh-primary);
      }
      .lh-persona-pill:active {
        transform: scale(0.98);
      }
      .lh-avatar-wrap {
        position: relative;
        width: 40px;
        height: 40px;
        flex-shrink: 0;
      }
      .lh-avatar-wrap.large {
        width: 48px;
        height: 48px;
      }
      .lh-avatar {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 999px;
        display: block;
        border: 1px solid var(--lh-secondary-border);
      }
      .lh-avatar-status-dot {
        position: absolute;
        inset-inline-end: -0.5px;
        bottom: -0.5px;
        width: 14px;
        height: 14px;
        border-radius: 999px;
        background: var(--lh-success);
        border: 2px solid var(--lh-secondary);
      }
      .lh-avatar-status-dot.nudge-dot {
        width: 9px;
        height: 9px;
        border-width: 2px;
      }
      .lh-avatar-status-dot.listening {
        box-shadow: 0 0 0 6px var(--lh-success-soft-bg);
      }
      .lh-voice-label {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        text-align: start;
        min-width: 0;
      }
      .lh-voice-label-text {
        font-size: 11px;
        font-weight: 700;
        line-height: 1.2;
        color: var(--lh-secondary-text);
        letter-spacing: 0.005em;
        white-space: nowrap;
        transition: color 180ms ease;
      }
      .lh-root:not(.mounted) .lh-state-minimized .lh-voice-label-text {
        font-size: 14px;
        letter-spacing: 0.01em;
      }
      .lh-voice-label-subtext {
        font-size: 10px;
        font-weight: 700;
        line-height: 1.25;
        color: var(--lh-secondary-muted-text);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        margin-top: 0px;
        white-space: nowrap;
      }
      .lh-root:not(.mounted) .lh-state-minimized .lh-voice-label-subtext {
        font-size: 10px;
      }
      .lh-persona-pill:hover .lh-voice-label-text {
        color: var(--lh-primary);
      }
      .lh-whatsapp-btn {
        width: 48px;
        height: 48px;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: #25D366;
        background: var(--lh-secondary);
        border: 1px solid var(--lh-secondary-border);
        box-shadow: 0 24px 60px rgba(0,0,0,0.58);
        transition: background 180ms ease, border-color 180ms ease, border-width 180ms ease, transform 180ms ease;
        text-decoration: none;
      }
      .lh-whatsapp-btn:hover,
      .lh-whatsapp-btn:focus-visible {
        background:
          radial-gradient(circle at 50% 50%, var(--lh-secondary) 0 36%, rgba(30,163,83,0.12) 48%, rgba(14,90,46,0.2) 62%, rgba(7,36,19,0.26) 74%, rgba(7,36,19,0) 84%),
          var(--lh-secondary);
        border-width: 2px;
        border-color: rgba(30,163,83,0.3);
        transform: translateY(-1px);
      }
      .lh-whatsapp-btn svg {
        width: 26px;
        height: 26px;
        fill: currentColor;
        transition: transform 180ms ease;
      }
      .lh-whatsapp-btn:hover svg,
      .lh-whatsapp-btn:focus-visible svg {
        transform: scale(1.06);
      }
      .lh-choice-shell,
      .lh-incoming-pill,
      .lh-active-pill {
        display: flex;
        align-items: center;
        border-radius: 999px;
        max-width: 100%;
      }
      .lh-choice-shell {
        padding: 8px;
        border-color: rgba(255, 255, 255, 0.15);
      }
      .lh-choice-persona {
        display: flex;
        align-items: center;
        gap: 12px;
        padding-block: 0;
        padding-inline-start: 4px;
        padding-inline-end: 20px;
        border-inline-end: 1px solid rgba(255, 255, 255, 0.1);
        min-width: 0;
        flex-shrink: 1;
      }
      .lh-root[dir="rtl"] .lh-choice-persona,
      .lh-root[dir="rtl"] .lh-incoming-persona,
      .lh-root[dir="rtl"] .lh-active-persona {
        padding-inline-start: 16px;
        padding-inline-end: 10px;
      }
      .lh-choice-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 0 16px;
        flex-shrink: 0;
      }
      .lh-root[dir="rtl"] .lh-choice-actions,
      .lh-root[dir="rtl"] .lh-incoming-actions,
      .lh-root[dir="rtl"] .lh-active-controls {
        padding-inline-start: 10px;
        padding-inline-end: 12px;
      }
      .lh-choice-call-btn,
      .lh-incoming-accept-btn {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        height: 40px;
        border: 0;
        border-radius: 999px;
        background: var(--lh-primary);
        color: var(--lh-primary-text);
        padding: 0 20px;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        cursor: pointer;
        transition: all 0.2s;
        box-shadow: 0 10px 15px -3px var(--lh-primary-soft-bg-strong);
      }
      .lh-choice-call-btn {
        padding: 0 20px;
      }
      .lh-incoming-accept-btn {
        background: var(--lh-success);
        padding: 0 16px;
        letter-spacing: 0.06em;
        color: #ffffff;
        box-shadow: 0 10px 20px var(--lh-success-soft-bg);
      }
      .lh-choice-call-btn:hover {
        background: var(--lh-primary-hover);
        transform: translateY(-1px);
      }
      .lh-incoming-accept-btn:hover {
        background: var(--lh-success-hover);
        transform: translateY(-1px);
      }
      .lh-choice-call-btn.loading::after {
        content: '';
        width: 12px;
        height: 12px;
        border: 2px solid var(--lh-primary-muted-text);
        border-top-color: var(--lh-primary-text);
        border-radius: 999px;
        animation: lh-spin 0.8s linear infinite;
      }
      .lh-choice-call-btn .lh-choice-call-icon,
      .lh-incoming-accept-btn .lh-choice-call-icon {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
      }
      .lh-choice-chat-btn,
      .lh-choice-close-btn,
      .lh-incoming-message-btn,
      .lh-active-control-btn,
      .lh-answer-close,
      .lh-chat-close {
        width: 40px;
        height: 40px;
        border: 0;
        border-radius: 999px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background 180ms ease, color 180ms ease, transform 180ms ease;
      }
      .lh-choice-chat-btn,
      .lh-incoming-message-btn,
      .lh-active-control-btn {
        background: var(--lh-secondary-soft-bg);
        color: var(--lh-utility-text);
        border: 1px solid var(--lh-secondary-border);
      }
      .lh-chat-close {
        background: var(--lh-expanded-close-bg);
        color: var(--lh-expanded-close-icon);
        border: none;
        position: relative;
        z-index: 1;
      }
      .lh-choice-chat-btn {
        width: 36px;
        height: 36px;
      }
      .lh-choice-chat-btn:hover,
      .lh-incoming-message-btn:hover,
      .lh-active-control-btn:hover {
        background: var(--lh-secondary-soft-bg-strong);
        color: var(--lh-secondary-text);
      }
      .lh-chat-close:hover {
        background: var(--lh-expanded-close-bg-hover);
        color: var(--lh-expanded-close-icon);
      }
      .lh-choice-chat-btn.cancel {
        color: #ffffff;
      }
      .lh-choice-chat-btn.cancel .lh-choice-chat-icon { display: none; }
      .lh-choice-chat-btn.cancel .lh-choice-cancel-icon { display: block; }
      .lh-choice-chat-icon,
      .lh-choice-close-icon,
      .lh-choice-cancel-icon,
      .lh-active-control-btn svg,
      .lh-chat-close svg,
      .lh-answer-close svg {
        width: 16px;
        height: 16px;
      }
      .lh-choice-call-icon,
      .lh-choice-chat-icon,
      .lh-incoming-message-icon,
      .lh-send-icon {
        display: inline-block;
        flex-shrink: 0;
      }
      .lh-choice-call-icon {
        fill: none;
        stroke: currentColor;
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .lh-choice-chat-icon,
      .lh-incoming-message-icon {
        width: 18px;
        height: 18px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2.1;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .lh-send-icon {
        width: 14px;
        height: 14px;
        fill: none;
        stroke: var(--lh-primary-text);
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .lh-chat-close svg,
      .lh-answer-close svg,
      .lh-nudge-close svg {
        opacity: 0.92;
      }
      .lh-chat-close svg {
        stroke: var(--lh-expanded-close-icon);
        color: var(--lh-expanded-close-icon);
      }
      .lh-answer-close svg,
      .lh-nudge-close svg {
        stroke: var(--lh-secondary-text);
        color: var(--lh-secondary-text);
      }
      .lh-choice-cancel-icon {
        display: none;
      }
      .lh-choice-close-btn {
        background: transparent;
        color: var(--lh-secondary-muted-text);
        width: 40px;
        min-width: 40px;
        height: 40px;
        padding: 0;
        margin-inline-end: 0;
        flex-shrink: 0;
      }
      .lh-choice-close-btn.pending-cancel {
        background: var(--lh-secondary-soft-bg-strong);
        color: var(--lh-secondary-text);
      }
      .lh-incoming-pill {
        padding: 8px;
        animation: lh-slide-right 0.34s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        border-color: rgba(255, 255, 255, 0.15);
        box-shadow: 0 25px 60px rgba(0,0,0,0.8);
      }
      .lh-incoming-persona,
      .lh-active-persona {
        display: flex;
        align-items: center;
        gap: 12px;
        padding-block: 0;
        padding-inline-start: 4px;
        padding-inline-end: 20px;
        border-inline-end: 1px solid var(--lh-secondary-soft-bg);
        min-width: 0;
        flex: 1 1 auto;
      }
      .lh-incoming-status,
      .lh-active-status {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .lh-persona-name {
        font-family: var(--lh-font-primary);
        font-size: 14px;
        font-weight: 700;
        color: var(--lh-secondary-text);
        line-height: 1.15;
        letter-spacing: 0.01em;
        white-space: nowrap;
      }
      .lh-persona-meta {
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        margin-top: 2px;
        white-space: nowrap;
      }
      .lh-persona-meta.incoming {
        color: var(--lh-primary);
        letter-spacing: 0.1em;
        animation: lh-pulse-text 1.8s ease-in-out infinite;
      }
      @keyframes lh-pulse-text {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.6; }
      }
      .lh-persona-meta.connected {
        color: var(--lh-success);
        letter-spacing: 0.14em;
      }
      .lh-avatar-ping {
        position: absolute;
        inset: -4px;
        border-radius: 999px;
        background: rgba(249,117,24,0.2);
        z-index: 0;
        animation: lh-ping 1.8s cubic-bezier(0,0,0.2,1) infinite;
      }
      @keyframes lh-ping {
        75%, 100% { transform: scale(1.2); opacity: 0; }
      }
      .lh-incoming-actions,
      .lh-active-controls {
        display: flex;
        align-items: center;
        gap: 12px;
        padding-inline-start: 12px;
        padding-inline-end: 0;
      }
      .lh-state-active-wrapper {
        flex-direction: column;
        align-items: flex-end;
        gap: 12px;
      }
      .lh-root.center-layout .lh-state-active-wrapper {
        align-items: center;
      }
      .lh-answer {
        position: relative;
        width: 320px;
        border-radius: 20px;
        border: 1px solid var(--lh-secondary-border);
        background: var(--lh-secondary);
        box-shadow: 0 30px 70px rgba(0, 0, 0, 0.8);
        backdrop-filter: blur(20px);
        overflow: hidden;
        animation: lh-slide-up 0.35s cubic-bezier(0.2, 0.8, 0.2, 1) both;
      }
      .lh-answer-restore {
        display: none;
        align-items: center;
        gap: 8px;
        align-self: flex-end;
        border: 1px solid var(--lh-secondary-border);
        border-radius: var(--lh-radius-pill);
        background: color-mix(in srgb, var(--lh-secondary) 92%, transparent);
        color: var(--lh-secondary-text);
        padding: 10px 14px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.01em;
        cursor: pointer;
        box-shadow: 0 18px 36px rgba(0, 0, 0, 0.28);
        animation: lh-slide-up 0.24s cubic-bezier(0.2, 0.8, 0.2, 1) both;
      }
      .lh-answer-restore:hover {
        background: var(--lh-secondary-soft-bg);
      }
      .lh-answer-restore-icon {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
      }
      .lh-answer-restore-inline {
        padding: 0;
      }
      .lh-answer-restore-inline span {
        display: none;
      }
      .lh-answer-close {
        position: absolute;
        top: 12px;
        inset-inline-end: 12px;
        background: var(--lh-secondary-soft-bg);
        color: var(--lh-secondary-text);
        z-index: 2;
        border: 1px solid var(--lh-secondary-border);
      }
      .lh-answer-close:hover {
        color: var(--lh-secondary-text);
        background: var(--lh-secondary-soft-bg-strong);
      }
      .lh-answer-header {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 18px 20px 0;
      }
      .lh-answer-header-dot {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: var(--lh-link);
        flex-shrink: 0;
      }
      .lh-answer-eyebrow {
        font-size: 9px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.18em;
        color: var(--lh-secondary-subtle-text);
      }
      .lh-answer-body {
        max-height: 280px;
        overflow-y: auto;
        padding: 20px;
        font-size: 16px;
        font-weight: 300;
        line-height: 1.625;
        color: var(--lh-secondary-text);
        word-break: break-word;
      }
      .lh-answer-body-content.has-floating-close::before {
        content: '';
        float: inline-end;
        width: 40px;
        height: 40px;
        margin-block-start: -8px;
        margin-block-end: 8px;
        margin-inline-start: 12px;
        margin-inline-end: -8px;
      }
      .lh-answer-body-content {
        min-height: 0;
      }
      .lh-lead-capture {
        padding: 12px 20px 14px;
      }
      .lh-lead-capture-inline {
        padding: 0 18px 18px;
        border-top: 1px solid color-mix(in srgb, var(--lh-expanded-chat-window-border) 82%, transparent);
        background: linear-gradient(180deg, rgba(255,255,255,0) 0%, color-mix(in srgb, var(--lh-expanded-chat-window-bg) 96%, var(--lh-secondary-soft-bg) 4%) 22%);
      }
      .lh-lead-capture-inline .lh-lead-card {
        margin-top: 14px;
      }
      .lh-lead-copy {
        margin: 0;
        font-size: 13px;
        line-height: 1.4;
        font-weight: 500;
        color: var(--lh-secondary-text);
      }
      .lh-lead-fields {
        display: flex;
        gap: 8px;
        align-items: center;
        flex-wrap: nowrap;
        margin-top: 10px;
      }
      .lh-lead-field {
        display: block;
        flex: 1 1 auto;
        min-width: 0;
      }
      .lh-lead-input {
        width: 100%;
        box-sizing: border-box;
        border: 1px solid var(--lh-secondary-border);
        border-radius: var(--lh-radius-pill);
        background: var(--lh-secondary-soft-bg-strong);
        color: var(--lh-secondary-text);
        -webkit-text-fill-color: var(--lh-secondary-text);
        padding: 10px 14px;
        font-size: 13px;
        outline: none;
        caret-color: var(--lh-secondary-text);
      }
      .lh-lead-input::placeholder {
        color: var(--lh-secondary-subtle-text);
      }
      .lh-lead-input:focus {
        border-color: var(--lh-primary);
        box-shadow: 0 0 0 3px var(--lh-primary-focus-ring);
      }
      .lh-lead-error {
        display: none;
        font-size: 12px;
        color: #fca5a5;
      }
      .lh-lead-thanks {
        display: none;
        align-items: center;
        gap: 8px;
        margin-top: 2px;
        padding: 10px 12px;
        border-radius: var(--lh-radius-pill);
        background: rgba(34, 197, 94, 0.12);
        border: 1px solid rgba(34, 197, 94, 0.2);
        color: var(--lh-secondary-text);
        font-size: 12px;
        line-height: 1.35;
      }
      .lh-lead-thanks-dot {
        width: 8px;
        height: 8px;
        border-radius: 999px;
        background: #22c55e;
        box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.14);
        flex-shrink: 0;
      }
      .lh-root .lh-lead-submit {
        border: 1px solid var(--lh-primary-text-soft-bg);
        border-radius: var(--lh-radius-pill);
        background: var(--lh-primary);
        color: var(--lh-expanded-user-bubble-text);
        box-shadow: 0 1px 3px rgba(0,0,0,0.08);
        padding: 10px 16px;
        min-width: 72px;
        min-height: 38px;
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        align-self: center;
        cursor: pointer;
        transition: transform 180ms ease, opacity 180ms ease;
        white-space: nowrap;
      }
      .lh-root .lh-lead-submit:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
      .lh-answer-body-content > :first-child {
        margin-top: 0;
      }
      .lh-answer-body-content > :last-child {
        margin-bottom: 0;
      }
      .lh-answer-body p,
      .lh-answer-body ul,
      .lh-answer-body ol,
      .lh-answer-body pre,
      .lh-answer-body blockquote {
        margin: 0 0 10px;
      }
      .lh-answer-body ul,
      .lh-answer-body ol {
        padding-inline-start: 20px;
      }
      .lh-answer-body li {
        margin: 4px 0;
      }
      .lh-answer-body h1,
      .lh-answer-body h2,
      .lh-answer-body h3,
      .lh-answer-body h4 {
        margin: 0 0 12px;
        font-family: var(--lh-font-primary);
        font-weight: 700;
        line-height: 1.2;
        letter-spacing: -0.02em;
        color: var(--lh-secondary-text);
      }
      .lh-answer-body h1 { font-size: 28px; }
      .lh-answer-body h2 { font-size: 24px; }
      .lh-answer-body h3 { font-size: 20px; }
      .lh-answer-body h4 { font-size: 18px; }
      .lh-answer-body strong {
        font-weight: 600;
        color: var(--lh-secondary-text);
      }
      .lh-answer-body pre {
        overflow-x: auto;
        padding: 10px 12px;
        border-radius: 10px;
        background: var(--lh-secondary-code-bg);
        color: var(--lh-secondary-text);
        border: 1px solid var(--lh-secondary-border);
      }
      .lh-answer-body code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        background: var(--lh-secondary-soft-bg-strong);
        border-radius: 6px;
        padding: 1px 4px;
        font-size: 12px;
      }
      .lh-answer-body pre code {
        background: transparent;
        padding: 0;
        color: inherit;
      }
      .lh-answer-body blockquote {
        padding-inline-start: 12px;
        border-inline-start: 3px solid var(--lh-secondary-border-strong);
        color: var(--lh-secondary-muted-text);
      }
      .lh-answer-body a { color: var(--lh-link); }
      .lh-answer-body img,
      .lh-chat-bubble.assistant img {
        display: block;
        width: auto;
        max-width: 100%;
        max-height: 180px;
        height: auto;
        margin: 12px 0;
        border-radius: 14px;
        border: 1px solid var(--lh-secondary-border);
        background: transparent;
        object-fit: contain;
      }
      @keyframes lh-spin {
        to { transform: rotate(360deg); }
      }
      .lh-icon-wrap {
        position: relative;
        width: 24px;
        height: 24px;
      }
      .lh-mic-icon,
      .lh-red-dot-wrap {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .lh-mic-icon {
        border-radius: 9999px;
      }
      .lh-mic-icon svg {
        width: 18px;
        height: 18px;
        fill: var(--lh-secondary-text);
      }
      .lh-red-dot-wrap { opacity: 0; transform: scale(0.4); transition: opacity 180ms ease, transform 180ms ease; }
      .lh-red-dot-wrap.visible { opacity: 1; transform: scale(1); }
      .lh-mic-icon.hidden { opacity: 0; transform: scale(0.4); }
      .lh-red-dot {
        width: 12px; height: 12px;
        background: #ef4444;
        border-radius: 9999px;
      }
      .lh-red-dot-ping {
        position: absolute;
        inset: 0;
        border-radius: 9999px;
        border: 2px solid rgba(239,68,68,0.5);
        animation: lh-subtle-ping 1.5s cubic-bezier(0,0,0.2,1) infinite;
      }
      @keyframes lh-subtle-ping {
        0% { transform: scale(1); opacity: 0.75; }
        75%,100% { transform: scale(1.8); opacity: 0; }
      }
      @keyframes lh-word-enter {
        0% { opacity: 0; transform: translateY(15px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes lh-word-exit {
        0% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-15px); }
      }

      .lh-transcript {
        position: relative;
        display: flex;
        align-items: center;
        white-space: nowrap;
        transition: opacity 240ms ease, transform 240ms ease;
        pointer-events: none;
        opacity: 0;
        transform: translateX(8px);
      }
      .lh-transcript.visible { opacity: 1; transform: translateX(0); }

      /* Word block styling - matching Obsidian */
      .lh-word-block {
        position: absolute;
        inset-inline-start: 0;
        display: flex;
        align-items: center;
        font-size: 11px;
        color: rgba(255,255,255,0.72);
        letter-spacing: -0.02em;
        font-weight: 500;
        white-space: nowrap;
        animation: lh-word-enter 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .lh-word-block.exiting {
        animation: lh-word-exit 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }

      .lh-listening-group {
        display: none;
        align-items: center;
        gap: 3px;
      }
      .lh-listening-group.visible { display: flex; }
      .lh-voice-send-cancel {
        display: none;
        width: 34px;
        height: 34px;
        border: 0;
        border-radius: 999px;
        background: rgba(255,255,255,0.08);
        color: #ffffff;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .lh-voice-send-cancel.visible {
        display: inline-flex;
      }
      .lh-voice-send-cancel svg {
        width: 14px;
        height: 14px;
      }
      .lh-wave-bar {
        width: 2.5px;
        border-radius: 9999px;
        animation: lh-wave-bar 0.8s ease-in-out infinite;
      }
      @keyframes lh-wave-bar {
        0%,100% { transform: scaleY(0.4); }
        50% { transform: scaleY(1); }
      }
      .lh-nudge {
        position: absolute;
        inset-inline-end: 0;
        bottom: calc(100% + 16px);
        width: 280px;
        padding: 16px;
        background: var(--lh-secondary);
        border: 1px solid var(--lh-secondary-border);
        border-radius: 16px;
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        flex-direction: column;
        animation: lh-slide-up 0.4s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        cursor: pointer;
        transition: all 0.2s;
      }
      .lh-nudge:hover {
        border-color: var(--lh-secondary-border-strong);
      }
      .lh-nudge-content {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding-inline-end: 12px;
      }
      .lh-nudge-avatar {
        width: 24px;
        height: 24px;
        border-radius: 999px;
        object-fit: cover;
      }
      .lh-nudge-copy {
        flex: 1;
      }
      .lh-nudge-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 4px;
      }
      .lh-nudge-name {
        font-size: 10px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.16em;
        color: var(--lh-primary);
      }
      .lh-nudge-close {
        position: absolute;
        top: -8px;
        inset-inline-end: -8px;
        width: 24px;
        height: 24px;
        border-radius: 999px;
        border: 1px solid var(--lh-secondary-border);
        background: var(--lh-secondary);
        color: var(--lh-secondary-text);
        padding: 0;
        cursor: pointer;
        z-index: 20;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 10px 15px -3px rgba(0,0,0,0.3);
        transition: color 180ms ease, border-color 180ms ease;
      }
      .lh-nudge-close:hover {
        color: var(--lh-secondary-text);
        border-color: var(--lh-secondary-border-strong);
      }
      .lh-nudge-close svg {
        width: 10px;
        height: 10px;
      }
      .lh-nudge-text {
        margin: 0;
        font-size: 11px;
        line-height: 1.55;
        color: var(--lh-secondary-text);
        letter-spacing: -0.005em;
      }
      .lh-chat-window {
        width: min(92vw, 414px);
        height: min(86vh, 728px);
        background: var(--lh-expanded-chat-window-bg);
        border: 1px solid var(--lh-expanded-chat-window-border);
        border-radius: 30px;
        color: var(--lh-secondary-text);
        box-shadow:
          0 0 0 1px rgba(0,0,0,.06),
          0 4px 12px rgba(0,0,0,.06),
          0 16px 40px rgba(0,0,0,.10),
          0 40px 80px rgba(0,0,0,.08);
        flex-direction: column;
        overflow: hidden;
        pointer-events: auto;
        animation: lh-slide-up 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        margin-bottom: 10px;
      }
      .lh-chat-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 20px 20px 18px;
        background: var(--lh-expanded-header-bg);
        flex-shrink: 0;
        position: relative;
      }
      .lh-chat-header::after {
        content: "";
        position: absolute;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
        pointer-events: none;
        opacity: .6;
      }
      .lh-chat-header-persona {
        display: flex;
        align-items: center;
        gap: 12px;
        position: relative;
        z-index: 1;
      }
      .lh-chat-header-avatar-wrap {
        width: 44px;
        height: 44px;
      }
      .lh-chat-header-avatar {
        width: 44px;
        height: 44px;
        border-radius: 999px;
        object-fit: cover;
        border: 2px solid var(--lh-expanded-header-muted-text);
        display: block;
      }
      .lh-chat-header-name {
        font-family: var(--lh-font-primary);
        font-size: 15px;
        font-weight: 650;
        color: var(--lh-expanded-header-text);
        letter-spacing: -0.02em;
        line-height: 1.2;
      }
      .lh-chat-header-meta {
        display: flex;
        align-items: center;
        gap: 0;
        margin-top: 3px;
      }
      .lh-chat-header-status {
        font-size: 12px;
        color: var(--lh-expanded-header-muted-text);
        letter-spacing: .01em;
      }
      .lh-chat-messages {
        flex: 1;
        overflow-y: auto;
        padding: 22px 18px;
        display: flex;
        flex-direction: column;
        gap: 16px;
        scroll-behavior: smooth;
      }
      .lh-chat-messages::-webkit-scrollbar {
        width: 3px;
      }
      .lh-chat-messages::-webkit-scrollbar-track {
        background: transparent;
      }
      .lh-chat-messages::-webkit-scrollbar-thumb {
        background: var(--lh-secondary-border);
        border-radius: 10px;
      }
      .lh-chat-row {
        display: flex;
        gap: 8px;
        align-items: flex-end;
      }
      .lh-chat-row.assistant {
        flex-direction: row;
        align-items: flex-end;
        min-width: 0;
      }
      .lh-chat-row.user {
        flex-direction: column;
        align-items: flex-end;
        gap: 3px;
      }
      .lh-chat-row.navigate {
        justify-content: center;
        margin: 2px 0 0;
      }
      .lh-chat-navigate-chip {
        max-width: min(100%, 260px);
        min-width: 0;
        font-size: 11px;
        color: var(--lh-secondary-subtle-text);
        background: color-mix(in srgb, var(--lh-secondary-soft-bg) 88%, transparent);
        border: 1px solid var(--lh-secondary-border);
        border-radius: 999px;
        padding: 4px 10px;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
      }
      .lh-chat-navigate-icon-wrap {
        width: 14px;
        height: 14px;
        color: var(--lh-primary);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        opacity: 0.78;
      }
      .lh-chat-navigate-icon {
        width: 12px;
        height: 12px;
      }
      .lh-chat-navigate-label {
        font-size: 10px;
        line-height: 1;
        font-weight: 600;
        letter-spacing: 0.01em;
        color: var(--lh-secondary-subtle-text);
      }
      .lh-chat-navigate-target {
        max-width: 170px;
        min-width: 0;
        font-size: 11px;
        line-height: 1.1;
        font-weight: 600;
        color: var(--lh-secondary-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lh-chat-avatar-img {
        width: 28px;
        height: 28px;
        border-radius: 999px;
        object-fit: cover;
        flex-shrink: 0;
        margin-bottom: 2px;
        border: 1.5px solid var(--lh-secondary-border);
      }
      .lh-chat-read-receipt {
        font-size: 11px;
        color: var(--lh-secondary-subtle-text);
        font-weight: 500;
        letter-spacing: 0.02em;
        padding-inline-end: 4px;
        display: flex;
        align-items: center;
        gap: 3px;
      }
      .lh-receipt-check {
        width: 14px;
        height: 14px;
        stroke: var(--lh-primary);
        fill: none;
        stroke-width: 2.5;
        opacity: .7;
      }
      .lh-chat-avatar {
        width: 32px;
        height: 32px;
        border-radius: 999px;
        background: var(--lh-primary);
        color: var(--lh-primary-text);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 10px;
        font-weight: 700;
        flex-shrink: 0;
      }
      .lh-chat-bubble {
        max-width: 95%;
        padding: 11px 15px;
        font-size: 16px;
        line-height: 1.6;
        border-radius: 20px;
        letter-spacing: -0.01em;
      }
      .lh-chat-bubble.assistant {
        background: var(--lh-expanded-assistant-bubble-bg);
        border: 1px solid var(--lh-expanded-assistant-bubble-border);
        color: var(--lh-expanded-assistant-bubble-text);
        padding: 11px 15px;
        border-radius: 20px;
        border-bottom-left-radius: 5px;
        flex: 1 1 auto;
        max-width: calc(100% - 36px);
        min-width: 0;
        overflow: hidden;
      }
      .lh-chat-bubble.assistant a {
        color: var(--lh-expanded-assistant-link);
      }
      .lh-chat-bubble.assistant img {
        margin: 10px 0;
      }
      .lh-chat-bubble.assistant > :first-child {
        margin-top: 0;
      }
      .lh-chat-bubble.assistant > :last-child {
        margin-bottom: 0;
      }
      .lh-chat-bubble.assistant h1 {
        margin: 0 0 0.45em;
        font-size: 18px;
        line-height: 1.15;
        letter-spacing: -0.03em;
      }
      .lh-chat-bubble.assistant p,
      .lh-chat-bubble.assistant ul,
      .lh-chat-bubble.assistant ol,
      .lh-chat-bubble.assistant pre,
      .lh-chat-bubble.assistant blockquote {
        margin: 0 0 0.6em;
      }
      .lh-chat-bubble.user {
        background: var(--lh-expanded-user-bubble-bg);
        border: 1px solid var(--lh-expanded-user-bubble-border);
        color: var(--lh-expanded-user-bubble-text);
        padding: 11px 15px;
        border-radius: 20px;
        border-bottom-right-radius: 5px;
        align-self: flex-end;
      }
      .lh-root[dir="rtl"] .lh-chat-bubble.assistant {
        border-bottom-left-radius: 20px;
        border-bottom-right-radius: 5px;
      }
      .lh-root[dir="rtl"] .lh-chat-bubble.user {
        border-bottom-right-radius: 20px;
        border-bottom-left-radius: 5px;
      }
      .lh-root[dir="rtl"] .lh-send-icon {
        transform: scaleX(-1);
      }
      .lh-chat-thinking-shell {
        min-width: 0;
        max-width: none;
        padding: 11px 12px;
        border-radius: 20px;
        border-bottom-left-radius: 6px;
        border: 1px solid var(--lh-secondary-border);
        background: var(--lh-secondary-soft-bg);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        position: relative;
      }
      .lh-chat-thinking-dots {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .lh-chat-thinking-dot {
        width: 5px;
        height: 5px;
        border-radius: 999px;
        background: color-mix(in srgb, var(--lh-primary) 68%, var(--lh-secondary-subtle-text) 32%);
        opacity: 0.34;
        animation: lh-chat-thinking-dots 1.1s ease-in-out infinite;
      }
      .lh-chat-thinking-dot.dot-b {
        animation-delay: 0.12s;
      }
      .lh-chat-thinking-dot.dot-c {
        animation-delay: 0.24s;
      }
      @keyframes lh-chat-thinking-dots {
        0%, 80%, 100% { transform: translateY(0) scale(0.92); opacity: 0.28; }
        40% { transform: translateY(-2px) scale(1); opacity: 1; }
      }
      .lh-followup-group {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-start;
        gap: 6px 8px;
        padding-inline-start: 36px;
        margin-top: -1px;
        max-width: calc(100% - 36px);
      }
      .lh-followup-label {
        display: inline-flex;
        align-items: center;
        height: 22px;
        color: var(--lh-secondary-subtle-text);
        font-size: 10px;
        line-height: 1;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        white-space: nowrap;
      }
      .lh-followup-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        flex: 1 1 auto;
        min-width: 0;
        max-width: 100%;
      }
      .lh-followup-chip {
        border: 1px solid var(--lh-secondary-border);
        background: var(--lh-secondary-soft-bg);
        color: var(--lh-secondary-text);
        border-radius: 12px;
        padding: 6px 10px;
        font-size: 10px;
        line-height: 1.2;
        letter-spacing: -0.01em;
        cursor: pointer;
        transition: border-color 160ms ease, background 160ms ease, transform 160ms ease;
        flex: 0 1 auto;
        white-space: normal;
        max-width: 100%;
        overflow-wrap: break-word;
        word-break: normal;
        text-align: start;
      }
      .lh-followup-chip:hover {
        background: var(--lh-secondary-soft-bg);
        border-color: var(--lh-secondary-border-strong);
        transform: translateY(-1px);
      }
      .lh-followup-chip:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
      .lh-root[dir="rtl"] .lh-followup-group {
        padding-inline-start: 0;
        padding-inline-end: 36px;
        justify-content: flex-end;
      }
      .lh-chat-input-wrap {
        padding: 10px 12px 14px;
        border-top: 1px solid var(--lh-expanded-composer-wrap-border);
        background: var(--lh-expanded-composer-wrap-bg);
        flex-shrink: 0;
      }
      .lh-chat-input-shell {
        display: flex;
        align-items: center;
        gap: 8px;
        background: var(--lh-expanded-input-shell-bg);
        border: 1px solid var(--lh-expanded-input-shell-border);
        border-radius: 16px;
        padding-block: 4px;
        padding-inline-start: 16px;
        padding-inline-end: 4px;
        transition: border-color .15s, background .15s;
      }
      .lh-chat-input-shell:focus-within {
        border-color: var(--lh-expanded-input-shell-focus-border);
        background: var(--lh-expanded-input-shell-focus-bg);
      }
      .lh-input {
        flex: 1;
        border: 0;
        background: transparent;
        color: var(--lh-expanded-input-text);
        -webkit-text-fill-color: var(--lh-expanded-input-text);
        font-size: 13px;
        min-width: 0;
        outline: none;
        letter-spacing: -0.005em;
        caret-color: var(--lh-expanded-input-text);
        text-align: start;
        unicode-bidi: plaintext;
      }
      .lh-input::placeholder {
        color: var(--lh-expanded-input-placeholder);
      }
      .lh-chat-send {
        width: 40px;
        height: 40px;
        border: none;
        border-radius: 12px;
        background: var(--lh-expanded-send-bg);
        color: var(--lh-expanded-send-text);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        box-shadow: 0 2px 8px var(--lh-expanded-send-shadow);
        transition: opacity .15s, transform .1s, box-shadow .15s;
      }
      .lh-chat-send:active {
        transform: scale(.92);
      }
      .lh-send-icon {
        width: 16px;
        height: 16px;
        stroke: var(--lh-expanded-send-text);
        fill: none;
        stroke-width: 2.2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .lh-chat-send.loading .lh-send-icon {
        display: none;
      }
      .lh-chat-send.loading::after {
        content: '';
        width: 14px;
        height: 14px;
        border: 2px solid color-mix(in srgb, var(--lh-expanded-send-text) 42%, transparent);
        border-top-color: var(--lh-expanded-send-text);
        border-radius: 999px;
        animation: lh-spin 0.8s linear infinite;
      }
      .lh-chat-send:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .lh-active-pill {
        padding: 12px;
        background: var(--lh-secondary);
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        border: 1px solid var(--lh-secondary-border);
        border-radius: 999px;
        display: flex;
        align-items: center;
      }
      .lh-active-pill .lh-avatar {
        box-shadow: 0 0 0 2px var(--lh-primary);
      }
      .lh-active-waves {
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 0 20px;
      }
      .lh-active-waves.hidden {
        display: none;
      }
      .lh-active-wave {
        width: 4px;
        border-radius: 9999px;
        background: var(--lh-primary);
        animation: lh-wave-bar 0.8s ease-in-out infinite;
      }
      .lh-active-thinking {
        display: none;
        align-items: center;
        padding: 0 20px;
      }
      .lh-active-thinking.visible {
        display: flex;
      }
      .lh-active-thinking-loader {
        width: 16px;
        height: 16px;
        border: 2px solid var(--lh-secondary-border-strong);
        border-top-color: var(--lh-primary);
        border-radius: 999px;
        animation: lh-spin 0.8s linear infinite;
      }
      .lh-powered-by {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;
        padding: 0 20px 16px;
        font-size: 10px;
        color: var(--lh-secondary-subtle-text);
        letter-spacing: 0.01em;
      }
      .lh-powered-by img {
        height: 11px;
        width: auto;
        opacity: 0.7;
      }
      .lh-chat-header-status-dot {
        width: 14px;
        height: 14px;
        border-width: 2px;
        inset-inline-end: 0;
        bottom: 0;
        background: var(--lh-success);
        border-color: var(--lh-expanded-header-bg);
      }
      @media (max-width: 640px) {
        .lh-root {
          right: 16px;
          left: auto;
          bottom: 16px;
          width: auto;
          max-width: calc(100vw - 32px);
        }
        .lh-root.side-left {
          left: 16px;
          right: auto;
        }
        .lh-root.center-layout {
          left: 50%;
          right: auto;
          bottom: 16px;
          width: min(92vw, 414px);
          max-width: min(92vw, 414px);
        }
        .lh-root:not(.mounted).dock-choice,
        .lh-root:not(.mounted).dock-incoming,
        .lh-root:not(.mounted).dock-active {
          left: 50%;
          right: auto;
          align-items: center;
          transform: translateX(-50%);
          animation: none;
        }
        .lh-root:not(.mounted).dock-active .lh-widget-bar.active-scale {
          transform-origin: bottom center;
        }
        .lh-choice-shell,
        .lh-incoming-pill,
        .lh-active-pill {
          max-width: calc(100vw - 32px);
        }
        .lh-choice-persona,
        .lh-incoming-persona,
        .lh-active-persona {
          gap: 10px;
          padding-inline-end: 14px;
        }
        .lh-choice-persona {
          flex: 1 1 auto;
          gap: 8px;
          padding-inline-end: 8px;
        }
        .lh-choice-persona .lh-voice-label {
          max-width: 88px;
        }
        .lh-choice-persona .lh-voice-label-text {
          font-size: 11px !important;
          line-height: 1.1;
          max-width: 88px;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .lh-choice-persona .lh-voice-label-subtext {
          font-size: 8px !important;
          letter-spacing: 0.06em !important;
          line-height: 1.1;
          max-width: 88px;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .lh-choice-chat-btn {
          width: 34px;
          min-width: 34px;
          height: 34px;
        }
        .lh-choice-chat-btn .lh-choice-chat-icon,
        .lh-choice-chat-btn .lh-choice-cancel-icon {
          width: 15px;
          height: 15px;
        }
        .lh-state-choice.has-answer-restore .lh-choice-persona {
          flex: 0 0 auto;
          border-inline-end: 0;
          padding-inline-end: 0;
        }
        .lh-state-choice.has-answer-restore .lh-choice-persona .lh-voice-label {
          display: none;
        }
        .lh-state-choice.has-answer-restore .lh-choice-persona .lh-answer-restore-inline {
          width: 34px;
          min-width: 34px;
          height: 34px;
        }
        .lh-choice-actions,
        .lh-incoming-actions,
        .lh-active-controls {
          gap: 8px;
          padding-inline-start: 14px;
          padding-inline-end: 8px;
        }
        .lh-incoming-actions {
          padding-inline-start: 8px;
        }
        .lh-active-controls {
          padding-inline-end: 0;
        }
        .lh-incoming-persona,
        .lh-active-persona {
          border-inline-end: 0;
          padding-inline-end: 6px;
        }
        .lh-incoming-persona {
          gap: 8px;
          flex: 1 1 auto;
          min-width: 0;
        }
        .lh-incoming-persona .lh-persona-name,
        .lh-active-persona .lh-persona-name {
          font-size: 12px;
          line-height: 1.05;
          max-width: 86px;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .lh-incoming-persona .lh-persona-meta,
        .lh-active-persona .lh-persona-meta {
          font-size: 8px;
          letter-spacing: 0.06em;
          line-height: 1.05;
          max-width: 86px;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .lh-choice-call-btn,
        .lh-incoming-accept-btn {
          padding: 0 14px;
          font-size: 11px;
          letter-spacing: 0.05em;
        }
        .lh-incoming-accept-btn {
          height: 34px;
          padding: 0 10px;
          gap: 5px;
          font-size: 10px;
        }
        .lh-incoming-accept-btn .lh-choice-call-icon {
          width: 13px;
          height: 13px;
        }
        .lh-choice-close-btn {
          width: 40px;
          min-width: 40px;
          height: 40px;
          padding: 0;
        }
        .lh-answer {
          width: min(92vw, 360px);
        }
        .lh-chat-window {
          width: min(92vw, 414px);
          height: min(84vh, 728px);
        }
      }
    `;
      const root = document.createElement("div");
      root.className = "lh-root";
      root.setAttribute("dir", config.textDirection === "rtl" ? "rtl" : "ltr");
      const CALL_ACTION_ICON_SVG = '<svg class="lh-choice-call-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 1.97 1.64l.57 3a2 2 0 0 1-.5 1.73l-1.27 1.27a16 16 0 0 0 6.5 6.5l1.27-1.27a2 2 0 0 1 1.73-.5l3 .57A2 2 0 0 1 22 16.92z"></path></svg>';
      const CHOICE_CHAT_ACTION_ICON_SVG = CHAT_ACTION_ICON_SVG;
      const INCOMING_MESSAGE_ACTION_ICON_SVG = MESSAGE_ACTION_ICON_SVG;
      const nudge = document.createElement("div");
      nudge.className = "lh-nudge";
      nudge.innerHTML = '<button type="button" class="lh-nudge-close" aria-label="Dismiss assistant nudge"><svg fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="3"><path d="M6 18L18 6M6 6l12 12"/></svg></button><div class="lh-nudge-content" style="position:relative;z-index:10;"><p class="lh-nudge-text" style="font-size:14px;line-height:1.6;margin:0;"></p></div>';
      nudge.querySelector(".lh-nudge-text").textContent = TEMP_NUDGE_TEXT || "Hey there! I'm here to help. Do you have any questions?";
      const nudgeCloseBtn = nudge.querySelector(".lh-nudge-close");
      const chatWindow = document.createElement("div");
      chatWindow.className = "lh-chat-window";
      const chatHeader = document.createElement("div");
      chatHeader.className = "lh-chat-header";
      chatHeader.innerHTML = '<div class="lh-chat-header-persona"><div class="lh-avatar-wrap lh-chat-header-avatar-wrap"><img class="lh-chat-header-avatar" alt="" /><div class="lh-avatar-status-dot lh-chat-header-status-dot"></div></div><div><div class="lh-chat-header-name"></div><div class="lh-chat-header-meta"><div class="lh-chat-header-status">AI Assistant</div></div></div></div><button type="button" class="lh-chat-close" aria-label="Close chat"><svg style="width:14px;height:14px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg></button>';
      chatHeader.querySelector(".lh-chat-header-avatar").src = TEMP_PERSONA_AVATAR_URL;
      chatHeader.querySelector(".lh-chat-header-name").textContent = TEMP_PERSONA_NAME;
      const chatCloseBtn = chatHeader.querySelector(".lh-chat-close");
      const chatMessages = document.createElement("div");
      chatMessages.className = "lh-chat-messages";
      const answerCard = document.createElement("div");
      answerCard.className = "lh-answer";
      answerCard.style.display = "none";
      const answerCloseBtn = document.createElement("button");
      answerCloseBtn.type = "button";
      answerCloseBtn.className = "lh-answer-close";
      answerCloseBtn.setAttribute("aria-label", "Close answer");
      answerCloseBtn.innerHTML = ANSWER_CLOSE_ICON_SVG;
      const answerHeader = document.createElement("div");
      answerHeader.className = "lh-answer-header";
      answerHeader.style.display = "none";
      answerHeader.innerHTML = '<div class="lh-answer-header-dot"></div><div class="lh-answer-eyebrow">Contextual Action</div>';
      const answerEyebrow = answerHeader.querySelector(".lh-answer-eyebrow");
      const answerBody = document.createElement("div");
      answerBody.className = "lh-answer-body";
      const answerBodyContent = document.createElement("div");
      answerBodyContent.className = "lh-answer-body-content";
      answerBody.appendChild(answerBodyContent);
      const leadCapture = document.createElement("div");
      leadCapture.className = "lh-lead-capture";
      leadCapture.style.display = "none";
      const leadCard = document.createElement("div");
      leadCard.className = "lh-lead-card";
      const leadCopy = document.createElement("p");
      leadCopy.className = "lh-lead-copy";
      leadCopy.textContent = "Please leave your contact:";
      const leadFields = document.createElement("div");
      leadFields.className = "lh-lead-fields";
      const leadCaptureEmailWrap = document.createElement("label");
      leadCaptureEmailWrap.className = "lh-lead-field";
      const leadCaptureEmail = document.createElement("input");
      leadCaptureEmail.className = "lh-lead-input";
      leadCaptureEmail.type = "email";
      leadCaptureEmail.dir = "ltr";
      leadCaptureEmail.placeholder = "Email address";
      leadCaptureEmail.autocomplete = "email";
      leadCaptureEmailWrap.appendChild(leadCaptureEmail);
      const leadCapturePhoneWrap = document.createElement("label");
      leadCapturePhoneWrap.className = "lh-lead-field";
      const leadCapturePhone = document.createElement("input");
      leadCapturePhone.className = "lh-lead-input";
      leadCapturePhone.type = "tel";
      leadCapturePhone.dir = "ltr";
      leadCapturePhone.placeholder = "Phone number";
      leadCapturePhone.autocomplete = "tel";
      leadCapturePhoneWrap.appendChild(leadCapturePhone);
      leadFields.appendChild(leadCaptureEmailWrap);
      leadFields.appendChild(leadCapturePhoneWrap);
      const leadCaptureSubmit = document.createElement("button");
      leadCaptureSubmit.type = "button";
      leadCaptureSubmit.className = "lh-lead-submit";
      leadCaptureSubmit.textContent = "Send";
      leadFields.appendChild(leadCaptureSubmit);
      const leadCaptureError = document.createElement("div");
      leadCaptureError.className = "lh-lead-error";
      const leadCaptureThanks = document.createElement("div");
      leadCaptureThanks.className = "lh-lead-thanks";
      const leadCaptureThanksDot = document.createElement("div");
      leadCaptureThanksDot.className = "lh-lead-thanks-dot";
      const leadCaptureThanksText = document.createElement("div");
      leadCaptureThanksText.textContent = state.leadForm.submittedMessage;
      leadCaptureThanks.appendChild(leadCaptureThanksDot);
      leadCaptureThanks.appendChild(leadCaptureThanksText);
      leadCard.appendChild(leadCopy);
      leadCard.appendChild(leadFields);
      leadCard.appendChild(leadCaptureError);
      leadCard.appendChild(leadCaptureThanks);
      leadCapture.appendChild(leadCard);
      const poweredBy = document.createElement("div");
      poweredBy.className = "lh-powered-by";
      const poweredByLogo = document.createElement("img");
      poweredByLogo.alt = "LandingHero.AI";
      poweredByLogo.src = getLogoUrl(true);
      poweredBy.appendChild(document.createTextNode("Powered by "));
      poweredBy.appendChild(poweredByLogo);
      answerCard.appendChild(answerCloseBtn);
      answerCard.appendChild(answerHeader);
      answerCard.appendChild(answerBody);
      answerCard.appendChild(leadCapture);
      answerCard.appendChild(poweredBy);
      const answerRestoreBtn = document.createElement("button");
      answerRestoreBtn.type = "button";
      answerRestoreBtn.className = "lh-answer-restore";
      answerRestoreBtn.setAttribute("aria-label", "Restore answer");
      answerRestoreBtn.innerHTML = ANSWER_RESTORE_ICON_SVG + "<span>Show Answer</span>";
      const bar = document.createElement("div");
      bar.className = "lh-widget-bar";
      const stateMinimized = document.createElement("div");
      stateMinimized.className = "lh-state lh-state-minimized";
      const voicePanel = document.createElement("button");
      voicePanel.type = "button";
      voicePanel.className = "lh-persona-pill";
      const voiceAvatarWrap = document.createElement("div");
      voiceAvatarWrap.className = "lh-avatar-wrap";
      voiceAvatarWrap.style.width = "40px";
      voiceAvatarWrap.style.height = "40px";
      voiceAvatarWrap.style.position = "relative";
      const voiceAvatar = document.createElement("img");
      voiceAvatar.className = "lh-avatar";
      voiceAvatar.src = TEMP_PERSONA_AVATAR_URL;
      voiceAvatar.alt = TEMP_PERSONA_NAME;
      voiceAvatar.style.width = "40px";
      voiceAvatar.style.height = "40px";
      voiceAvatar.style.borderRadius = "999px";
      voiceAvatar.style.objectFit = "cover";
      voiceAvatar.style.border = "1px solid var(--lh-secondary-border)";
      const voiceStatusDot = document.createElement("div");
      voiceStatusDot.className = "lh-avatar-status-dot";
      voiceStatusDot.style.position = "absolute";
      voiceStatusDot.style.bottom = "-2px";
      voiceStatusDot.style.insetInlineEnd = "-2px";
      voiceStatusDot.style.width = "14px";
      voiceStatusDot.style.height = "14px";
      voiceStatusDot.style.background = "var(--lh-success)";
      voiceStatusDot.style.border = "2px solid var(--lh-secondary)";
      voiceStatusDot.style.borderRadius = "999px";
      voiceAvatarWrap.appendChild(voiceAvatar);
      voiceAvatarWrap.appendChild(voiceStatusDot);
      const micIcon = document.createElement("div");
      micIcon.className = "lh-mic-icon";
      micIcon.innerHTML = '<svg fill="currentColor" viewBox="0 0 24 24" style="width:18px;height:18px;"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>';
      const redDotWrap = document.createElement("div");
      redDotWrap.className = "lh-red-dot-wrap";
      redDotWrap.innerHTML = '<div class="lh-red-dot"></div><div class="lh-red-dot-ping"></div>';
      const voiceLabel = document.createElement("div");
      voiceLabel.className = "lh-voice-label";
      const voiceLabelText = document.createElement("span");
      voiceLabelText.className = "lh-voice-label-text";
      voiceLabelText.textContent = TEMP_PERSONA_ROLE;
      const voiceLabelSubtext = document.createElement("span");
      voiceLabelSubtext.className = "lh-voice-label-subtext";
      voiceLabelSubtext.textContent = TEMP_PERSONA_CTA;
      const transcript = document.createElement("div");
      transcript.className = "lh-transcript";
      voiceLabel.appendChild(voiceLabelText);
      voiceLabel.appendChild(voiceLabelSubtext);
      voiceLabel.appendChild(transcript);
      const listeningGroup = document.createElement("div");
      listeningGroup.className = "lh-listening-group";
      var waveColors = theme.waveColors;
      var waveHeights = [12, 16, 20, 24, 20, 16, 12, 8];
      waveColors.forEach(function(color, i) {
        var b2 = document.createElement("div");
        b2.className = "lh-wave-bar";
        b2.style.height = waveHeights[i] + "px";
        b2.style.background = color;
        b2.style.animationDelay = i * 0.1 + "s";
        listeningGroup.appendChild(b2);
      });
      voicePanel.appendChild(voiceAvatarWrap);
      voicePanel.appendChild(voiceLabel);
      const voiceSendCancelBtn = document.createElement("button");
      voiceSendCancelBtn.type = "button";
      voiceSendCancelBtn.className = "lh-voice-send-cancel";
      voiceSendCancelBtn.setAttribute(
        "aria-label",
        "Cancel sending voice message"
      );
      voiceSendCancelBtn.innerHTML = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18"/></svg>';
      voicePanel.appendChild(listeningGroup);
      voicePanel.appendChild(voiceSendCancelBtn);
      const whatsappLink = document.createElement("a");
      whatsappLink.className = "lh-whatsapp-btn";
      whatsappLink.href = TEMP_WHATSAPP_URL;
      whatsappLink.target = "_blank";
      whatsappLink.rel = "noreferrer noopener";
      whatsappLink.setAttribute("aria-label", "Open WhatsApp");
      whatsappLink.innerHTML = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.415-8.414"></path></svg>';
      stateMinimized.appendChild(voicePanel);
      stateMinimized.appendChild(whatsappLink);
      const stateChoice = document.createElement("div");
      stateChoice.className = "lh-state lh-state-choice";
      const choiceShell = document.createElement("div");
      choiceShell.className = "lh-choice-shell";
      const choicePersona = document.createElement("div");
      choicePersona.className = "lh-choice-persona";
      const choiceAvatar = document.createElement("img");
      choiceAvatar.className = "lh-avatar";
      choiceAvatar.src = TEMP_PERSONA_AVATAR_URL;
      choiceAvatar.alt = TEMP_PERSONA_NAME;
      const choiceAvatarWrap = document.createElement("div");
      choiceAvatarWrap.className = "lh-avatar-wrap";
      choiceAvatarWrap.style.width = "40px";
      choiceAvatarWrap.style.height = "40px";
      choiceAvatarWrap.style.position = "relative";
      choiceAvatarWrap.appendChild(choiceAvatar);
      const choiceStatusDot = document.createElement("div");
      choiceStatusDot.className = "lh-avatar-status-dot";
      choiceStatusDot.style.position = "absolute";
      choiceStatusDot.style.bottom = "-0.5px";
      choiceStatusDot.style.insetInlineEnd = "-0.5px";
      choiceStatusDot.style.width = "14px";
      choiceStatusDot.style.height = "14px";
      choiceStatusDot.style.background = "var(--lh-success)";
      choiceStatusDot.style.border = "2px solid var(--lh-secondary)";
      choiceStatusDot.style.borderRadius = "999px";
      choiceAvatarWrap.appendChild(choiceStatusDot);
      const choiceMeta = document.createElement("div");
      choiceMeta.className = "lh-voice-label";
      choiceMeta.innerHTML = '<span class="lh-voice-label-text" style="font-size:14px;letter-spacing:0.01em;font-weight:700;">' + TEMP_PERSONA_NAME + '</span><span class="lh-voice-label-subtext" style="font-size:10px;margin-top:0px;font-weight:700;letter-spacing:0.1em;">' + TEMP_PERSONA_AGENT_ROLE + "</span>";
      choicePersona.appendChild(choiceAvatarWrap);
      choicePersona.appendChild(choiceMeta);
      const choiceActions = document.createElement("div");
      choiceActions.className = "lh-choice-actions";
      const choiceVoiceBtn = document.createElement("button");
      choiceVoiceBtn.type = "button";
      choiceVoiceBtn.id = "choice-call";
      choiceVoiceBtn.className = "lh-choice-call-btn group/btn";
      choiceVoiceBtn.style.background = "var(--lh-primary)";
      choiceVoiceBtn.style.color = "var(--lh-primary-text)";
      choiceVoiceBtn.style.boxShadow = "0 10px 15px -3px var(--lh-primary-soft-bg-strong)";
      choiceVoiceBtn.innerHTML = CALL_ACTION_ICON_SVG + "<span>Call</span>";
      const choiceChatBtn = document.createElement("button");
      choiceChatBtn.type = "button";
      choiceChatBtn.id = "choice-chat";
      choiceChatBtn.className = "lh-choice-chat-btn";
      choiceChatBtn.innerHTML = '<svg class="lh-choice-chat-icon" viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0 C0.79249146 -0.0087616 1.58498291 -0.01752319 2.40148926 -0.02655029 C5.01301325 -0.04850145 7.62283474 -0.0340079 10.234375 -0.01708984 C12.05371423 -0.02045924 13.87305127 -0.02531288 15.69238281 -0.03158569 C19.5021715 -0.03895118 23.31137337 -0.02826218 27.12109375 -0.00488281 C32.00065826 0.02360505 36.87884775 0.00719931 41.75836182 -0.02274513 C45.51426524 -0.04082702 49.26984353 -0.03505605 53.02575684 -0.02210617 C54.824668 -0.01877461 56.62360885 -0.02285047 58.42248535 -0.03450394 C60.9387003 -0.04722781 63.45269979 -0.02781685 65.96875 0 C67.08014343 -0.01518173 67.08014343 -0.01518173 68.21398926 -0.03067017 C72.00540895 0.04684586 73.86260519 0.55742425 76.94491577 2.8241272 C79.26883528 6.04069831 79.61580795 7.53670075 79.63134766 11.45947266 C79.64710846 12.60416016 79.66286926 13.74884766 79.67910767 14.92822266 C79.66898651 16.15541016 79.65886536 17.38259766 79.6484375 18.64697266 C79.65322113 19.91541016 79.65800476 21.18384766 79.66293335 22.49072266 C79.66633434 25.1712809 79.65964778 27.84955408 79.63623047 30.52978516 C79.60774042 33.9567312 79.62415201 37.38171947 79.65409279 40.80859375 C79.67655544 44.08812259 79.66080561 47.36741822 79.6484375 50.64697266 C79.66361923 52.48775391 79.66361923 52.48775391 79.67910767 54.36572266 C79.61190937 59.24625106 79.55167675 62.64099241 77.13012695 66.93505859 C72.42188965 69.49727512 68.25996786 69.20267947 62.98828125 69.03759766 C60.79883406 69.02481836 58.60938026 69.01313326 56.41992188 69.00244141 C52.97843645 68.95672208 49.53824555 68.89676866 46.09741211 68.81542969 C42.76851433 68.74635059 39.44280663 68.73257511 36.11328125 68.72509766 C35.08811905 68.68483459 34.06295685 68.64457153 33.00672913 68.60308838 C30.07386158 68.61282739 27.76913542 68.71716499 24.984375 69.64697266 C22.95345825 71.770001 21.65712361 73.81007246 20.31455994 76.41766357 C17.63191253 80.91361753 12.80703896 83.039418 7.984375 84.64697266 C6.42319072 84.7143813 4.8593498 84.73211722 3.296875 84.70947266 C2.48863281 84.70044922 1.68039063 84.69142578 0.84765625 84.68212891 C0.23277344 84.67052734 -0.38210937 84.65892578 -1.015625 84.64697266 C-0.38559819 79.98477426 -0.38559819 79.98477426 1.421875 78.33447266 C3.97355938 75.57865353 4.21103868 72.27570463 4.984375 68.64697266 C4.10394531 68.70498047 3.22351563 68.76298828 2.31640625 68.82275391 C0.57423828 68.89042969 0.57423828 68.89042969 -1.203125 68.95947266 C-2.35167969 69.01748047 -3.50023437 69.07548828 -4.68359375 69.13525391 C-8.03984143 68.64342394 -9.66019747 68.02404582 -11.97523499 65.54386902 C-14.41100295 61.10284275 -13.72030075 55.57131895 -13.6796875 50.64697266 C-13.68447113 49.37853516 -13.68925476 48.11009766 -13.69418335 46.80322266 C-13.69758434 44.12266441 -13.69089778 41.44439123 -13.66748047 38.76416016 C-13.63899042 35.33721411 -13.65540201 31.91222585 -13.68534279 28.48535156 C-13.70780544 25.20582273 -13.69205561 21.92652709 -13.6796875 18.64697266 C-13.68980865 17.41978516 -13.69992981 16.19259766 -13.71035767 14.92822266 C-13.69459686 13.78353516 -13.67883606 12.63884766 -13.66259766 11.45947266 C-13.65861969 10.45529297 -13.65464172 9.45111328 -13.65054321 8.41650391 C-11.96961971 1.08426791 -6.70141317 -0.09154189 0 0 Z M-8.015625 7.64697266 C-8.969809 10.50952466 -9.15232297 12.34071894 -9.17675781 15.31445312 C-9.18636536 16.25908417 -9.1959729 17.20371521 -9.20587158 18.17697144 C-9.21012146 19.19574371 -9.21437134 20.21451599 -9.21875 21.26416016 C-9.22445007 22.3134671 -9.23015015 23.36277405 -9.23602295 24.44387817 C-9.24547186 26.66472363 -9.2520065 28.8855831 -9.25585938 31.10644531 C-9.26556708 34.50171378 -9.29659284 37.89637747 -9.328125 41.29150391 C-9.33465495 43.44905239 -9.33990545 45.60660521 -9.34375 47.76416016 C-9.3560968 48.77888397 -9.3684436 49.79360779 -9.38116455 50.83908081 C-9.43001349 57.77314063 -9.43001349 57.77314063 -6.015625 63.64697266 C-2.73043025 64.74203757 -0.27899085 64.74657874 3.171875 64.70947266 C4.25855469 64.70044922 5.34523438 64.69142578 6.46484375 64.68212891 C7.29628906 64.67052734 8.12773437 64.65892578 8.984375 64.64697266 C9.011568 66.23020953 9.03085806 67.81358328 9.046875 69.39697266 C9.05847656 70.27869141 9.07007812 71.16041016 9.08203125 72.06884766 C8.99263698 74.42885645 8.65350321 76.3919579 7.984375 78.64697266 C13.54663039 77.29854711 16.71880341 73.08007387 19.984375 68.64697266 C20.314375 67.65697266 20.644375 66.66697266 20.984375 65.64697266 C21.5746196 65.64110641 22.1648642 65.63524017 22.772995 65.62919617 C28.92148764 65.56521598 35.0694591 65.48078425 41.2175293 65.38452148 C43.51140467 65.35128631 45.80536154 65.32325002 48.09936523 65.30053711 C51.39862773 65.26696592 54.6971443 65.2146473 57.99609375 65.15869141 C59.53229622 65.14910652 59.53229622 65.14910652 61.09953308 65.139328 C68.07265176 65.07486423 68.07265176 65.07486423 73.984375 61.64697266 C74.938559 58.78442065 75.12107297 56.95322638 75.14550781 53.97949219 C75.15511536 53.03486115 75.1647229 52.0902301 75.17462158 51.11697388 C75.17887146 50.0982016 75.18312134 49.07942932 75.1875 48.02978516 C75.19320007 46.98047821 75.19890015 45.93117126 75.20477295 44.85006714 C75.21422186 42.62922168 75.2207565 40.40836221 75.22460938 38.1875 C75.23431708 34.79223153 75.26534284 31.39756784 75.296875 28.00244141 C75.30340495 25.84489292 75.30865545 23.6873401 75.3125 21.52978516 C75.3310202 20.00769943 75.3310202 20.00769943 75.34991455 18.4548645 C75.39876349 11.52080468 75.39876349 11.52080468 71.984375 5.64697266 C68.51058379 4.48904225 65.77967183 4.50574775 62.11376953 4.48583984 C61.07177399 4.47839249 61.07177399 4.47839249 60.00872803 4.47079468 C57.71153776 4.45619436 55.41441654 4.44937481 53.1171875 4.44384766 C51.51919554 4.43809466 49.9212036 4.43233695 48.32321167 4.42657471 C44.97246988 4.41607094 41.62175203 4.41022412 38.27099609 4.40673828 C33.98135784 4.40125333 29.69203696 4.37722286 25.40249825 4.34876633 C22.10133951 4.33012621 18.80025705 4.32493363 15.49905014 4.3234024 C13.91782775 4.32037869 12.33660661 4.31235962 10.75543594 4.29921722 C8.54130262 4.28212669 6.32794239 4.28404382 4.11376953 4.29052734 C2.85484894 4.28688171 1.59592834 4.28323608 0.29885864 4.27947998 C-3.29835839 4.67832066 -5.18476888 5.42014297 -8.015625 7.64697266 Z" transform="translate(17.015625,7.35302734375)"></path><path d="M0 0 C3 0.125 3 0.125 4 1.125 C4.125 4.125 4.125 4.125 4 7.125 C3 8.125 3 8.125 0 8.25 C-3 8.125 -3 8.125 -4 7.125 C-4.125 4.125 -4.125 4.125 -4 1.125 C-3 0.125 -3 0.125 0 0 Z" transform="translate(70,37.875)"></path><path d="M0 0 C3 0.125 3 0.125 4 1.125 C4.125 4.125 4.125 4.125 4 7.125 C3 8.125 3 8.125 0 8.25 C-3 8.125 -3 8.125 -4 7.125 C-4.125 4.125 -4.125 4.125 -4 1.125 C-3 0.125 -3 0.125 0 0 Z" transform="translate(50,37.875)"></path><path d="M0 0 C3 0.125 3 0.125 4 1.125 C4.125 4.125 4.125 4.125 4 7.125 C3 8.125 3 8.125 0 8.25 C-3 8.125 -3 8.125 -4 7.125 C-4.125 4.125 -4.125 4.125 -4 1.125 C-3 0.125 -3 0.125 0 0 Z" transform="translate(30,37.875)"></path></svg><svg class="lh-choice-cancel-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18"/></svg>';
      choiceChatBtn.innerHTML = CHOICE_CHAT_ACTION_ICON_SVG + '<svg class="lh-choice-cancel-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18"/></svg>';
      choiceActions.appendChild(choiceVoiceBtn);
      choiceActions.appendChild(choiceChatBtn);
      const choiceCloseBtn = document.createElement("button");
      choiceCloseBtn.type = "button";
      choiceCloseBtn.id = "choice-close";
      choiceCloseBtn.className = "lh-choice-close-btn";
      choiceCloseBtn.innerHTML = '<svg class="lh-choice-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="3" style="width:20px;height:20px;"><path d="M6 18L18 6M6 6l12 12"></path></svg>';
      choiceShell.appendChild(choicePersona);
      choiceShell.appendChild(choiceActions);
      choiceShell.appendChild(choiceCloseBtn);
      stateChoice.appendChild(choiceShell);
      const stateIncoming = document.createElement("div");
      stateIncoming.className = "lh-state lh-state-incoming";
      const incomingPill = document.createElement("div");
      incomingPill.className = "lh-incoming-pill";
      const incomingPersona = document.createElement("div");
      incomingPersona.className = "lh-incoming-persona";
      const incomingAvatarWrap = document.createElement("div");
      incomingAvatarWrap.className = "lh-avatar-wrap large";
      incomingAvatarWrap.style.width = "40px";
      incomingAvatarWrap.style.height = "40px";
      incomingAvatarWrap.style.overflow = "visible";
      incomingAvatarWrap.style.position = "relative";
      incomingAvatarWrap.innerHTML = '<div class="lh-avatar-ping"></div>';
      const incomingAvatar = document.createElement("img");
      incomingAvatar.className = "lh-avatar";
      incomingAvatar.src = TEMP_PERSONA_AVATAR_URL;
      incomingAvatar.alt = TEMP_PERSONA_NAME;
      incomingAvatar.style.position = "relative";
      incomingAvatar.style.zIndex = "1";
      incomingAvatar.style.border = "2px solid var(--lh-secondary)";
      incomingAvatarWrap.appendChild(incomingAvatar);
      const incomingStatus = document.createElement("div");
      incomingStatus.className = "lh-incoming-status";
      incomingStatus.innerHTML = '<span class="lh-persona-name">' + TEMP_PERSONA_NAME + '</span><span class="lh-persona-meta incoming">Incoming Call</span>';
      incomingPersona.appendChild(incomingAvatarWrap);
      incomingPersona.appendChild(incomingStatus);
      const incomingActions = document.createElement("div");
      incomingActions.className = "lh-incoming-actions";
      const callNudgeThumb = document.createElement("button");
      callNudgeThumb.type = "button";
      callNudgeThumb.id = "accept-call";
      callNudgeThumb.className = "lh-incoming-accept-btn";
      callNudgeThumb.innerHTML = CALL_ACTION_ICON_SVG + "<span>Accept</span>";
      callNudgeThumb.style.setProperty("color", "#ffffff", "important");
      var callNudgeThumbIcon = callNudgeThumb.querySelector(
        ".lh-choice-call-icon"
      );
      if (callNudgeThumbIcon) {
        callNudgeThumbIcon.style.setProperty("color", "#ffffff", "important");
      }
      var callNudgeThumbLabel = callNudgeThumb.querySelector("span");
      if (callNudgeThumbLabel) {
        callNudgeThumbLabel.style.setProperty("color", "#ffffff", "important");
      }
      const chatPanel = document.createElement("button");
      chatPanel.type = "button";
      chatPanel.id = "message-instead";
      chatPanel.className = "lh-incoming-message-btn";
      chatPanel.innerHTML = '<svg class="lh-incoming-message-icon" viewBox="0 0 100 100" aria-hidden="true"><path d="M0 0 C0.79249146 -0.0087616 1.58498291 -0.01752319 2.40148926 -0.02655029 C5.01301325 -0.04850145 7.62283474 -0.0340079 10.234375 -0.01708984 C12.05371423 -0.02045924 13.87305127 -0.02531288 15.69238281 -0.03158569 C19.5021715 -0.03895118 23.31137337 -0.02826218 27.12109375 -0.00488281 C32.00065826 0.02360505 36.87884775 0.00719931 41.75836182 -0.02274513 C45.51426524 -0.04082702 49.26984353 -0.03505605 53.02575684 -0.02210617 C54.824668 -0.01877461 56.62360885 -0.02285047 58.42248535 -0.03450394 C60.9387003 -0.04722781 63.45269979 -0.02781685 65.96875 0 C67.08014343 -0.01518173 67.08014343 -0.01518173 68.21398926 -0.03067017 C72.00540895 0.04684586 73.86260519 0.55742425 76.94491577 2.8241272 C79.26883528 6.04069831 79.61580795 7.53670075 79.63134766 11.45947266 C79.64710846 12.60416016 79.66286926 13.74884766 79.67910767 14.92822266 C79.66898651 16.15541016 79.65886536 17.38259766 79.6484375 18.64697266 C79.65322113 19.91541016 79.65800476 21.18384766 79.66293335 22.49072266 C79.66633434 25.1712809 79.65964778 27.84955408 79.63623047 30.52978516 C79.60774042 33.9567312 79.62415201 37.38171947 79.65409279 40.80859375 C79.67655544 44.08812259 79.66080561 47.36741822 79.6484375 50.64697266 C79.66361923 52.48775391 79.66361923 52.48775391 79.67910767 54.36572266 C79.61190937 59.24625106 79.55167675 62.64099241 77.13012695 66.93505859 C72.42188965 69.49727512 68.25996786 69.20267947 62.98828125 69.03759766 C60.79883406 69.02481836 58.60938026 69.01313326 56.41992188 69.00244141 C52.97843645 68.95672208 49.53824555 68.89676866 46.09741211 68.81542969 C42.76851433 68.74635059 39.44280663 68.73257511 36.11328125 68.72509766 C35.08811905 68.68483459 34.06295685 68.64457153 33.00672913 68.60308838 C30.07386158 68.61282739 27.76913542 68.71716499 24.984375 69.64697266 C22.95345825 71.770001 21.65712361 73.81007246 20.31455994 76.41766357 C17.63191253 80.91361753 12.80703896 83.039418 7.984375 84.64697266 C6.42319072 84.7143813 4.8593498 84.73211722 3.296875 84.70947266 C2.48863281 84.70044922 1.68039063 84.69142578 0.84765625 84.68212891 C0.23277344 84.67052734 -0.38210937 84.65892578 -1.015625 84.64697266 C-0.38559819 79.98477426 -0.38559819 79.98477426 1.421875 78.33447266 C3.97355938 75.57865353 4.21103868 72.27570463 4.984375 68.64697266 C4.10394531 68.70498047 3.22351563 68.76298828 2.31640625 68.82275391 C0.57423828 68.89042969 0.57423828 68.89042969 -1.203125 68.95947266 C-2.35167969 69.01748047 -3.50023437 69.07548828 -4.68359375 69.13525391 C-8.03984143 68.64342394 -9.66019747 68.02404582 -11.97523499 65.54386902 C-14.41100295 61.10284275 -13.72030075 55.57131895 -13.6796875 50.64697266 C-13.68447113 49.37853516 -13.68925476 48.11009766 -13.69418335 46.80322266 C-13.69758434 44.12266441 -13.69089778 41.44439123 -13.66748047 38.76416016 C-13.63899042 35.33721411 -13.65540201 31.91222585 -13.68534279 28.48535156 C-13.70780544 25.20582273 -13.69205561 21.92652709 -13.6796875 18.64697266 C-13.68980865 17.41978516 -13.69992981 16.19259766 -13.71035767 14.92822266 C-13.69459686 13.78353516 -13.67883606 12.63884766 -13.66259766 11.45947266 C-13.65861969 10.45529297 -13.65464172 9.45111328 -13.65054321 8.41650391 C-11.96961971 1.08426791 -6.70141317 -0.09154189 0 0 Z M-8.015625 7.64697266 C-8.969809 10.50952466 -9.15232297 12.34071894 -9.17675781 15.31445312 C-9.18636536 16.25908417 -9.1959729 17.20371521 -9.20587158 18.17697144 C-9.21012146 19.19574371 -9.21437134 20.21451599 -9.21875 21.26416016 C-9.22445007 22.3134671 -9.23015015 23.36277405 -9.23602295 24.44387817 C-9.24547186 26.66472363 -9.2520065 28.8855831 -9.25585938 31.10644531 C-9.26556708 34.50171378 -9.29659284 37.89637747 -9.328125 41.29150391 C-9.33465495 43.44905239 -9.33990545 45.60660521 -9.34375 47.76416016 C-9.3560968 48.77888397 -9.3684436 49.79360779 -9.38116455 50.83908081 C-9.43001349 57.77314063 -9.43001349 57.77314063 -6.015625 63.64697266 C-2.73043025 64.74203757 -0.27899085 64.74657874 3.171875 64.70947266 C4.25855469 64.70044922 5.34523438 64.69142578 6.46484375 64.68212891 C7.29628906 64.67052734 8.12773437 64.65892578 8.984375 64.64697266 C9.011568 66.23020953 9.03085806 67.81358328 9.046875 69.39697266 C9.05847656 70.27869141 9.07007812 71.16041016 9.08203125 72.06884766 C8.99263698 74.42885645 8.65350321 76.3919579 7.984375 78.64697266 C13.54663039 77.29854711 16.71880341 73.08007387 19.984375 68.64697266 C20.314375 67.65697266 20.644375 66.66697266 20.984375 65.64697266 C21.5746196 65.64110641 22.1648642 65.63524017 22.772995 65.62919617 C28.92148764 65.56521598 35.0694591 65.48078425 41.2175293 65.38452148 C43.51140467 65.35128631 45.80536154 65.32325002 48.09936523 65.30053711 C51.39862773 65.26696592 54.6971443 65.2146473 57.99609375 65.15869141 C59.53229622 65.14910652 59.53229622 65.14910652 61.09953308 65.139328 C68.07265176 65.07486423 68.07265176 65.07486423 73.984375 61.64697266 C74.938559 58.78442065 75.12107297 56.95322638 75.14550781 53.97949219 C75.15511536 53.03486115 75.1647229 52.0902301 75.17462158 51.11697388 C75.17887146 50.0982016 75.18312134 49.07942932 75.1875 48.02978516 C75.19320007 46.98047821 75.19890015 45.93117126 75.20477295 44.85006714 C75.21422186 42.62922168 75.2207565 40.40836221 75.22460938 38.1875 C75.23431708 34.79223153 75.26534284 31.39756784 75.296875 28.00244141 C75.30340495 25.84489292 75.30865545 23.6873401 75.3125 21.52978516 C75.3310202 20.00769943 75.3310202 20.00769943 75.34991455 18.4548645 C75.39876349 11.52080468 75.39876349 11.52080468 71.984375 5.64697266 C68.51058379 4.48904225 65.77967183 4.50574775 62.11376953 4.48583984 C61.07177399 4.47839249 61.07177399 4.47839249 60.00872803 4.47079468 C57.71153776 4.45619436 55.41441654 4.44937481 53.1171875 4.44384766 C51.51919554 4.43809466 49.9212036 4.43233695 48.32321167 4.42657471 C44.97246988 4.41607094 41.62175203 4.41022412 38.27099609 4.40673828 C33.98135784 4.40125333 29.69203696 4.37722286 25.40249825 4.34876633 C22.10133951 4.33012621 18.80025705 4.32493363 15.49905014 4.3234024 C13.91782775 4.32037869 12.33660661 4.31235962 10.75543594 4.29921722 C8.54130262 4.28212669 6.32794239 4.28404382 4.11376953 4.29052734 C2.85484894 4.28688171 1.59592834 4.28323608 0.29885864 4.27947998 C-3.29835839 4.67832066 -5.18476888 5.42014297 -8.015625 7.64697266 Z" transform="translate(17.015625,7.35302734375)"></path><path d="M0 0 C3 0.125 3 0.125 4 1.125 C4.125 4.125 4.125 4.125 4 7.125 C3 8.125 3 8.125 0 8.25 C-3 8.125 -3 8.125 -4 7.125 C-4.125 4.125 -4.125 4.125 -4 1.125 C-3 0.125 -3 0.125 0 0 Z" transform="translate(70,37.875)"></path><path d="M0 0 C3 0.125 3 0.125 4 1.125 C4.125 4.125 4.125 4.125 4 7.125 C3 8.125 3 8.125 0 8.25 C-3 8.125 -3 8.125 -4 7.125 C-4.125 4.125 -4.125 4.125 -4 1.125 C-3 0.125 -3 0.125 0 0 Z" transform="translate(50,37.875)"></path><path d="M0 0 C3 0.125 3 0.125 4 1.125 C4.125 4.125 4.125 4.125 4 7.125 C3 8.125 3 8.125 0 8.25 C-3 8.125 -3 8.125 -4 7.125 C-4.125 4.125 -4.125 4.125 -4 1.125 C-3 0.125 -3 0.125 0 0 Z" transform="translate(30,37.875)"></path></svg>';
      chatPanel.innerHTML = INCOMING_MESSAGE_ACTION_ICON_SVG;
      incomingActions.appendChild(callNudgeThumb);
      incomingActions.appendChild(chatPanel);
      incomingPill.appendChild(incomingPersona);
      incomingPill.appendChild(incomingActions);
      stateIncoming.appendChild(incomingPill);
      const stateActiveWrapper = document.createElement("div");
      stateActiveWrapper.className = "lh-state-active-wrapper";
      const activePill = document.createElement("div");
      activePill.className = "lh-active-pill";
      const activePersona = document.createElement("div");
      activePersona.className = "lh-active-persona";
      const activeAvatarWrap = document.createElement("div");
      activeAvatarWrap.className = "lh-avatar-wrap large";
      activeAvatarWrap.style.width = "48px";
      activeAvatarWrap.style.height = "48px";
      const activeAvatar = document.createElement("img");
      activeAvatar.className = "lh-avatar";
      activeAvatar.src = TEMP_PERSONA_AVATAR_URL;
      activeAvatar.alt = TEMP_PERSONA_NAME;
      activeAvatarWrap.appendChild(activeAvatar);
      const activeStatus = document.createElement("div");
      activeStatus.className = "lh-active-status";
      activeStatus.innerHTML = '<span class="lh-persona-name">' + TEMP_PERSONA_NAME + '</span><span class="lh-persona-meta connected">Connected</span>';
      const activeStatusMeta = activeStatus.querySelector(".lh-persona-meta");
      activePersona.appendChild(activeAvatarWrap);
      activePersona.appendChild(activeStatus);
      const activeWaves = document.createElement("div");
      activeWaves.className = "lh-active-waves";
      [12, 24, 32, 16].forEach(function(height, index) {
        const barEl = document.createElement("div");
        barEl.className = "lh-active-wave";
        barEl.style.height = height + "px";
        barEl.style.animationDelay = (index + 1) * 0.1 + "s";
        barEl.style.background = index === 1 ? theme.primaryHover : index === 3 ? theme.primaryMutedText : theme.primary;
        activeWaves.appendChild(barEl);
      });
      const activeThinking = document.createElement("div");
      activeThinking.className = "lh-active-thinking";
      activeThinking.innerHTML = '<div class="lh-active-thinking-loader"></div>';
      const activeControls = document.createElement("div");
      activeControls.className = "lh-active-controls";
      const activeMuteBtn = document.createElement("button");
      activeMuteBtn.type = "button";
      activeMuteBtn.className = "lh-active-control-btn";
      activeMuteBtn.title = "Mute/Unmute";
      activeMuteBtn.innerHTML = '<svg class="lh-active-mute-on" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg><svg class="lh-active-mute-off" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" style="display:none"><path stroke-linecap="round" stroke-linejoin="round" d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
      const activeMuteIconOn = activeMuteBtn.querySelector(".lh-active-mute-on");
      const activeMuteIconOff = activeMuteBtn.querySelector(
        ".lh-active-mute-off"
      );
      const endCallBtn = document.createElement("button");
      endCallBtn.type = "button";
      endCallBtn.className = "lh-active-control-btn";
      endCallBtn.style.background = "var(--lh-danger)";
      endCallBtn.style.color = "var(--lh-danger-text)";
      endCallBtn.innerHTML = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg>';
      activeControls.appendChild(activeMuteBtn);
      activeControls.appendChild(endCallBtn);
      activePill.appendChild(activePersona);
      activePill.appendChild(activeWaves);
      activePill.appendChild(activeThinking);
      activePill.appendChild(activeControls);
      stateActiveWrapper.appendChild(activePill);
      const input = document.createElement("input");
      input.className = "lh-input";
      input.type = "text";
      input.dir = config.textDirection === "rtl" ? "rtl" : "ltr";
      input.placeholder = config.placeholder;
      input.autocomplete = "off";
      const sendBtn = document.createElement("button");
      sendBtn.type = "button";
      sendBtn.className = "lh-chat-send";
      sendBtn.setAttribute("aria-label", "Send");
      sendBtn.innerHTML = '<svg class="lh-send-icon" viewBox="0 0 24 24" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
      const chatForm = document.createElement("div");
      chatForm.className = "lh-chat-input-wrap";
      const chatInputShell = document.createElement("div");
      chatInputShell.className = "lh-chat-input-shell";
      chatInputShell.appendChild(input);
      chatInputShell.appendChild(sendBtn);
      chatForm.appendChild(chatInputShell);
      chatWindow.appendChild(chatHeader);
      chatWindow.appendChild(chatMessages);
      chatWindow.appendChild(chatForm);
      bar.appendChild(stateMinimized);
      bar.appendChild(stateChoice);
      bar.appendChild(stateIncoming);
      bar.appendChild(stateActiveWrapper);
      root.appendChild(nudge);
      root.appendChild(chatWindow);
      root.appendChild(answerCard);
      root.appendChild(answerRestoreBtn);
      root.appendChild(bar);
      shadow.appendChild(style);
      shadow.appendChild(root);
      return {
        host: container,
        root,
        nudge,
        nudgeCloseBtn,
        chatWindow,
        chatCloseBtn,
        chatMessages,
        answerCard,
        answerCloseBtn,
        answerRestoreBtn,
        answerEyebrow,
        answerBody,
        answerBodyContent,
        leadCapture,
        leadCaptureEmailWrap,
        leadCapturePhoneWrap,
        leadCaptureEmail,
        leadCapturePhone,
        leadCaptureError,
        leadCaptureSubmit,
        leadCaptureThanks,
        leadCopy,
        poweredByLogo,
        bar,
        stateMinimized,
        stateChoice,
        stateIncoming,
        stateActiveWrapper,
        voicePanel,
        voiceStatusDot,
        micIcon,
        redDotWrap,
        voiceLabel,
        voiceLabelText,
        voiceLabelSubtext,
        transcript,
        listeningGroup,
        voiceSendCancelBtn,
        callNudgeThumb,
        choiceVoiceBtn,
        choiceActions,
        choicePersona,
        choiceMeta,
        choiceChatBtn,
        choiceCloseBtn,
        chatPanel,
        chatForm,
        input,
        sendBtn,
        activeMuteBtn,
        activeMuteIconOn,
        activeMuteIconOff,
        activeStatusMeta,
        activeWaves,
        activeThinking,
        activeControls,
        endCallBtn,
        whatsappLink
      };
    }
    return {
      render,
      createRoot
    };
  }

  // src/assistant-widget/widget-ui-bindings.js
  function createWidgetUiBindings(dependencies) {
    const {
      state,
      render,
      getConfig,
      getCallNudgePickupAnimationMs,
      isIosWebkitBrowser,
      unlockAudioPlayback,
      beginCallGreetingFlow,
      clearCallNudgeHideTimer,
      permanentlyDismissCallNudge,
      showGreetingCardAfterPickup,
      greetAfterCallPickup,
      markUserInteraction,
      closeAnswerCard,
      closeVoiceMode,
      cancelPendingVoiceSubmit,
      applyOwnerLowCreditsLock,
      switchToVoiceMode,
      stopCurrentAudioPlayback,
      interruptVoiceSessionTurn,
      startVoiceCapture,
      stopVoiceCapture,
      startCall,
      endCall,
      canCancelVoiceInput,
      cancelActiveVoiceSession,
      setCallMuted,
      restoreMinimizedAnswerCard,
      restoreGreetingFollowUpSuggestionsForEmptyChat,
      submitLeadCapture,
      sendAssistantRequest
    } = dependencies;
    function switchToChatMode(elements) {
      if (state.billingBlocked) {
        state.mode = "text";
        state.answerCardOpen = false;
        state.personaExpanded = false;
        render(elements);
        return;
      }
      if (state.mode !== "text") {
        closeVoiceMode(elements);
      }
      state.mode = "text";
      state.personaExpanded = false;
      state.answerCardOpen = false;
      restoreGreetingFollowUpSuggestionsForEmptyChat();
      setTimeout(function() {
        elements.input.focus();
      }, 60);
    }
    function bindOutsideDismiss(elements) {
      elements.answerCloseBtn.addEventListener("click", function(event) {
        event.stopPropagation();
        closeAnswerCard(elements);
      });
      if (elements.answerRestoreBtn) {
        elements.answerRestoreBtn.addEventListener("click", function(event) {
          event.preventDefault();
          event.stopPropagation();
          restoreMinimizedAnswerCard(elements);
        });
      }
      elements.chatCloseBtn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        state.mode = "voice";
        state.personaExpanded = false;
        state.answerCardMinimized = false;
        state.answerCardMinimizedText = "";
        state.answerCardOpen = false;
        state.leadForm.visible = false;
        state.leadForm.submitted = false;
        state.leadForm.error = "";
        render(elements);
      });
    }
    function resolveAnchorFromEvent(event) {
      var path = typeof event.composedPath === "function" ? event.composedPath() : [];
      for (var i = 0; i < path.length; i += 1) {
        var node = path[i];
        if (node && node.tagName && String(node.tagName).toLowerCase() === "a") {
          return node;
        }
      }
      if (event.target && typeof event.target.closest === "function") {
        return event.target.closest("a");
      }
      return null;
    }
    function bindAnswerLinkInteractions(elements) {
      elements.answerBody.addEventListener("click", function(event) {
        var anchor = resolveAnchorFromEvent(event);
        var config = getConfig();
        if (!anchor || typeof config.onNavigate !== "function") {
          return;
        }
        var href = String(anchor.getAttribute("href") || "").trim();
        if (!href) {
          return;
        }
        var handled = false;
        try {
          handled = config.onNavigate({
            href,
            title: String(anchor.getAttribute("title") || "").trim(),
            target: String(anchor.getAttribute("target") || "").trim(),
            text: String(anchor.textContent || "").trim()
          }) === true;
        } catch (error) {
          console.warn("[LandingHero Assistant] Link navigation handler failed", error);
        }
        if (!handled) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
      });
    }
    function resolveFollowUpButtonFromEvent(event) {
      if (!event || !event.target || typeof event.target.closest !== "function") {
        return null;
      }
      return event.target.closest("[data-follow-up-index]");
    }
    function bindSafariAudioUnlock(elements) {
      if (!isIosWebkitBrowser()) {
        return;
      }
      const tryUnlockFromTouch = function() {
        unlockAudioPlayback().catch(function(error) {
          console.warn("[LandingHero Assistant] Could not refresh iOS Safari audio unlock", error);
        });
      };
      elements.root.addEventListener("touchstart", tryUnlockFromTouch, { passive: true });
      elements.root.addEventListener("pointerdown", tryUnlockFromTouch);
      document.addEventListener("visibilitychange", function() {
        if (!document.hidden) {
          tryUnlockFromTouch();
        }
      });
      window.addEventListener("pageshow", function() {
        tryUnlockFromTouch();
      });
    }
    function bindCallNudgeInteractions(elements) {
      if (!elements.callNudgeThumb) {
        return;
      }
      const pickupCall = function(event) {
        if (!state.callNudgeVisible) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        clearCallNudgeHideTimer();
        const greetingFlowId = beginCallGreetingFlow();
        const unlockPromise = unlockAudioPlayback().catch(function(error) {
          console.warn("[LandingHero Assistant] Could not unlock audio during call pickup", error);
        });
        render(elements);
        setTimeout(function() {
          state.hasUserInteracted = true;
          state.suppressVoicePanelClickUntil = Date.now() + 1e3;
          permanentlyDismissCallNudge(elements);
          showGreetingCardAfterPickup(elements);
          unlockPromise.finally(function() {
            greetAfterCallPickup(elements, greetingFlowId);
          });
        }, getCallNudgePickupAnimationMs());
      };
      elements.callNudgeThumb.addEventListener("pointerdown", function(event) {
        if (!state.callNudgeVisible) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        unlockAudioPlayback().catch(function(error) {
          console.warn("[LandingHero Assistant] Could not unlock audio during call button press", error);
        });
      });
      elements.callNudgeThumb.addEventListener("click", pickupCall);
      elements.nudge.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        if (!state.proactiveNudgeVisible) {
          return;
        }
        markUserInteraction(elements);
        state.proactiveNudgeVisible = false;
        switchToChatMode(elements);
        render(elements);
      });
      elements.nudgeCloseBtn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        state.proactiveNudgeVisible = false;
        render(elements);
      });
    }
    function bindTextModeInteractions(elements) {
      elements.voicePanel.addEventListener("click", function() {
        state.personaExpanded = true;
        render(elements);
      });
      elements.choiceCloseBtn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        if (state.pendingVoiceSubmit && state.isSending && state.aiState === "thinking") {
          cancelPendingVoiceSubmit(elements);
          return;
        }
        state.personaExpanded = false;
        if (state.mode === "text") {
          state.mode = "voice";
        }
        render(elements);
      });
      elements.choiceVoiceBtn.addEventListener("click", function() {
        var config = getConfig();
        if (state.billingBlocked) {
          applyOwnerLowCreditsLock(elements, state.billingBlockedMessage);
          return;
        }
        if (!config.enableVoiceInput) return;
        if (Date.now() < state.suppressVoicePanelClickUntil) return;
        if (state.callNudgeVisible) return;
        markUserInteraction(elements);
        unlockAudioPlayback();
        if (state.callActive) {
          endCall(elements);
          return;
        }
        if (state.mode !== "voice") {
          switchToVoiceMode(elements);
        }
        if (state.isSending) return;
        if (state.currentAudio || state.aiState === "speaking") {
          stopCurrentAudioPlayback(elements, "idle");
          interruptVoiceSessionTurn().finally(function() {
            startVoiceCapture(elements).catch(function(error) {
              console.error("[LandingHero Assistant] Could not restart voice mode after interrupting playback", error);
              state.aiState = "idle";
              render(elements);
            });
          });
          return;
        }
        if (state.isRecording) {
          stopVoiceCapture(elements, { commit: true, reason: "manual" });
          return;
        }
        startCall(elements).catch(function(error) {
          console.error("[LandingHero Assistant] Could not start call mode", error);
          state.aiState = "idle";
          render(elements);
        });
      });
      elements.chatPanel.addEventListener("click", function() {
        if (state.billingBlocked) {
          state.mode = "text";
          state.answerCardOpen = false;
          state.personaExpanded = false;
          render(elements);
          return;
        }
        markUserInteraction(elements);
        switchToChatMode(elements);
        render(elements);
        elements.input.focus();
      });
      elements.choiceChatBtn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        if (canCancelVoiceInput()) {
          cancelActiveVoiceSession(elements);
          return;
        }
        markUserInteraction(elements);
        switchToChatMode(elements);
        render(elements);
        elements.input.focus();
      });
      elements.activeMuteBtn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        setCallMuted(!state.callMuted, elements);
      });
      elements.endCallBtn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        endCall(elements);
        state.personaExpanded = false;
        render(elements);
      });
      elements.chatMessages.addEventListener("click", function(event) {
        var button = resolveFollowUpButtonFromEvent(event);
        var suggestionIndex;
        var suggestion;
        if (!button) {
          return;
        }
        suggestionIndex = Number(button.getAttribute("data-follow-up-index"));
        suggestion = Number.isFinite(suggestionIndex) && suggestionIndex >= 0 && suggestionIndex < state.followUpSuggestions.length ? String(state.followUpSuggestions[suggestionIndex] || "").trim() : "";
        if (!suggestion || state.isSending || state.billingBlocked) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        markUserInteraction(elements);
        sendAssistantRequest(elements, suggestion, false);
      });
      elements.sendBtn.addEventListener("click", function() {
        var text = elements.input.value.trim();
        if (!text || state.isSending || state.billingBlocked) return;
        markUserInteraction(elements);
        elements.input.value = "";
        sendAssistantRequest(elements, text, false);
      });
      elements.voiceSendCancelBtn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        cancelPendingVoiceSubmit(elements);
      });
      elements.input.addEventListener("keydown", function(event) {
        if (state.billingBlocked) {
          event.preventDefault();
          return;
        }
        markUserInteraction(elements);
        if (event.key === "Enter") {
          event.preventDefault();
          elements.sendBtn.click();
        }
      });
      elements.leadCaptureEmail.addEventListener("input", function(event) {
        state.leadForm.email = String(event.target?.value || "");
        if (state.leadForm.error) {
          state.leadForm.error = "";
          render(elements);
        }
      });
      elements.leadCapturePhone.addEventListener("input", function(event) {
        state.leadForm.phone = String(event.target?.value || "");
        if (state.leadForm.error) {
          state.leadForm.error = "";
          render(elements);
        }
      });
      elements.leadCaptureSubmit.addEventListener("click", function() {
        submitLeadCapture(elements);
      });
      [elements.leadCaptureEmail, elements.leadCapturePhone].forEach(function(inputEl) {
        inputEl.addEventListener("keydown", function(event) {
          if (event.key === "Enter") {
            event.preventDefault();
            submitLeadCapture(elements);
          }
        });
      });
    }
    return {
      switchToChatMode,
      bindOutsideDismiss,
      bindAnswerLinkInteractions,
      bindSafariAudioUnlock,
      bindCallNudgeInteractions,
      bindTextModeInteractions
    };
  }

  // src/assistant-widget/widget-ui-p2.js
  function createWidgetUiP2(dependencies) {
    const {
      canCancelVoiceInput,
      escapeHtml,
      getAnswerLinkColor,
      getConfig,
      getLogoUrl,
      getPublicAssetUrl,
      getShapeTokens,
      getTheme,
      getWidgetFontFamily,
      isBackgroundDark,
      isLeadCaptureEnabled,
      markdownToHtml,
      shouldRenderLeadField,
      state
    } = dependencies;
    const ANSWER_CLOSE_ICON_SVG = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18"/></svg>';
    const ANSWER_MINIMIZE_ICON_SVG = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12h12"/></svg>';
    const ANSWER_RESTORE_ICON_SVG = '<svg class="lh-answer-restore-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.1" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8 16l8-8"></path><path stroke-linecap="round" stroke-linejoin="round" d="M9 8h7v7"></path></svg>';
    const EMPTY_CHAT_GREETING_FALLBACK = "Hi! I'm here to help you. What are you looking for today?";
    const NAVIGATION_EVENT_ICON_SVG = '<svg class="lh-msg-navigate-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M7 6h7v7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path><path d="M13.5 6.5 6 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
    function formatNavigationTarget(value) {
      var rawValue = String(value || "").trim();
      if (!rawValue) {
        return "";
      }
      try {
        var parsed = new URL(rawValue, window.location.href);
        var path = String(parsed.pathname || "/").replace(/\/+$/, "") || "/";
        var suffix = String(parsed.search || "") + String(parsed.hash || "");
        var targetPath = path + suffix;
        return parsed.origin === window.location.origin ? targetPath : parsed.hostname + (targetPath === "/" ? "" : targetPath);
      } catch (_2) {
        return rawValue;
      }
    }
    function renderNavigationChip(targetText, idAttr) {
      return '<div class="lh-msg navigate"' + idAttr + '><span class="lh-msg-navigate-pill"><span class="lh-msg-navigate-icon-wrap">' + NAVIGATION_EVENT_ICON_SVG + '</span><span class="lh-msg-navigate-label">Opened</span><strong class="lh-msg-navigate-target">' + escapeHtml(formatNavigationTarget(targetText)) + "</strong></span></div>";
    }
    function renderFollowUpSuggestions(suggestions) {
      if (!Array.isArray(suggestions) || !suggestions.length) {
        return "";
      }
      return '<div class="lh-followup-group"><span class="lh-followup-label">Try asking</span><div class="lh-followup-row">' + suggestions.map(function(suggestion, index) {
        return '<button type="button" class="lh-followup-chip" data-follow-up-index="' + index + '">' + escapeHtml(suggestion) + "</button>";
      }).join("") + "</div></div>";
    }
    function render(elements) {
      var config = getConfig();
      var assistantLabel = String(config.assistantLabel || "Ask AI").trim() || "Ask AI";
      var expandedAssistantLabel = String(config.expandedAssistantLabel || "Tap and Ask AI").trim() || "Tap and Ask AI";
      var isCenterLayout = config.layoutMode === "center";
      var isRtl = config.textDirection === "rtl";
      var sidePosition = config.sidePosition === "left" ? "left" : "right";
      var isVoice = state.mode === "voice";
      var isBillingBlocked = state.billingBlocked;
      var isListening = state.aiState === "listening";
      var isThinking = state.aiState === "thinking" || state.aiState === "transcribing";
      var isSpeaking = state.aiState === "speaking" || state.callState === "llm_tts";
      var inCall = state.callActive;
      var hasTranscript = Boolean(state.partialTranscript);
      var showCancelVoiceInput = canCancelVoiceInput();
      var showCancelPendingVoiceSubmit = isVoice && state.pendingVoiceSubmit && state.isSending && state.aiState === "thinking";
      var showCallNudge = state.callNudgeVisible && isVoice && !showCancelVoiceInput && !inCall;
      var showInCallControls = inCall;
      var showCallThinking = inCall && isThinking;
      var showCallActiveIndicators = inCall && !showCallThinking && (isListening || isSpeaking);
      var showVoiceAnswer = state.answerCardOpen && Boolean(state.latestCardText);
      var showTextAnswer = !isVoice && state.answerCardOpen;
      if (state.answerCardMinimized && (!state.answerCardOpen || !state.latestCardText || String(state.latestCardText || "").trim() !== String(state.answerCardMinimizedText || "").trim())) {
        state.answerCardMinimized = false;
        state.answerCardMinimizedText = "";
      }
      var showLeadCaptureCard = isLeadCaptureEnabled() && (state.leadForm.visible || state.leadForm.submitted) && (showVoiceAnswer || showTextAnswer);
      var shouldMinimizeAnswerCard = state.mode === "voice" && (state.personaExpanded || state.callActive);
      var showAnswerRestoreBtn = shouldMinimizeAnswerCard && state.answerCardMinimized && state.answerCardOpen && Boolean(state.latestCardText);
      var callStatusText = inCall ? state.callMuted ? "Muted" : showCallThinking ? "Thinking" : "Listening" : expandedAssistantLabel;
      elements.host.style.display = state.visible ? "" : "none";
      elements.root.className = "lh-root" + (" side-" + sidePosition) + (isCenterLayout ? " center-layout" : "") + (state.minimized ? " minimized" : "") + (state.mountedInline ? " mounted" : "") + (isRtl ? " rtl" : " ltr");
      elements.root.setAttribute("dir", isRtl ? "rtl" : "ltr");
      if (!state.visible || state.minimized) return;
      if (elements.answerRestoreBtn) {
        if (showAnswerRestoreBtn) {
          if (showInCallControls) {
            if (elements.answerRestoreBtn.parentNode !== elements.callControls) {
              elements.callControls.insertBefore(elements.answerRestoreBtn, elements.callMuteBtn);
            }
            elements.answerRestoreBtn.className = "lh-call-control-btn lh-answer-restore-inline";
          } else {
            if (elements.answerRestoreBtn.parentNode !== elements.bar) {
              elements.bar.insertBefore(elements.answerRestoreBtn, elements.chatPanel);
            }
            elements.answerRestoreBtn.className = "lh-panel lh-answer-restore-inline";
          }
          elements.answerRestoreBtn.style.display = "inline-flex";
          elements.answerRestoreBtn.setAttribute("title", "Show answer");
        } else {
          elements.answerRestoreBtn.className = "lh-answer-restore";
          elements.answerRestoreBtn.style.display = "none";
          if (elements.answerRestoreBtn.parentNode !== elements.root) {
            elements.root.appendChild(elements.answerRestoreBtn);
          }
        }
      }
      elements.voiceLabelText.textContent = callStatusText;
      elements.miniBtn.querySelector("span").textContent = assistantLabel.toUpperCase();
      elements.voicePanel.className = "lh-panel " + (isVoice ? "active" : "inactive") + (showCallNudge ? " calling" : "") + (inCall ? " in-call" : "");
      elements.chatPanel.className = "lh-panel " + (isVoice ? "inactive" : "active") + (inCall ? " end-call" : "");
      elements.micIcon.className = "lh-mic-icon" + (isListening || showCallNudge || inCall ? " hidden" : "");
      elements.redDotWrap.className = "lh-red-dot-wrap" + ((isListening || showCallActiveIndicators) && !showCallNudge ? " visible" : "");
      elements.voiceLabel.className = "lh-voice-label" + (showCancelPendingVoiceSubmit ? " has-trailing-action" : "") + (showInCallControls ? " has-call-controls" : "") + (showCallActiveIndicators ? " has-active-waves" : "") + (showCallActiveIndicators && showAnswerRestoreBtn ? " has-inline-answer" : "");
      elements.voiceLabelText.className = "lh-voice-label-text" + (inCall ? " call-status" : "") + ((hasTranscript || showCallNudge) && !inCall ? " hidden" : "");
      if (!hasTranscript) {
        elements.transcript.className = "lh-transcript";
        elements.transcript.innerHTML = "";
      }
      elements.listeningGroup.className = "lh-listening-group" + ((isListening || showCallActiveIndicators) && !showCallNudge ? " visible" : "") + (showCallActiveIndicators ? " in-call" : "") + (showCallActiveIndicators && showAnswerRestoreBtn ? " has-inline-answer" : "");
      elements.voiceSendCancelBtn.className = "lh-voice-send-cancel" + (showCancelPendingVoiceSubmit ? " visible" : "");
      elements.callControls.className = "lh-call-controls" + (showInCallControls ? " visible" : "");
      elements.callNudge.className = "lh-call-nudge" + (showCallNudge ? " visible" : "");
      elements.calloutChip.className = "lh-callout-chip" + (showCallNudge ? " visible" : "");
      elements.callMuteBtn.setAttribute("aria-label", state.callMuted ? "Unmute call" : "Mute call");
      elements.callMuteBtn.title = state.callMuted ? "Unmute call" : "Mute call";
      elements.callMuteIconOn.style.display = state.callMuted ? "none" : "block";
      elements.callMuteIconOff.style.display = state.callMuted ? "block" : "none";
      if (Array.isArray(elements.listeningBars)) {
        var activeWaveColors = inCall ? elements.callWaveColors : elements.defaultWaveColors;
        elements.listeningBars.forEach(function(barEl, index) {
          barEl.style.background = activeWaveColors[index] || activeWaveColors[activeWaveColors.length - 1] || "";
        });
      }
      elements.chatForm.className = "lh-chat-form" + (isVoice ? "" : " visible");
      elements.input.disabled = state.isSending || isVoice || isBillingBlocked;
      elements.input.placeholder = isBillingBlocked ? state.billingBlockedMessage : config.placeholder;
      elements.sendBtn.disabled = state.isSending || isBillingBlocked;
      elements.chatPanel.className = "lh-panel " + (isVoice ? "inactive" : "active") + (inCall ? " end-call" : "") + (showCancelVoiceInput ? " cancel-only" : "");
      var isVoiceLoading = state.aiState === "thinking" || state.aiState === "transcribing";
      elements.chatIcon.className = "lh-chat-icon" + (isVoiceLoading && isVoice && !showCancelVoiceInput && !inCall ? " loading" : "") + (inCall ? " end-call" : "") + (showCancelVoiceInput ? " cancel" : "");
      elements.sendBtn.className = "lh-send" + (state.isSending && !isVoice ? " loading" : "");
      elements.answerCloseBtn.innerHTML = shouldMinimizeAnswerCard ? ANSWER_MINIMIZE_ICON_SVG : ANSWER_CLOSE_ICON_SVG;
      elements.answerCloseBtn.setAttribute("aria-label", shouldMinimizeAnswerCard ? "Minimize answer" : "Close answer");
      elements.answerCloseBtn.className = "lh-answer-close";
      elements.answerBody.classList.remove("has-inline-close");
      if (elements.answerCloseBtn.parentNode !== elements.answerCard) {
        elements.answerCard.insertBefore(elements.answerCloseBtn, elements.answerBody);
      }
      if (isVoice) {
        elements.answerCard.style.display = (showVoiceAnswer || showLeadCaptureCard) && !state.answerCardMinimized ? "block" : "none";
        elements.answerBody.innerHTML = markdownToHtml(state.latestCardText || "");
        if (showVoiceAnswer) {
          elements.poweredByLogo.src = getLogoUrl(isBackgroundDark(elements.answerCard));
        }
      } else if (showTextAnswer) {
        elements.answerCard.style.display = "block";
        elements.poweredByLogo.src = getLogoUrl(isBackgroundDark(elements.answerCard));
        var messages = state.textHistory.slice(-6);
        var html = "";
        if (!messages.length) {
          var greetingText = String(
            state.cachedCallGreeting?.text || state.latestCardText || EMPTY_CHAT_GREETING_FALLBACK
          ).trim() || EMPTY_CHAT_GREETING_FALLBACK;
          html = '<div class="lh-msg assistant" id="lh-last-msg">' + markdownToHtml(greetingText) + "</div>";
        } else {
          html = messages.map(function(msg, idx) {
            var isLast = idx === messages.length - 1;
            var idAttr = isLast ? ' id="lh-last-msg"' : "";
            if (msg.role === "user") {
              return '<div class="lh-msg user"' + idAttr + ">" + escapeHtml(msg.text) + "</div>";
            }
            if (msg.role === "navigate") {
              return renderNavigationChip(msg.text, idAttr);
            }
            var displayText = msg.text.replace(/<navigate>[\s\S]*?<\/navigate>/gi, "").trim();
            return '<div class="lh-msg assistant"' + idAttr + ">" + markdownToHtml(displayText) + "</div>";
          }).join("");
        }
        if (state.followUpSuggestions.length) {
          html += renderFollowUpSuggestions(state.followUpSuggestions);
        }
        elements.answerBody.innerHTML = html;
        elements.answerCloseBtn.className = "lh-answer-close lh-answer-close-inline";
        elements.answerBody.classList.add("has-inline-close");
        var lastMsg = elements.answerBody.querySelector("#lh-last-msg");
        if (lastMsg) {
          lastMsg.scrollIntoView({ block: "start" });
        }
      } else if (showLeadCaptureCard) {
        elements.answerCard.style.display = "block";
        elements.answerBody.innerHTML = "";
      } else {
        elements.answerCard.style.display = "none";
        elements.answerBody.innerHTML = "";
      }
      elements.leadCapture.style.display = showLeadCaptureCard ? "block" : "none";
      elements.leadCopy.textContent = "Please leave your contact:";
      elements.leadCopy.style.display = state.leadForm.submitted ? "none" : "block";
      elements.leadCaptureEmail.placeholder = "Email address";
      elements.leadCapturePhone.placeholder = "Phone number";
      elements.leadCaptureEmailWrap.style.display = shouldRenderLeadField("email") ? "block" : "none";
      elements.leadCapturePhoneWrap.style.display = shouldRenderLeadField("phone") ? "block" : "none";
      elements.leadCaptureEmail.value = state.leadForm.email;
      elements.leadCapturePhone.value = state.leadForm.phone;
      elements.leadCaptureEmail.disabled = state.leadForm.submitting || state.isSending;
      elements.leadCapturePhone.disabled = state.leadForm.submitting || state.isSending;
      elements.leadCaptureSubmit.disabled = state.leadForm.submitting || state.isSending;
      elements.leadCaptureSubmit.textContent = state.leadForm.submitting ? "Sending..." : "Send";
      elements.leadCaptureError.textContent = state.leadForm.error || "";
      elements.leadCaptureError.style.display = state.leadForm.error ? "block" : "none";
      elements.leadCaptureThanks.style.display = state.leadForm.submitted ? "flex" : "none";
      elements.leadCaptureEmailWrap.style.opacity = state.leadForm.submitted ? "0" : "1";
      elements.leadCapturePhoneWrap.style.opacity = state.leadForm.submitted ? "0" : "1";
      elements.leadCaptureSubmit.style.display = state.leadForm.submitted ? "none" : "inline-flex";
      elements.leadCaptureError.style.display = state.leadForm.submitted || !state.leadForm.error ? "none" : "block";
      elements.leadCaptureEmailWrap.style.display = state.leadForm.submitted ? "none" : shouldRenderLeadField("email") ? "block" : "none";
      elements.leadCapturePhoneWrap.style.display = state.leadForm.submitted ? "none" : shouldRenderLeadField("phone") ? "block" : "none";
    }
    function createRoot() {
      const config = getConfig();
      const theme = getTheme();
      const shapeTokens = getShapeTokens();
      const answerLinkColor = getAnswerLinkColor();
      const widgetFontFamily = getWidgetFontFamily();
      const container = document.createElement("div");
      container.id = "lh-assistant-widget-root";
      if (config.mountTo) {
        container.setAttribute("data-mount-target", String(config.mountTo));
      }
      document.body.appendChild(container);
      const shadow = container.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent = `
      :host { all: initial; }
      .lh-root {
        --lh-primary: ${theme.primary};
        --lh-primary-hover: ${theme.primaryHover};
        --lh-primary-text: ${theme.primaryText};
        --lh-primary-muted-text: ${theme.primaryMutedText};
        --lh-primary-text-soft-bg: ${theme.primaryTextSoftBg};
        --lh-primary-text-soft-bg-strong: ${theme.primaryTextSoftBgStrong};
        --lh-primary-soft-bg: ${theme.primarySoftBg};
        --lh-primary-soft-bg-strong: ${theme.primarySoftBgStrong};
        --lh-primary-soft-border: ${theme.primarySoftBorder};
        --lh-primary-focus-ring: ${theme.primaryFocusRing};
        --lh-secondary: ${theme.secondary};
        --lh-secondary-elevated: ${theme.secondaryElevated};
        --lh-secondary-hover: ${theme.secondaryHover};
        --lh-secondary-text: ${theme.secondaryText};
        --lh-secondary-muted-text: ${theme.secondaryMutedText};
        --lh-secondary-subtle-text: ${theme.secondarySubtleText};
        --lh-secondary-soft-bg: ${theme.secondarySoftBg};
        --lh-secondary-soft-bg-strong: ${theme.secondarySoftBgStrong};
        --lh-secondary-border: ${theme.secondaryBorder};
        --lh-secondary-border-strong: ${theme.secondaryBorderStrong};
        --lh-secondary-code-bg: ${theme.secondaryCodeBg};
        --lh-danger: ${theme.danger};
        --lh-danger-hover: ${theme.dangerHover};
        --lh-danger-text: ${theme.dangerText};
        --lh-danger-soft-bg: ${theme.dangerSoftBg};
        --lh-danger-border: ${theme.dangerBorder};
        --lh-link: ${answerLinkColor};
        --lh-call-track-start: ${theme.callTrackStart};
        --lh-call-track-end: ${theme.callTrackEnd};
        --lh-call-track-text: ${theme.callTrackText};
        --lh-call-track-glow: ${theme.callTrackGlow};
        --lh-call-track-hover-overlay: ${theme.callTrackHoverOverlay};
        --lh-radius-bar: ${shapeTokens.bar};
        --lh-radius-card: ${shapeTokens.card};
        --lh-radius-input: ${shapeTokens.input};
        --lh-radius-pill: ${shapeTokens.pill};
        --lh-radius-button: ${shapeTokens.button};
        --lh-radius-bubble: ${shapeTokens.bubble};
        position: fixed;
        left: 50%;
        bottom: 24px;
        transform: translateX(-50%);
        z-index: 2147483000;
        width: min(90vw, 480px);
        overflow: visible;
        font-family: ${widgetFontFamily};
        animation: lh-fade-in-up 0.5s ease-out both;
        transition: left 500ms cubic-bezier(0.25,1,0.5,1),
                    bottom 500ms cubic-bezier(0.25,1,0.5,1),
                    width 500ms cubic-bezier(0.25,1,0.5,1),
                    transform 500ms cubic-bezier(0.25,1,0.5,1),
                    border-radius 500ms ease;
      }
      .lh-root.mounted {
        position: relative;
        left: auto;
        right: auto;
        bottom: auto;
        transform: none;
        width: fit-content;
        max-width: 100%;
        margin: 0;
      }
      .lh-root.mounted.center-layout {
        margin: 0 auto;
      }
      .lh-root.mounted:not(.center-layout) {
        margin-left: auto;
      }
      .lh-root.mounted.side-left:not(.center-layout) {
        margin-left: 0;
        margin-right: auto;
      }
      .lh-root.minimized {
        left: auto;
        right: 24px;
        bottom: 24px;
        transform: none;
        width: 132px;
        cursor: pointer;
        animation: lh-fade-in-corner 0.5s ease-out both;
      }
      .lh-root.side-left.minimized {
        left: 24px;
        right: auto;
      }
      .lh-root.mounted.minimized {
        left: auto;
        right: auto;
        bottom: auto;
      }
      .lh-root.minimized .lh-answer { display: none !important; }
      .lh-root.minimized .lh-bar {
        width: 100%;
        height: 52px;
        border-radius: var(--lh-radius-bar);
      }
      .lh-root.minimized .lh-panel { display: none; }
      .lh-root.minimized .lh-mini-btn { display: flex; }
      
      .lh-mini-btn {
        display: none;
        width: 100%;
        height: 100%;
        align-items: center;
        justify-content: center;
        gap: 10px;
        color: var(--lh-secondary-text);
        border-radius: var(--lh-radius-bar);
        cursor: pointer;
        padding: 0 16px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        white-space: nowrap;
      }
      .lh-mini-btn svg { width: 22px; height: 22px; }

      @keyframes lh-fade-in-up {
        0% { transform: translate(-50%, 20px); opacity: 0; }
        100% { transform: translate(-50%, 0); opacity: 1; }
      }
      @keyframes lh-fade-in-corner {
        0% { transform: translateY(20px); opacity: 0; }
        100% { transform: none; opacity: 1; }
      }
      .lh-answer {
        position: relative;
        margin-bottom: 12px;
        border-radius: var(--lh-radius-card);
        border: 1px solid var(--lh-secondary-border);
        background: var(--lh-secondary);
        box-shadow: 0 8px 40px rgba(0, 0, 0, 0.3);
        backdrop-filter: blur(16px);
        overflow: hidden;
      }
      .lh-answer-restore {
        display: none;
        align-items: center;
        gap: 8px;
        align-self: flex-end;
        margin-bottom: 12px;
        border: 1px solid var(--lh-secondary-border);
        border-radius: var(--lh-radius-pill);
        background: color-mix(in srgb, var(--lh-secondary) 92%, transparent);
        color: var(--lh-secondary-text);
        padding: 10px 14px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.01em;
        cursor: pointer;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
      }
      .lh-answer-restore:hover {
        background: var(--lh-secondary-hover);
      }
      .lh-answer-restore-icon {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
      }
      .lh-answer-restore-inline {
        appearance: none;
      }
      .lh-panel.lh-answer-restore-inline {
        flex: 0 0 52px;
        width: 52px;
        justify-content: center;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--lh-secondary-subtle-text);
        box-shadow: none;
      }
      .lh-panel.lh-answer-restore-inline:hover {
        color: var(--lh-secondary-text);
        background: var(--lh-secondary-soft-bg-strong);
      }
      .lh-call-control-btn.lh-answer-restore-inline {
        border-color: transparent;
      }
      .lh-answer-restore-inline span {
        display: none;
      }
      .lh-answer-restore-inline .lh-answer-restore-icon {
        width: 16px;
        height: 16px;
      }
      .lh-answer-close {
        position: absolute;
        top: 8px;
        inset-inline-end: 8px;
        width: 28px;
        height: 28px;
        border: 0;
        border-radius: var(--lh-radius-button);
        background: var(--lh-secondary-elevated);
        color: var(--lh-secondary-muted-text);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        box-shadow: 0 6px 20px rgba(0,0,0,0.28);
        z-index: 2;
        transition: background 200ms ease, color 200ms ease, transform 200ms ease;
      }
      .lh-answer-close.lh-answer-close-inline {
        top: 8px;
        inset-inline-end: 8px;
      }
      .lh-answer-close:hover {
        color: var(--lh-secondary-text);
        background: var(--lh-secondary-hover);
      }
      .lh-answer-close:active { transform: scale(0.96); }
      .lh-answer-close svg { width: 14px; height: 14px; }
      .lh-answer-body {
        max-height: 280px;
        overflow-y: auto;
        padding-block: 20px;
        padding-inline-start: 20px;
        padding-inline-end: 56px;
        font-size: 16px;
        font-weight: 300;
        line-height: 1.625;
        color: var(--lh-secondary-text);
        word-break: break-word;
      }
      .lh-answer-body.has-inline-close {
        padding-block-start: 48px;
        padding-inline-end: 20px;
      }
      .lh-lead-capture {
        padding: 12px 20px 14px;
      }
      .lh-lead-copy {
        margin: 0;
        font-size: 13px;
        line-height: 1.4;
        font-weight: 500;
        color: var(--lh-secondary-text);
      }
      .lh-lead-fields {
        display: flex;
        gap: 8px;
        align-items: center;
        flex-wrap: nowrap;
        margin-top: 10px;
      }
      .lh-lead-field {
        display: block;
        flex: 1 1 auto;
        min-width: 0;
      }
      .lh-lead-input {
        width: 100%;
        box-sizing: border-box;
        border: 1px solid var(--lh-secondary-border);
        border-radius: var(--lh-radius-pill);
        background: var(--lh-secondary-soft-bg-strong);
        color: var(--lh-secondary-text);
        padding: 10px 14px;
        font-size: 13px;
        outline: none;
      }
      .lh-lead-input::placeholder {
        color: var(--lh-secondary-subtle-text);
      }
      .lh-lead-input:focus {
        border-color: var(--lh-primary);
        box-shadow: 0 0 0 3px var(--lh-primary-focus-ring);
      }
      .lh-lead-actions {
        display: block;
        margin-top: 8px;
      }
      .lh-lead-error {
        display: none;
        font-size: 12px;
        color: #fca5a5;
      }
      .lh-lead-thanks {
        display: none;
        align-items: center;
        gap: 8px;
        margin-top: 2px;
        padding: 10px 12px;
        border-radius: var(--lh-radius-pill);
        background: rgba(34, 197, 94, 0.12);
        border: 1px solid rgba(34, 197, 94, 0.2);
        color: var(--lh-secondary-text);
        font-size: 12px;
        line-height: 1.35;
      }
      .lh-lead-thanks-dot {
        width: 8px;
        height: 8px;
        border-radius: 999px;
        background: #22c55e;
        box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.14);
        flex-shrink: 0;
      }
      .lh-lead-submit {
        border: 1px solid var(--lh-primary-text-soft-bg);
        border-radius: var(--lh-radius-pill);
        background: var(--lh-primary);
        color: var(--lh-primary-text);
        box-shadow: 0 1px 3px rgba(0,0,0,0.08);
        padding: 10px 16px;
        min-width: 72px;
        min-height: 38px;
        font-size: 12px;
        font-weight: 600;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        align-self: center;
        cursor: pointer;
        transition: transform 180ms ease, opacity 180ms ease;
        white-space: nowrap;
      }
      .lh-lead-submit:hover {
        transform: translateY(-1px);
        background: var(--lh-primary-hover);
      }
      .lh-lead-submit:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }
      .lh-answer-body > :first-child,
      .lh-msg.assistant > :first-child {
        margin-top: 0;
      }
      .lh-answer-body > :last-child,
      .lh-msg.assistant > :last-child {
        margin-bottom: 0;
      }
      .lh-answer-body p,
      .lh-answer-body ul,
      .lh-answer-body ol,
      .lh-answer-body pre,
      .lh-answer-body blockquote,
      .lh-msg.assistant p,
      .lh-msg.assistant ul,
      .lh-msg.assistant ol,
      .lh-msg.assistant pre,
      .lh-msg.assistant blockquote {
        margin: 0 0 10px;
      }
      .lh-answer-body ul,
      .lh-answer-body ol,
      .lh-msg.assistant ul,
      .lh-msg.assistant ol {
        padding-inline-start: 20px;
      }
      .lh-answer-body li,
      .lh-msg.assistant li {
        margin: 4px 0;
      }
      .lh-answer-body pre,
      .lh-msg.assistant pre {
        overflow-x: auto;
        padding: 10px 12px;
        border-radius: 10px;
        background: var(--lh-secondary-code-bg);
        color: var(--lh-secondary-text);
        border: 1px solid var(--lh-secondary-border);
      }
      .lh-msg {
        margin: 12px 0;
        padding: 16px 20px;
        border-radius: var(--lh-radius-bubble);
        border: 1px solid var(--lh-secondary-border);
        font-size: 16px;
        line-height: 1.625;
      }
      .lh-msg.user {
        background: var(--lh-primary-soft-bg);
        border-color: var(--lh-primary-soft-border);
        color: var(--lh-secondary-text);
        font-weight: 300;
        backdrop-filter: blur(4px);
      }
      .lh-msg.assistant {
        background: var(--lh-secondary-elevated);
        border-color: var(--lh-secondary-border-strong);
        color: var(--lh-secondary-text);
        font-weight: 300;
        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.2);
      }
      .lh-msg.assistant code,
      .lh-answer-body code {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        background: var(--lh-secondary-soft-bg-strong);
        border-radius: 6px;
        padding: 1px 4px;
        font-size: 12px;
      }
      .lh-msg.assistant pre code,
      .lh-answer-body pre code {
        background: transparent;
        padding: 0;
        color: inherit;
      }
      .lh-answer-body blockquote,
      .lh-msg.assistant blockquote {
        padding-inline-start: 12px;
        border-inline-start: 3px solid var(--lh-secondary-border-strong);
        color: var(--lh-secondary-subtle-text);
      }
      .lh-answer-body a,
      .lh-msg.assistant a { color: var(--lh-link); }
      .lh-answer-body img,
      .lh-msg.assistant img {
        display: block;
        width: auto;
        max-width: 100%;
        max-height: 180px;
        height: auto;
        margin: 12px 0;
        border-radius: 16px;
        border: 1px solid var(--lh-secondary-border);
        background: transparent;
        object-fit: contain;
      }
      .lh-msg.navigate {
        background: transparent;
        border: none;
        box-shadow: none;
        padding: 2px 0 0;
        margin: 0;
        text-align: center;
      }
      .lh-msg-navigate-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: min(100%, 260px);
        min-width: 0;
        padding: 4px 10px;
        border-radius: 999px;
        border: 1px solid var(--lh-secondary-border);
        background: color-mix(in srgb, var(--lh-secondary-soft-bg) 88%, transparent);
        white-space: nowrap;
      }
      .lh-msg-navigate-icon-wrap {
        width: 14px;
        height: 14px;
        color: var(--lh-primary);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        opacity: 0.78;
      }
      .lh-msg-navigate-icon {
        width: 12px;
        height: 12px;
      }
      .lh-msg-navigate-label {
        font-size: 10px;
        line-height: 1;
        font-weight: 600;
        letter-spacing: 0.01em;
        color: var(--lh-secondary-subtle-text);
      }
      .lh-msg-navigate-target {
        max-width: 170px;
        min-width: 0;
        font-size: 11px;
        line-height: 1.1;
        font-weight: 600;
        color: var(--lh-secondary-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .lh-followup-group {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px 8px;
        margin-top: 6px;
      }
      .lh-followup-label {
        display: inline-flex;
        align-items: center;
        height: 22px;
        color: var(--lh-secondary-subtle-text);
        font-size: 10px;
        line-height: 1;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        white-space: nowrap;
      }
      .lh-followup-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .lh-followup-chip {
        border: 1px solid var(--lh-secondary-border);
        background: var(--lh-secondary-soft-bg);
        color: var(--lh-secondary-text);
        border-radius: 12px;
        padding: 6px 10px;
        font-size: 11px;
        line-height: 1.1;
        letter-spacing: -0.01em;
        cursor: pointer;
        transition: background 160ms ease, border-color 160ms ease, transform 160ms ease;
        white-space: nowrap;
        max-width: 100%;
      }
      .lh-followup-chip:hover {
        background: var(--lh-secondary-soft-bg-strong);
        border-color: var(--lh-secondary-border-strong);
        transform: translateY(-1px);
      }
      .lh-followup-chip:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none;
      }

      .lh-callout-chip {
        margin: 0 auto 10px;
        width: fit-content;
        max-width: min(90vw, 420px);
        padding: 8px 14px;
        display: flex;
        align-items: center;
        gap: 6px;
        border-radius: var(--lh-radius-pill);
        background: var(--lh-secondary);
        color: var(--lh-secondary-text);
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.01em;
        box-shadow: 0 10px 24px rgba(0,0,0,0.22);
        border: 1px solid var(--lh-secondary-border);
        backdrop-filter: blur(12px);
        opacity: 0;
        transform: translateY(8px);
        pointer-events: none;
        transition: opacity 220ms ease, transform 220ms ease;
      }
      .lh-callout-chip.visible {
        opacity: 1;
        transform: translateY(0);
      }
      .lh-callout-chip img {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
        object-fit: contain;
        filter: brightness(1.05);
      }
      .lh-callout-chip span {
        display: block;
      }

      /* \u2500\u2500 Command Bar \u2500\u2500 */
      .lh-bar {
        position: relative;
        width: min(63vw, 336px);
        margin: 0 auto;
        height: 52px;
        background: var(--lh-secondary);
        border-radius: var(--lh-radius-bar);
        padding: 6px;
        box-shadow: 0 8px 40px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        border: 1px solid var(--lh-secondary-border);
        backdrop-filter: blur(16px);
        transition: all 500ms ease-out;
        z-index: 1;
        animation: lh-reveal-bar 0.7s 0.2s cubic-bezier(0.2,0.8,0.2,1) both;
        -webkit-backface-visibility: hidden;
        backface-visibility: hidden;
      }
      @media (max-width: 640px) {
        .lh-bar {
          width: min(82vw, 336px);
        }
      }
      @keyframes lh-reveal-bar {
        0% { clip-path: inset(0 calc(100% - 54px) 0 0 round var(--lh-radius-bar)); }
        100% { clip-path: inset(0 0 0 0 round var(--lh-radius-bar)); }
      }

      /* \u2500\u2500 Circular loader \u2500\u2500 */
      .lh-loader {
        width: 14px;
        height: 14px;
        flex-shrink: 0;
        border: 2px solid var(--lh-secondary-border-strong);
        border-top-color: currentColor;
        border-radius: 50%;
        animation: lh-spin 0.8s linear infinite;
        display: none;
      }
      .lh-loader.visible { display: block; }
      .lh-chat-icon.loading svg { display: none; }
      .lh-chat-icon.loading .lh-loader { display: block; }
      .lh-chat-icon.cancel .lh-chat-bubble-icon,
      .lh-chat-icon.cancel .lh-loader { display: none; }
      .lh-chat-icon.cancel .lh-chat-cancel-icon { display: block; }
      .lh-send.loading svg { display: none; }
      .lh-send.loading .lh-loader {
        display: block;
        border-color: var(--lh-secondary-border-strong);
        border-top-color: currentColor;
      }
      @keyframes lh-spin {
        to { transform: rotate(360deg); }
      }

      /* \u2500\u2500 Panel (shared) \u2500\u2500 */
      .lh-panel {
        position: relative;
        box-sizing: border-box;
        height: 100%;
        border-radius: var(--lh-radius-bar);
        display: flex;
        align-items: center;
        cursor: pointer;
        overflow: hidden;
        transition: flex-grow 500ms cubic-bezier(0.25,1,0.5,1),
                    background 500ms ease,
                    color 500ms ease,
                    box-shadow 500ms ease,
                    padding 500ms ease;
        padding: 0 12px;
      }

      /* Active panel (primary, expanded) */
      .lh-panel.active {
        flex-grow: 1;
        background: var(--lh-primary);
        color: var(--lh-primary-text);
        box-shadow: 0 2px 12px rgba(0,0,0,0.12);
        padding: 0 12px;
      }
      .lh-panel.calling {
        overflow: visible;
      }
      .lh-panel.in-call {
        background: var(--lh-primary);
        animation: lh-call-pulse 2s ease-in-out infinite;
      }
      @keyframes lh-call-pulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(var(--lh-primary-rgb, 99, 102, 241), 0.4); }
        50% { box-shadow: 0 0 0 8px rgba(var(--lh-primary-rgb, 99, 102, 241), 0); }
      }

      /* Inactive panel (secondary, icon-only) */
      .lh-panel.inactive {
        flex-grow: 0;
        flex-shrink: 0;
        width: 60px;
        justify-content: center;
        padding: 0;
        background: transparent;
        color: var(--lh-secondary-subtle-text);
        box-shadow: none;
      }
      .lh-panel.inactive:hover {
        color: var(--lh-secondary-text);
        background: var(--lh-secondary-soft-bg-strong);
      }
      .lh-panel.inactive.end-call {
        width: 60px;
        padding: 6px;
        color: var(--lh-danger-text);
        background: transparent;
        box-shadow: none;
      }
      .lh-panel.inactive.end-call:hover {
        color: var(--lh-danger-text);
        background: transparent;
        box-shadow: none;
      }
      .lh-panel.cancel-only:hover {
        color: #ef4444;
        background: rgba(239,68,68,0.12);
      }

      /* \u2500\u2500 Icons \u2500\u2500 */
      .lh-icon-wrap {
        position: relative;
        flex-shrink: 0;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 500ms ease;
      }
      .lh-mic-icon,
      .lh-red-dot-wrap {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 500ms cubic-bezier(0.16, 1, 0.3, 1), opacity 500ms cubic-bezier(0.16, 1, 0.3, 1);
      }
      .lh-mic-icon {
        background: var(--lh-primary-text-soft-bg);
        border-radius: 9999px;
        transform: scale(1);
        opacity: 1;
      }
      .lh-mic-icon svg,
      .lh-chat-icon svg {
        width: 20px;
        height: 20px;
        transition: color 500ms ease;
      }
      .lh-panel.active .lh-mic-icon svg { color: var(--lh-primary-text); }
      .lh-panel.inactive .lh-mic-icon svg { color: currentColor; }
      .lh-panel.active .lh-chat-icon svg { stroke: var(--lh-primary-text); }
      .lh-panel.inactive .lh-chat-icon svg { stroke: currentColor; }

      /* Red recording dot */
      .lh-red-dot-wrap { transform: scale(0.3); opacity: 0; pointer-events: none; }
      .lh-red-dot-wrap.visible { transform: scale(1); opacity: 1; }
      .lh-mic-icon.hidden { transform: scale(0.3); opacity: 0; }
      .lh-red-dot {
        width: 14px; height: 14px;
        background: #ef4444;
        border-radius: 9999px;
        box-shadow: 0 0 8px rgba(239,68,68,0.8);
        z-index: 1;
      }
      .lh-red-dot-ping {
        position: absolute;
        inset: 0;
        border-radius: 9999px;
        border: 2px solid rgba(239,68,68,0.5);
        animation: lh-subtle-ping 1.5s cubic-bezier(0,0,0.2,1) infinite;
      }
      @keyframes lh-subtle-ping {
        0% { transform: scale(1); opacity: 0.75; }
        75%,100% { transform: scale(1.8); opacity: 0; }
      }

      /* Chat icon */
      .lh-chat-icon {
        flex-shrink: 0;
        width: 36px; height: 36px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 300ms ease;
      }
      .lh-chat-cancel-icon { display: none; }
      .lh-chat-end-call-icon { display: none; }
      .lh-chat-icon svg { width: 22px; height: 22px; }
      .lh-panel:hover .lh-chat-icon { transform: scale(1.1); }
      .lh-chat-icon.end-call .lh-chat-bubble-icon,
      .lh-chat-icon.end-call .lh-chat-cancel-icon,
      .lh-chat-icon.end-call .lh-loader {
        display: none;
      }
      .lh-chat-icon.end-call .lh-chat-end-call-icon {
        display: block;
      }
      .lh-panel.inactive.end-call .lh-chat-icon {
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        padding: 10px;
        border-radius: 9999px;
        background: var(--lh-danger);
        box-shadow: inset 0 0 0 1px var(--lh-danger-border);
      }
      .lh-panel.inactive.end-call:hover .lh-chat-icon {
        background: var(--lh-danger-hover);
      }
      .lh-chat-icon.end-call svg {
        width: 18px;
        height: 18px;
      }

      /* \u2500\u2500 Voice label \u2500\u2500 */
      .lh-voice-label {
        position: relative;
        z-index: 1;
        flex-grow: 1;
        height: 100%;
        display: flex;
        align-items: center;
        overflow: hidden;
        margin: 0 12px;
        transition: max-width 500ms ease, opacity 500ms ease;
        mask-image: linear-gradient(to right, black 80%, transparent 100%);
        -webkit-mask-image: linear-gradient(to right, black 80%, transparent 100%);
      }
      .lh-root[dir="rtl"] .lh-voice-label {
        mask-image: none;
        -webkit-mask-image: none;
      }
      .lh-panel.active .lh-voice-label { max-width: calc(100% - 76px); opacity: 1; }
      .lh-panel.active .lh-voice-label.has-trailing-action {
        max-width: calc(100% - 100px);
      }
      .lh-panel.active .lh-voice-label.has-call-controls {
        max-width: calc(100% - 114px);
      }
      .lh-panel.active .lh-voice-label.has-active-waves {
        max-width: calc(100% - 126px);
      }
      .lh-panel.active .lh-voice-label.has-active-waves.has-call-controls {
        max-width: calc(100% - 138px);
      }
      .lh-panel.active .lh-voice-label.has-active-waves.has-inline-answer {
        max-width: calc(100% - 176px);
      }
      .lh-panel.inactive .lh-voice-label { max-width: 0; opacity: 0; margin: 0; }
      .lh-voice-label-text {
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 12px;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        white-space: nowrap;
        transition: transform 500ms ease, opacity 500ms ease;
        transform: translateX(0);
        opacity: 1;
        unicode-bidi: plaintext;
      }
      .lh-voice-label-text.hidden { transform: translateX(-16px); opacity: 0; }
      .lh-root[dir="rtl"] .lh-voice-label-text.hidden { transform: translateX(16px); }
      .lh-voice-label-text.call-status {
        font-family: inherit;
        font-size: 13px;
        font-weight: 600;
        text-transform: none;
        letter-spacing: 0.01em;
      }

      /* Word animation keyframes - matching Obsidian */
      @keyframes lh-word-enter {
        0% { opacity: 0; transform: translateY(15px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes lh-word-exit {
        0% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-15px); }
      }

      .lh-transcript {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        white-space: nowrap;
        transition: opacity 500ms ease, transform 500ms ease;
        pointer-events: none;
        opacity: 0;
        transform: translateX(8px);
      }
      .lh-transcript.visible { opacity: 1; transform: translateX(0); }
      .lh-root[dir="rtl"] .lh-transcript {
        transform: translateX(-8px);
      }

      /* Word block styling - matching Obsidian */
      .lh-word-block {
        position: absolute;
        inset-inline-start: 0;
        display: flex;
        align-items: center;
        font-size: 16px;
        color: var(--lh-primary-muted-text);
        letter-spacing: -0.025em;
        font-weight: 500;
        white-space: nowrap;
        animation: lh-word-enter 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .lh-word-block.exiting {
        animation: lh-word-exit 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }

      /* \u2500\u2500 Listening wave bars \u2500\u2500 */
      .lh-listening-group {
        position: absolute;
        inset-inline-end: 14px;
        top: 0; bottom: 0;
        display: flex;
        align-items: center;
        gap: 4px;
        z-index: 1;
        transition: opacity 500ms ease, transform 500ms ease;
        opacity: 0;
        transform: translateX(16px);
        pointer-events: none;
      }
      .lh-listening-group.visible { opacity: 1; transform: translateX(0); }
      .lh-listening-group.in-call {
        inset-inline-end: 56px;
      }
      .lh-listening-group.in-call.has-inline-answer {
        inset-inline-end: 96px;
      }
      .lh-root[dir="rtl"] .lh-listening-group {
        transform: translateX(-16px);
      }
      .lh-voice-send-cancel {
        position: absolute;
        inset-inline-end: 12px;
        top: 50%;
        width: 34px;
        height: 34px;
        border: 0;
        border-radius: var(--lh-radius-button);
        background: var(--lh-primary-text-soft-bg);
        color: var(--lh-primary-text);
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        pointer-events: none;
        transform: translateY(-50%) scale(0.92);
        transition: opacity 180ms ease, transform 180ms ease, background 180ms ease;
        z-index: 2;
        cursor: pointer;
      }
      .lh-voice-send-cancel.visible {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(-50%) scale(1);
      }
      .lh-voice-send-cancel:hover {
        background: var(--lh-primary-text-soft-bg-strong);
      }
      .lh-voice-send-cancel:active {
        transform: translateY(-50%) scale(0.96);
      }
      .lh-voice-send-cancel svg {
        width: 16px;
        height: 16px;
      }
      .lh-call-controls {
        position: absolute;
        inset-inline-end: 12px;
        top: 50%;
        display: flex;
        align-items: center;
        gap: 6px;
        opacity: 0;
        pointer-events: none;
        transform: translateY(-50%) scale(0.96);
        transition: opacity 180ms ease, transform 180ms ease;
        z-index: 2;
      }
      .lh-call-controls.visible {
        opacity: 1;
        pointer-events: auto;
        transform: translateY(-50%) scale(1);
      }
      .lh-call-control-btn {
        width: 34px;
        height: 34px;
        border: 1px solid transparent;
        border-radius: var(--lh-radius-button);
        background: var(--lh-primary-text-soft-bg);
        color: var(--lh-primary-text);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
      }
      .lh-call-control-btn:hover {
        transform: translateY(-1px);
        background: var(--lh-primary-text-soft-bg-strong);
      }
      .lh-call-control-btn:active {
        transform: scale(0.96);
      }
      .lh-call-control-btn svg {
        width: 16px;
        height: 16px;
      }
      .lh-wave-bar {
        width: 4px;
        border-radius: 9999px;
        animation: lh-wave-bar 0.8s ease-in-out infinite;
      }
      @keyframes lh-wave-bar {
        0%,100% { transform: scaleY(0.4); }
        50% { transform: scaleY(1); }
      }

      /* \u2500\u2500 Chat form \u2500\u2500 */
      .lh-chat-form {
        position: absolute;
        top: 0; bottom: 0;
        inset-inline-start: 60px;
        inset-inline-end: 12px;
        display: flex;
        align-items: center;
        transition: opacity 500ms ease;
        opacity: 0;
        pointer-events: none;
      }
      .lh-chat-form.visible { opacity: 1; pointer-events: auto; }
      .lh-input {
        flex: 1;
        border: 0;
        background: transparent;
        outline: none;
        color: var(--lh-primary-text);
        font-size: 14px;
        min-width: 0;
        height: 100%;
        padding: 0 8px;
        text-align: start;
        unicode-bidi: plaintext;
      }
      .lh-input::placeholder { color: var(--lh-primary-muted-text); }
      .lh-send {
        width: 32px; height: 32px;
        border-radius: var(--lh-radius-button);
        border: 0;
        background: var(--lh-secondary);
        color: var(--lh-secondary-text);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        cursor: pointer;
        box-shadow: 0 2px 6px rgba(0,0,0,0.15);
        transition: transform 300ms ease, background 300ms ease;
      }
      .lh-send:hover { transform: scale(1.05); background: var(--lh-secondary-hover); }
      .lh-send:active { transform: scale(0.95); }
      .lh-send:disabled { opacity: 0.6; cursor: not-allowed; }
      .lh-send svg { width: 16px; height: 16px; }

      .lh-call-nudge {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        padding: 0 10px;
        opacity: 0;
        pointer-events: none;
        transition: opacity 240ms ease;
        z-index: 3;
      }
      .lh-call-nudge.visible {
        opacity: 1;
        pointer-events: auto;
      }
      .lh-call-track {
        position: relative;
        width: 100%;
        height: 40px;
        border-radius: var(--lh-radius-pill);
        background: linear-gradient(135deg, var(--lh-call-track-start), var(--lh-call-track-end));
        box-shadow: 0 8px 18px var(--lh-call-track-glow);
        border: 1px solid var(--lh-primary-soft-border);
        overflow: hidden;
      }
      .lh-call-track::after {
        content: '';
        position: absolute;
        top: -20%;
        bottom: -20%;
        left: -35%;
        width: 34%;
        background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.38), rgba(255,255,255,0));
        transform: skewX(-22deg);
        animation: lh-call-shine 2.2s ease-in-out infinite;
        pointer-events: none;
      }
      .lh-root[dir="rtl"] .lh-call-track::after {
        left: auto;
        right: -35%;
        transform: skewX(22deg);
      }
      @keyframes lh-call-shine {
        0% { transform: translateX(0) skewX(-22deg); opacity: 0; }
        12% { opacity: 1; }
        45% { transform: translateX(420%) skewX(-22deg); opacity: 0.95; }
        100% { transform: translateX(420%) skewX(-22deg); opacity: 0; }
      }
      .lh-call-label {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 0 16px;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        color: var(--lh-call-track-text);
        white-space: nowrap;
        user-select: none;
      }
      .lh-call-label svg {
        width: 14px;
        height: 14px;
        color: var(--lh-call-track-text);
        animation: none;
      }
      .lh-call-thumb {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        border: 0;
        border-radius: var(--lh-radius-pill);
        display: flex;
        align-items: center;
        justify-content: center;
        background: transparent;
        color: transparent;
        box-shadow: none;
        cursor: pointer;
        touch-action: manipulation;
        transition: transform 160ms ease, box-shadow 160ms ease;
      }
      .lh-call-thumb:hover {
        box-shadow: inset 0 0 0 999px var(--lh-call-track-hover-overlay);
      }
      .lh-call-thumb:active {
        transform: scale(0.985);
      }
      .lh-call-thumb svg {
        width: 0;
        height: 0;
      }

      /* Powered by footer */
      .lh-powered-by {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 3px;
        padding: 10px 16px;
        border-top: 1px solid var(--lh-secondary-border);
        font-size: 11px;
        color: var(--lh-secondary-subtle-text);
      }
      .lh-powered-by img {
        height: 12px;
        width: auto;
        opacity: 0.8;
      }
      .lh-root[dir="rtl"] .lh-send svg,
      .lh-root[dir="rtl"] .lh-call-label svg {
        transform: scaleX(-1);
      }
    `;
      const root = document.createElement("div");
      root.className = "lh-root";
      root.setAttribute("dir", config.textDirection === "rtl" ? "rtl" : "ltr");
      const calloutChip = document.createElement("div");
      calloutChip.className = "lh-callout-chip";
      calloutChip.innerHTML = '<img alt="AI" /><span>AI is trying to reach you. Ask it anything</span>';
      calloutChip.querySelector("img").src = getPublicAssetUrl("call-nudge-ai-icon.png");
      const answerCard = document.createElement("div");
      answerCard.className = "lh-answer";
      answerCard.style.display = "none";
      const answerCloseBtn = document.createElement("button");
      answerCloseBtn.type = "button";
      answerCloseBtn.className = "lh-answer-close";
      answerCloseBtn.setAttribute("aria-label", "Close answer");
      answerCloseBtn.innerHTML = ANSWER_CLOSE_ICON_SVG;
      const answerBody = document.createElement("div");
      answerBody.className = "lh-answer-body";
      const leadCapture = document.createElement("div");
      leadCapture.className = "lh-lead-capture";
      leadCapture.style.display = "none";
      const leadCard = document.createElement("div");
      leadCard.className = "lh-lead-card";
      const leadCopy = document.createElement("p");
      leadCopy.className = "lh-lead-copy";
      leadCopy.textContent = "Please leave your contact:";
      const leadFields = document.createElement("div");
      leadFields.className = "lh-lead-fields";
      const leadCaptureEmailWrap = document.createElement("label");
      leadCaptureEmailWrap.className = "lh-lead-field";
      const leadCaptureEmail = document.createElement("input");
      leadCaptureEmail.className = "lh-lead-input";
      leadCaptureEmail.type = "email";
      leadCaptureEmail.dir = "ltr";
      leadCaptureEmail.placeholder = "Email address";
      leadCaptureEmail.autocomplete = "email";
      leadCaptureEmailWrap.appendChild(leadCaptureEmail);
      const leadCapturePhoneWrap = document.createElement("label");
      leadCapturePhoneWrap.className = "lh-lead-field";
      const leadCapturePhone = document.createElement("input");
      leadCapturePhone.className = "lh-lead-input";
      leadCapturePhone.type = "tel";
      leadCapturePhone.dir = "ltr";
      leadCapturePhone.placeholder = "Phone number";
      leadCapturePhone.autocomplete = "tel";
      leadCapturePhoneWrap.appendChild(leadCapturePhone);
      leadFields.appendChild(leadCaptureEmailWrap);
      leadFields.appendChild(leadCapturePhoneWrap);
      const leadCaptureSubmit = document.createElement("button");
      leadCaptureSubmit.type = "button";
      leadCaptureSubmit.className = "lh-lead-submit";
      leadCaptureSubmit.textContent = "Send";
      leadFields.appendChild(leadCaptureSubmit);
      const leadActions = document.createElement("div");
      leadActions.className = "lh-lead-actions";
      const leadCaptureError = document.createElement("div");
      leadCaptureError.className = "lh-lead-error";
      const leadCaptureThanks = document.createElement("div");
      leadCaptureThanks.className = "lh-lead-thanks";
      const leadCaptureThanksDot = document.createElement("div");
      leadCaptureThanksDot.className = "lh-lead-thanks-dot";
      const leadCaptureThanksText = document.createElement("div");
      leadCaptureThanksText.textContent = state.leadForm.submittedMessage;
      leadCaptureThanks.appendChild(leadCaptureThanksDot);
      leadCaptureThanks.appendChild(leadCaptureThanksText);
      leadActions.appendChild(leadCaptureError);
      leadCard.appendChild(leadCopy);
      leadCard.appendChild(leadFields);
      leadCard.appendChild(leadActions);
      leadCard.appendChild(leadCaptureThanks);
      leadCapture.appendChild(leadCard);
      const poweredBy = document.createElement("div");
      poweredBy.className = "lh-powered-by";
      const poweredByLogo = document.createElement("img");
      poweredByLogo.alt = "LandingHero.AI";
      poweredByLogo.src = getLogoUrl(true);
      poweredBy.appendChild(document.createTextNode("Powered by "));
      poweredBy.appendChild(poweredByLogo);
      answerCard.appendChild(answerCloseBtn);
      answerCard.appendChild(answerBody);
      answerCard.appendChild(leadCapture);
      answerCard.appendChild(poweredBy);
      const answerRestoreBtn = document.createElement("button");
      answerRestoreBtn.type = "button";
      answerRestoreBtn.className = "lh-answer-restore";
      answerRestoreBtn.setAttribute("aria-label", "Restore answer");
      answerRestoreBtn.innerHTML = ANSWER_RESTORE_ICON_SVG + "<span>Show Answer</span>";
      const bar = document.createElement("div");
      bar.className = "lh-bar";
      const voicePanel = document.createElement("div");
      voicePanel.className = "lh-panel active";
      const voiceIconWrap = document.createElement("div");
      voiceIconWrap.className = "lh-icon-wrap";
      const micIcon = document.createElement("div");
      micIcon.className = "lh-mic-icon";
      micIcon.innerHTML = '<svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>';
      const redDotWrap = document.createElement("div");
      redDotWrap.className = "lh-red-dot-wrap";
      redDotWrap.innerHTML = '<div class="lh-red-dot"></div><div class="lh-red-dot-ping"></div>';
      voiceIconWrap.appendChild(micIcon);
      voiceIconWrap.appendChild(redDotWrap);
      const voiceLabel = document.createElement("div");
      voiceLabel.className = "lh-voice-label";
      const voiceLabelText = document.createElement("span");
      voiceLabelText.className = "lh-voice-label-text";
      voiceLabelText.setAttribute("dir", "auto");
      voiceLabelText.textContent = String(config.expandedAssistantLabel || "Tap and Ask AI").trim() || "Tap and Ask AI";
      const transcript = document.createElement("div");
      transcript.className = "lh-transcript";
      voiceLabel.appendChild(voiceLabelText);
      voiceLabel.appendChild(transcript);
      const listeningGroup = document.createElement("div");
      listeningGroup.className = "lh-listening-group";
      const listeningBars = [];
      var waveColors = theme.waveColors;
      var callWaveColors = [
        theme.danger,
        theme.dangerHover,
        theme.danger,
        theme.dangerHover,
        theme.danger,
        theme.dangerHover,
        theme.danger,
        theme.dangerHover
      ];
      var waveHeights = [12, 16, 20, 24, 20, 16, 12, 8];
      waveColors.forEach(function(color, i) {
        var b2 = document.createElement("div");
        b2.className = "lh-wave-bar";
        b2.style.height = waveHeights[i] + "px";
        b2.style.background = color;
        b2.style.animationDelay = i * 0.1 + "s";
        listeningBars.push(b2);
        listeningGroup.appendChild(b2);
      });
      voicePanel.appendChild(voiceIconWrap);
      voicePanel.appendChild(voiceLabel);
      voicePanel.appendChild(listeningGroup);
      const voiceSendCancelBtn = document.createElement("button");
      voiceSendCancelBtn.type = "button";
      voiceSendCancelBtn.className = "lh-voice-send-cancel";
      voiceSendCancelBtn.setAttribute("aria-label", "Cancel sending voice message");
      voiceSendCancelBtn.innerHTML = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18"/></svg>';
      voicePanel.appendChild(voiceSendCancelBtn);
      const callControls = document.createElement("div");
      callControls.className = "lh-call-controls";
      const callMuteBtn = document.createElement("button");
      callMuteBtn.type = "button";
      callMuteBtn.className = "lh-call-control-btn";
      callMuteBtn.setAttribute("aria-label", "Mute call");
      callMuteBtn.title = "Mute call";
      callMuteBtn.innerHTML = '<svg class="lh-call-mute-on" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg><svg class="lh-call-mute-off" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" style="display:none"><path stroke-linecap="round" stroke-linejoin="round" d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path stroke-linecap="round" stroke-linejoin="round" d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
      const callMuteIconOn = callMuteBtn.querySelector(".lh-call-mute-on");
      const callMuteIconOff = callMuteBtn.querySelector(".lh-call-mute-off");
      callControls.appendChild(callMuteBtn);
      voicePanel.appendChild(callControls);
      const callNudge = document.createElement("div");
      callNudge.className = "lh-call-nudge";
      callNudge.innerHTML = '<div class="lh-call-track"><div class="lh-call-label">Pick up call <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-5-5 5 5-5 5"/></svg></div><button type="button" class="lh-call-thumb" aria-label="Pick up call"></button></div>';
      const callNudgeThumb = callNudge.querySelector(".lh-call-thumb");
      voicePanel.appendChild(callNudge);
      const chatPanel = document.createElement("div");
      chatPanel.className = "lh-panel inactive";
      const chatIcon = document.createElement("div");
      chatIcon.className = "lh-chat-icon";
      chatIcon.innerHTML = '<svg class="lh-chat-bubble-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg><svg class="lh-chat-cancel-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.4"><path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18"/></svg><svg class="lh-chat-end-call-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"></path></svg><div class="lh-loader"></div>';
      const chatForm = document.createElement("div");
      chatForm.className = "lh-chat-form";
      const input = document.createElement("input");
      input.className = "lh-input";
      input.type = "text";
      input.dir = config.textDirection === "rtl" ? "rtl" : "ltr";
      input.placeholder = config.placeholder;
      input.autocomplete = "off";
      const sendBtn = document.createElement("button");
      sendBtn.type = "button";
      sendBtn.className = "lh-send";
      sendBtn.innerHTML = '<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/></svg><div class="lh-loader"></div>';
      chatForm.appendChild(input);
      chatForm.appendChild(sendBtn);
      chatPanel.appendChild(chatIcon);
      chatPanel.appendChild(chatForm);
      const miniBtn = document.createElement("div");
      miniBtn.className = "lh-mini-btn";
      miniBtn.innerHTML = '<svg fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg><span>' + (String(config.assistantLabel || "Ask AI").trim() || "Ask AI").toUpperCase() + "</span>";
      bar.appendChild(voicePanel);
      bar.appendChild(chatPanel);
      bar.appendChild(miniBtn);
      root.appendChild(calloutChip);
      root.appendChild(answerCard);
      root.appendChild(answerRestoreBtn);
      root.appendChild(bar);
      shadow.appendChild(style);
      shadow.appendChild(root);
      return {
        host: container,
        root,
        calloutChip,
        answerCard,
        answerCloseBtn,
        answerRestoreBtn,
        answerBody,
        leadCapture,
        leadCaptureEmailWrap,
        leadCapturePhoneWrap,
        leadCaptureEmail,
        leadCapturePhone,
        leadCaptureError,
        leadCaptureSubmit,
        leadCaptureThanks,
        leadCopy,
        poweredByLogo,
        bar,
        voicePanel,
        chatPanel,
        chatIcon,
        micIcon,
        redDotWrap,
        voiceLabel,
        voiceLabelText,
        transcript,
        listeningGroup,
        listeningBars,
        defaultWaveColors: waveColors,
        callWaveColors,
        voiceSendCancelBtn,
        callControls,
        callMuteBtn,
        callMuteIconOn,
        callMuteIconOff,
        callNudge,
        callNudgeThumb,
        chatForm,
        input,
        sendBtn,
        miniBtn
      };
    }
    return {
      render,
      createRoot
    };
  }

  // src/assistant-widget/widget-ui-p2-bindings.js
  function createWidgetUiP2Bindings(dependencies) {
    const {
      state,
      render,
      getConfig,
      getCallNudgePickupAnimationMs,
      isIosWebkitBrowser,
      unlockAudioPlayback,
      beginCallGreetingFlow,
      clearCallNudgeHideTimer,
      permanentlyDismissCallNudge,
      showGreetingCardAfterPickup,
      greetAfterCallPickup,
      markUserInteraction,
      closeAnswerCard,
      closeVoiceMode,
      cancelPendingVoiceSubmit,
      applyOwnerLowCreditsLock,
      switchToVoiceMode,
      stopCurrentAudioPlayback,
      interruptVoiceSessionTurn,
      startVoiceCapture,
      stopVoiceCapture,
      startCall,
      endCall,
      canCancelVoiceInput,
      cancelActiveVoiceSession,
      setCallMuted,
      restoreMinimizedAnswerCard,
      restoreGreetingFollowUpSuggestionsForEmptyChat,
      submitLeadCapture,
      sendAssistantRequest
    } = dependencies;
    function switchToChatMode(elements) {
      if (state.billingBlocked) {
        state.mode = "text";
        state.answerCardOpen = false;
        render(elements);
        return;
      }
      if (state.mode !== "text") {
        closeVoiceMode(elements);
      }
      state.mode = "text";
      state.answerCardOpen = true;
      restoreGreetingFollowUpSuggestionsForEmptyChat();
      render(elements);
      setTimeout(function() {
        elements.input.focus();
      }, 60);
    }
    function bindOutsideDismiss(elements) {
      elements.answerCloseBtn.addEventListener("click", function(event) {
        event.stopPropagation();
        closeAnswerCard(elements);
      });
      if (elements.answerRestoreBtn) {
        elements.answerRestoreBtn.addEventListener("click", function(event) {
          event.preventDefault();
          event.stopPropagation();
          restoreMinimizedAnswerCard(elements);
        });
      }
    }
    function resolveAnchorFromEvent(event) {
      var path = typeof event.composedPath === "function" ? event.composedPath() : [];
      for (var i = 0; i < path.length; i += 1) {
        var node = path[i];
        if (node && node.tagName && String(node.tagName).toLowerCase() === "a") {
          return node;
        }
      }
      if (event.target && typeof event.target.closest === "function") {
        return event.target.closest("a");
      }
      return null;
    }
    function bindAnswerLinkInteractions(elements) {
      elements.answerBody.addEventListener("click", function(event) {
        var anchor = resolveAnchorFromEvent(event);
        var config = getConfig();
        if (!anchor || typeof config.onNavigate !== "function") {
          return;
        }
        var href = String(anchor.getAttribute("href") || "").trim();
        if (!href) {
          return;
        }
        var handled = false;
        try {
          handled = config.onNavigate({
            href,
            title: String(anchor.getAttribute("title") || "").trim(),
            target: String(anchor.getAttribute("target") || "").trim(),
            text: String(anchor.textContent || "").trim()
          }) === true;
        } catch (error) {
          console.warn("[LandingHero Assistant] Link navigation handler failed", error);
        }
        if (!handled) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
      });
    }
    function resolveFollowUpButtonFromEvent(event) {
      if (!event || !event.target || typeof event.target.closest !== "function") {
        return null;
      }
      return event.target.closest("[data-follow-up-index]");
    }
    function bindSafariAudioUnlock(elements) {
      if (!isIosWebkitBrowser()) {
        return;
      }
      const tryUnlockFromTouch = function() {
        unlockAudioPlayback().catch(function(error) {
          console.warn("[LandingHero Assistant] Could not refresh iOS Safari audio unlock", error);
        });
      };
      elements.root.addEventListener("touchstart", tryUnlockFromTouch, { passive: true });
      elements.root.addEventListener("pointerdown", tryUnlockFromTouch);
      document.addEventListener("visibilitychange", function() {
        if (!document.hidden) {
          tryUnlockFromTouch();
        }
      });
      window.addEventListener("pageshow", function() {
        tryUnlockFromTouch();
      });
    }
    function bindCallNudgeInteractions(elements) {
      if (!elements.callNudgeThumb) {
        return;
      }
      const pickupCall = function(event) {
        if (!state.callNudgeVisible) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        clearCallNudgeHideTimer();
        const greetingFlowId = beginCallGreetingFlow();
        const unlockPromise = unlockAudioPlayback().catch(function(error) {
          console.warn("[LandingHero Assistant] Could not unlock audio during call pickup", error);
        });
        render(elements);
        setTimeout(function() {
          state.hasUserInteracted = true;
          state.suppressVoicePanelClickUntil = Date.now() + 1e3;
          permanentlyDismissCallNudge(elements);
          showGreetingCardAfterPickup(elements);
          unlockPromise.finally(function() {
            greetAfterCallPickup(elements, greetingFlowId);
          });
        }, getCallNudgePickupAnimationMs());
      };
      elements.callNudgeThumb.addEventListener("pointerdown", function(event) {
        if (!state.callNudgeVisible) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        unlockAudioPlayback().catch(function(error) {
          console.warn("[LandingHero Assistant] Could not unlock audio during call button press", error);
        });
      });
      elements.callNudgeThumb.addEventListener("click", pickupCall);
      elements.callNudge.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
      });
    }
    function bindTextModeInteractions(elements) {
      elements.miniBtn.addEventListener("click", function(event) {
        event.stopPropagation();
        if (!state.minimized) return;
        state.minimized = false;
        render(elements);
      });
      elements.voicePanel.addEventListener("click", function() {
        var config = getConfig();
        if (state.billingBlocked) {
          applyOwnerLowCreditsLock(elements, state.billingBlockedMessage);
          return;
        }
        if (!config.enableVoiceInput) return;
        if (Date.now() < state.suppressVoicePanelClickUntil) return;
        if (state.callNudgeVisible) return;
        markUserInteraction(elements);
        unlockAudioPlayback();
        if (state.callActive) {
          return;
        }
        if (state.mode !== "voice") {
          switchToVoiceMode(elements);
        }
        if (state.isSending) return;
        if (state.currentAudio || state.aiState === "speaking") {
          stopCurrentAudioPlayback(elements, "idle");
          interruptVoiceSessionTurn().finally(function() {
            startVoiceCapture(elements).catch(function(error) {
              console.error("[LandingHero Assistant] Could not restart voice mode after interrupting playback", error);
              state.aiState = "idle";
              render(elements);
            });
          });
          return;
        }
        if (state.isRecording) {
          stopVoiceCapture(elements, { commit: true, reason: "manual" });
          return;
        }
        startCall(elements).catch(function(error) {
          console.error("[LandingHero Assistant] Could not start call mode", error);
          state.aiState = "idle";
          render(elements);
        });
      });
      elements.callMuteBtn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        setCallMuted(!state.callMuted, elements);
      });
      elements.chatPanel.addEventListener("click", function() {
        if (state.callActive) {
          endCall(elements);
          return;
        }
        if (state.billingBlocked) {
          state.mode = "text";
          state.answerCardOpen = false;
          render(elements);
          return;
        }
        markUserInteraction(elements);
        if (state.mode === "text") {
          if (!state.answerCardOpen) {
            state.answerCardOpen = true;
            restoreGreetingFollowUpSuggestionsForEmptyChat();
            render(elements);
          }
          elements.input.focus();
          return;
        }
        if (canCancelVoiceInput()) {
          cancelActiveVoiceSession(elements);
          return;
        }
        switchToChatMode(elements);
      });
      elements.answerBody.addEventListener("click", function(event) {
        var button = resolveFollowUpButtonFromEvent(event);
        var suggestionIndex;
        var suggestion;
        if (!button) {
          return;
        }
        suggestionIndex = Number(button.getAttribute("data-follow-up-index"));
        suggestion = Number.isFinite(suggestionIndex) && suggestionIndex >= 0 && suggestionIndex < state.followUpSuggestions.length ? String(state.followUpSuggestions[suggestionIndex] || "").trim() : "";
        if (!suggestion || state.isSending || state.billingBlocked) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        markUserInteraction(elements);
        sendAssistantRequest(elements, suggestion, false);
      });
      elements.sendBtn.addEventListener("click", function() {
        var text = elements.input.value.trim();
        if (!text || state.isSending || state.billingBlocked) return;
        markUserInteraction(elements);
        elements.input.value = "";
        sendAssistantRequest(elements, text, false);
      });
      elements.voiceSendCancelBtn.addEventListener("click", function(event) {
        event.preventDefault();
        event.stopPropagation();
        cancelPendingVoiceSubmit(elements);
      });
      elements.input.addEventListener("keydown", function(event) {
        if (state.billingBlocked) {
          event.preventDefault();
          return;
        }
        markUserInteraction(elements);
        if (event.key === "Enter") {
          event.preventDefault();
          elements.sendBtn.click();
        }
      });
      elements.leadCaptureEmail.addEventListener("input", function(event) {
        state.leadForm.email = String(event.target?.value || "");
        if (state.leadForm.error) {
          state.leadForm.error = "";
          render(elements);
        }
      });
      elements.leadCapturePhone.addEventListener("input", function(event) {
        state.leadForm.phone = String(event.target?.value || "");
        if (state.leadForm.error) {
          state.leadForm.error = "";
          render(elements);
        }
      });
      elements.leadCaptureSubmit.addEventListener("click", function() {
        submitLeadCapture(elements);
      });
      [elements.leadCaptureEmail, elements.leadCapturePhone].forEach(function(inputEl) {
        inputEl.addEventListener("keydown", function(event) {
          if (event.key === "Enter") {
            event.preventDefault();
            submitLeadCapture(elements);
          }
        });
      });
    }
    return {
      switchToChatMode,
      bindOutsideDismiss,
      bindAnswerLinkInteractions,
      bindSafariAudioUnlock,
      bindCallNudgeInteractions,
      bindTextModeInteractions
    };
  }

  // src/assistant-widget.js
  (function() {
    const IFRAME_OVERLAY_WINDOW_NAME = "landinghero-assistant-overlay";
    if (window.LandingHeroAssistantWidgetLoaded) return;
    window.LandingHeroAssistantWidgetLoaded = true;
    try {
      if (window.self !== window.top && window.name === IFRAME_OVERLAY_WINDOW_NAME) {
        return;
      }
    } catch (_2) {
      return;
    }
    const scriptTag = document.currentScript;
    const globalConfig = window.LandingHeroAssistantConfig || {};
    function detectApiBaseUrl() {
      if (scriptTag?.src) {
        try {
          const url = new URL(scriptTag.src);
          return `${url.origin}/api`;
        } catch (_2) {
        }
      }
      return "https://api.landinghero.ai/api";
    }
    function normalizeLanguageCode(value) {
      const raw = String(value || "").trim();
      if (!raw) return "";
      const primaryCode = raw.split(",")[0].trim().split(";")[0].trim();
      const match = primaryCode.match(/^[A-Za-z]{2,3}/);
      return match ? match[0].toLowerCase() : "";
    }
    function getWebsiteLanguageCode() {
      return normalizeLanguageCode(document.documentElement?.lang);
    }
    function getBrowserLanguageCode() {
      const browserLanguages = Array.isArray(navigator.languages) ? navigator.languages : [];
      for (var i = 0; i < browserLanguages.length; i += 1) {
        const normalizedCode = normalizeLanguageCode(browserLanguages[i]);
        if (normalizedCode) {
          return normalizedCode;
        }
      }
      return normalizeLanguageCode(navigator.language || navigator.userLanguage);
    }
    function resolvePreferredLanguageCode() {
      return getWebsiteLanguageCode() || getBrowserLanguageCode() || "";
    }
    function resolvePrimaryGreetingLanguageCode() {
      const configuredLanguageSetting = normalizeGreetingLanguageSetting(
        config?.greetingLanguageCode,
        DEFAULT_GREETING_LANGUAGE_SETTING
      );
      if (configuredLanguageSetting !== DEFAULT_GREETING_LANGUAGE_SETTING) {
        return configuredLanguageSetting;
      }
      return normalizeGreetingLanguageCode(
        getBrowserLanguageCode(),
        DEFAULT_GREETING_LANGUAGE_CODE
      );
    }
    function normalizeTextDirection(value) {
      const normalized = String(value || "").trim().toLowerCase();
      if (normalized === "rtl" || normalized === "ltr") {
        return normalized;
      }
      return "";
    }
    function isRtlLanguageCode(languageCode) {
      return RTL_LANGUAGE_CODES.has(normalizeLanguageCode(languageCode));
    }
    function getWebsiteTextDirection() {
      var directValue = normalizeTextDirection(document.documentElement?.dir);
      if (directValue) {
        return directValue;
      }
      try {
        var rootDirection = normalizeTextDirection(window.getComputedStyle(document.documentElement).direction);
        if (rootDirection) {
          return rootDirection;
        }
      } catch (_2) {
      }
      try {
        if (document.body) {
          var bodyDirection = normalizeTextDirection(window.getComputedStyle(document.body).direction);
          if (bodyDirection) {
            return bodyDirection;
          }
        }
      } catch (_2) {
      }
      return "";
    }
    function resolvePreferredTextDirection(explicitDirection) {
      var normalizedExplicitDirection = normalizeTextDirection(explicitDirection);
      if (normalizedExplicitDirection) {
        return normalizedExplicitDirection;
      }
      var websiteDirection = getWebsiteTextDirection();
      if (websiteDirection) {
        return websiteDirection;
      }
      return isRtlLanguageCode(resolvePreferredLanguageCode()) ? "rtl" : "ltr";
    }
    function resolveDefaultSidePosition(textDirection) {
      return textDirection === "rtl" ? "left" : DEFAULT_SIDE_POSITION;
    }
    const DEFAULT_FONT_FAMILY = 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
    const DEFAULT_LINK_FALLBACK_COLOR = "#1f6feb";
    const DEFAULT_LIGHT_TEXT_COLOR = "#ffffff";
    const DEFAULT_DARK_TEXT_COLOR = "#111111";
    const DEFAULT_WIDGET_ASSET_BASE_URL = "https://assets.landinghero.app/public/widget-runtime";
    const VAD_WEB_VERSION = "0.0.29";
    const ONNX_RUNTIME_WEB_VERSION = "1.22.0";
    const BILLING_EVENT_NAME = "landinghero:widget-conversation-credits-charged";
    const BILLING_EVENT_TYPE = "landinghero-widget-conversation-credits-charged";
    const CSS_WIDE_FONT_KEYWORDS = /* @__PURE__ */ new Set([
      "inherit",
      "initial",
      "unset",
      "revert",
      "revert-layer"
    ]);
    const RTL_LANGUAGE_CODES = /* @__PURE__ */ new Set([
      "ar",
      "arc",
      "dv",
      "fa",
      "he",
      "iw",
      "ku",
      "ps",
      "sd",
      "ug",
      "ur",
      "yi"
    ]);
    function normalizeFontFamily(value, fallback) {
      var normalized = String(value || "").replace(/!important/gi, "").replace(/[{}]/g, " ").trim();
      if (!normalized) {
        return fallback;
      }
      var tokens = normalized.split(",").map(function(token) {
        return token.trim().replace(/^['"]|['"]$/g, "").replace(/[;{}]/g, "").trim();
      }).filter(Boolean).filter(function(token) {
        return !CSS_WIDE_FONT_KEYWORDS.has(token.toLowerCase());
      });
      if (!tokens.length) {
        return fallback;
      }
      var hasCustomFamily = tokens.some(function(token) {
        var normalizedToken = token.toLowerCase();
        return ![
          "serif",
          "sans-serif",
          "monospace",
          "system-ui",
          "ui-sans-serif",
          "ui-serif",
          "ui-monospace",
          "cursive",
          "fantasy",
          "emoji",
          "math",
          "fangsong"
        ].includes(normalizedToken);
      });
      if (!hasCustomFamily) {
        return fallback;
      }
      return tokens.map(function(token) {
        return token.includes(" ") && !/^".*"$/.test(token) && !/^'.*'$/.test(token) ? '"' + token + '"' : token;
      }).join(", ");
    }
    function normalizeWidgetAssetBaseUrl(value) {
      return String(value || "").trim().replace(/\/+$/, "") || DEFAULT_WIDGET_ASSET_BASE_URL;
    }
    function resolveWidgetRuntimeAssetUrls() {
      var assetBaseUrl = normalizeWidgetAssetBaseUrl(
        config?.assetBaseUrl || DEFAULT_WIDGET_ASSET_BASE_URL
      );
      var vadBaseUrl = assetBaseUrl + "/vad-web/" + VAD_WEB_VERSION;
      var onnxRuntimeBaseUrl = assetBaseUrl + "/onnxruntime-web/" + ONNX_RUNTIME_WEB_VERSION;
      return {
        assetBaseUrl,
        vadBundleUrl: vadBaseUrl + "/bundle.min.js",
        vadBaseAssetPath: vadBaseUrl + "/",
        onnxRuntimeScriptUrl: onnxRuntimeBaseUrl + "/ort.wasm.min.js",
        onnxRuntimeBasePath: onnxRuntimeBaseUrl + "/"
      };
    }
    function emitConversationCreditsCharged(sessionId, creditsAmount) {
      var normalizedSessionId = String(sessionId || "").trim();
      var normalizedCreditsAmount = Number(creditsAmount || 0);
      if (!normalizedSessionId || normalizedCreditsAmount <= 0) {
        return;
      }
      var payload = {
        type: BILLING_EVENT_TYPE,
        project_id: config.projectId,
        session_id: normalizedSessionId,
        credits_amount: normalizedCreditsAmount
      };
      try {
        window.dispatchEvent(
          new CustomEvent(BILLING_EVENT_NAME, {
            detail: payload
          })
        );
      } catch (error) {
        console.warn("[LandingHero Assistant] Failed to dispatch billing event", error);
      }
      if (window.parent && window.parent !== window) {
        try {
          window.parent.postMessage(payload, "*");
        } catch (error) {
          console.warn("[LandingHero Assistant] Failed to post billing message to parent", error);
        }
      }
    }
    function normalizeMountTarget(value) {
      if (value && typeof value === "object" && value.nodeType === 1) {
        return value;
      }
      var normalized = String(value || "").trim();
      return normalized || null;
    }
    function getHostPageFontFamily() {
      try {
        if (document.body) {
          var bodyFontFamily = window.getComputedStyle(document.body).fontFamily;
          var normalizedBodyFont = normalizeFontFamily(bodyFontFamily, "");
          if (normalizedBodyFont) {
            return normalizedBodyFont;
          }
        }
        if (document.documentElement) {
          var rootFontFamily = window.getComputedStyle(document.documentElement).fontFamily;
          var normalizedRootFont = normalizeFontFamily(rootFontFamily, "");
          if (normalizedRootFont) {
            return normalizedRootFont;
          }
        }
      } catch (_2) {
      }
      return "";
    }
    function resolveWidgetFontFamily(configuredFontFamily, hostPageFontFamily) {
      var normalizedConfiguredFont = normalizeFontFamily(configuredFontFamily, "");
      if (normalizedConfiguredFont) {
        return {
          fontFamily: normalizedConfiguredFont,
          source: "configured"
        };
      }
      if (hostPageFontFamily) {
        return {
          fontFamily: hostPageFontFamily,
          source: "host-page"
        };
      }
      return {
        fontFamily: DEFAULT_FONT_FAMILY,
        source: "default"
      };
    }
    function parseHexColor(hex) {
      const normalized = normalizeHexColor(hex, "");
      if (!normalized) {
        return null;
      }
      return {
        red: parseInt(normalized.slice(1, 3), 16),
        green: parseInt(normalized.slice(3, 5), 16),
        blue: parseInt(normalized.slice(5, 7), 16)
      };
    }
    function clampColorChannel(value) {
      return Math.max(0, Math.min(255, value));
    }
    function rgbToHex(red, green, blue) {
      return "#" + [red, green, blue].map(function(channel) {
        return clampColorChannel(Math.round(channel)).toString(16).padStart(2, "0");
      }).join("");
    }
    function mixHexColors(baseHex, targetHex, amount, fallback) {
      const base = parseHexColor(baseHex);
      const target = parseHexColor(targetHex);
      if (!base || !target) {
        return fallback || normalizeHexColor(baseHex, normalizeHexColor(targetHex, DEFAULT_PRIMARY_COLOR));
      }
      return rgbToHex(
        base.red + (target.red - base.red) * amount,
        base.green + (target.green - base.green) * amount,
        base.blue + (target.blue - base.blue) * amount
      );
    }
    function lightenHexColor(hex, amount) {
      return mixHexColors(hex, "#ffffff", amount, DEFAULT_PRIMARY_COLOR);
    }
    function darkenHexColor(hex, amount) {
      return mixHexColors(hex, "#000000", amount, "#111111");
    }
    function hexToRgba(hex, alpha, fallbackHex) {
      const color = parseHexColor(hex) || parseHexColor(fallbackHex || DEFAULT_PRIMARY_COLOR);
      if (!color) {
        return `rgba(255, 255, 255, ${alpha})`;
      }
      return `rgba(${color.red}, ${color.green}, ${color.blue}, ${alpha})`;
    }
    function isDarkHexColor(hex) {
      const color = parseHexColor(hex);
      if (!color) {
        return true;
      }
      const luminance = (0.299 * color.red + 0.587 * color.green + 0.114 * color.blue) / 255;
      return luminance < 0.58;
    }
    function getReadableTextColor(backgroundHex) {
      return isDarkHexColor(backgroundHex) ? DEFAULT_LIGHT_TEXT_COLOR : DEFAULT_DARK_TEXT_COLOR;
    }
    function getHexColorDistance(firstHex, secondHex) {
      const first = parseHexColor(firstHex);
      const second = parseHexColor(secondHex);
      if (!first || !second) {
        return Number.POSITIVE_INFINITY;
      }
      return Math.sqrt(
        Math.pow(first.red - second.red, 2) + Math.pow(first.green - second.green, 2) + Math.pow(first.blue - second.blue, 2)
      );
    }
    function createTheme(projectKind, primaryColor, secondaryColor) {
      var normalizedProjectKind = normalizeProjectKind(projectKind);
      var useDarkerProjectSurfaces = normalizedProjectKind !== "widget";
      var hasLightPrimaryColor = !isDarkHexColor(primaryColor);
      const primaryText = getReadableTextColor(primaryColor);
      const secondaryText = getReadableTextColor(secondaryColor);
      const secondaryElevated = isDarkHexColor(secondaryColor) ? lightenHexColor(
        secondaryColor,
        useDarkerProjectSurfaces ? 0.035 : 0.08
      ) : darkenHexColor(secondaryColor, 0.06);
      const utilityText = mixHexColors(secondaryText, secondaryColor, 0.18, secondaryText);
      const success = "#22c55e";
      const successHover = "#16a34a";
      const successText = "#f0fdf4";
      const danger = "#dc2626";
      const dangerHover = "#ef4444";
      const callTrackStart = "#22c55e";
      const callTrackEnd = "#16a34a";
      const callTrackText = "#f0fdf4";
      const waveTail = mixHexColors(secondaryText, secondaryColor, 0.78, secondaryColor);
      const isSecondaryDark = isDarkHexColor(secondaryColor);
      const linkCandidates = isSecondaryDark ? [lightenHexColor(primaryColor, 0.28), lightenHexColor(primaryColor, 0.45), lightenHexColor(primaryColor, 0.62), lightenHexColor(primaryColor, 0.78)] : [darkenHexColor(primaryColor, 0.1), darkenHexColor(primaryColor, 0.22), darkenHexColor(primaryColor, 0.38), darkenHexColor(primaryColor, 0.52)];
      const linkColor = linkCandidates.find(
        (c) => Math.min(
          getHexColorDistance(c, secondaryColor),
          getHexColorDistance(c, secondaryElevated)
        ) >= 40
      ) ?? DEFAULT_LINK_FALLBACK_COLOR;
      return {
        primary: primaryColor,
        primaryHover: isDarkHexColor(primaryColor) ? lightenHexColor(primaryColor, 0.12) : darkenHexColor(primaryColor, 0.08),
        primaryText,
        primaryMutedText: mixHexColors(primaryText, primaryColor, 0.45, primaryText),
        primaryTextSoftBg: hexToRgba(primaryText, 0.08, primaryText),
        primaryTextSoftBgStrong: hexToRgba(primaryText, 0.14, primaryText),
        primarySoftBg: useDarkerProjectSurfaces && hasLightPrimaryColor ? hexToRgba("#ffffff", 0.06, "#ffffff") : hexToRgba(primaryColor, isDarkHexColor(primaryColor) ? 0.18 : 0.12, primaryColor),
        primarySoftBgStrong: useDarkerProjectSurfaces && hasLightPrimaryColor ? hexToRgba("#ffffff", 0.1, "#ffffff") : hexToRgba(primaryColor, isDarkHexColor(primaryColor) ? 0.28 : 0.18, primaryColor),
        primarySoftBorder: useDarkerProjectSurfaces && hasLightPrimaryColor ? hexToRgba("#ffffff", 0.14, "#ffffff") : hexToRgba(primaryColor, 0.24, primaryColor),
        primaryFocusRing: hexToRgba(primaryColor, 0.24, primaryColor),
        secondary: secondaryColor,
        secondaryElevated,
        secondaryHover: isDarkHexColor(secondaryColor) ? lightenHexColor(
          secondaryColor,
          useDarkerProjectSurfaces ? 0.06 : 0.14
        ) : darkenHexColor(secondaryColor, 0.12),
        secondaryText,
        utilityText,
        secondaryMutedText: mixHexColors(secondaryText, secondaryColor, 0.42, secondaryText),
        secondarySubtleText: mixHexColors(secondaryText, secondaryColor, 0.6, secondaryText),
        secondarySoftBg: hexToRgba(secondaryText, 0.05, secondaryText),
        secondarySoftBgStrong: hexToRgba(secondaryText, 0.1, secondaryText),
        secondaryBorder: hexToRgba(secondaryText, 0.12, secondaryText),
        secondaryBorderStrong: hexToRgba(secondaryText, 0.18, secondaryText),
        secondaryCodeBg: isDarkHexColor(secondaryColor) ? darkenHexColor(secondaryColor, 0.18) : darkenHexColor(secondaryColor, 0.08),
        success,
        successHover,
        successText,
        successSoftBg: hexToRgba(success, 0.12, success),
        successBorder: hexToRgba(success, 0.22, success),
        danger,
        dangerHover,
        dangerText: "#ffffff",
        dangerSoftBg: hexToRgba(danger, 0.12, danger),
        dangerBorder: hexToRgba(danger, 0.22, danger),
        linkColor,
        callTrackStart,
        callTrackEnd,
        callTrackText,
        callTrackGlow: hexToRgba(callTrackStart, 0.26, callTrackStart),
        callTrackHoverOverlay: hexToRgba(callTrackText, 0.1, callTrackText),
        waveColors: [
          primaryColor,
          isDarkHexColor(primaryColor) ? lightenHexColor(primaryColor, 0.2) : darkenHexColor(primaryColor, 0.12),
          mixHexColors(primaryText, primaryColor, 0.2, primaryText),
          secondaryText,
          mixHexColors(secondaryText, secondaryColor, 0.35, secondaryText),
          mixHexColors(secondaryText, secondaryColor, 0.52, secondaryText),
          mixHexColors(secondaryText, secondaryColor, 0.66, secondaryText),
          waveTail
        ]
      };
    }
    function getShapeTokens(shape) {
      if (shape === "squared") {
        return {
          bar: "22px",
          card: "18px",
          input: "14px",
          pill: "14px",
          button: "14px",
          bubble: "18px"
        };
      }
      return {
        bar: "9999px",
        card: "24px",
        input: "16px",
        pill: "9999px",
        button: "9999px",
        bubble: "24px"
      };
    }
    function getExplicitStringConfigValue(datasetValue, globalValue) {
      const datasetString = String(datasetValue || "").trim();
      if (datasetString) {
        return datasetString;
      }
      const globalString = String(globalValue || "").trim();
      if (globalString) {
        return globalString;
      }
      return "";
    }
    function getExplicitBooleanConfigValue(datasetValue, globalValue) {
      if (typeof datasetValue !== "undefined") {
        return datasetValue;
      }
      if (typeof globalValue !== "undefined") {
        return globalValue;
      }
      return void 0;
    }
    function normalizeElementId(value) {
      return String(value || "").trim();
    }
    function normalizeCssSelector(value) {
      return String(value || "").trim();
    }
    function normalizeWidgetNavigationMode(value) {
      var normalized = String(value || "").trim().toLowerCase();
      if (normalized === "source_url_overlay" || normalized === "stitched_html_preview") {
        return normalized;
      }
      return "default";
    }
    async function fetchProjectEmbedConfig(apiBaseUrl, projectId) {
      if (!projectId) {
        return null;
      }
      try {
        const response = await fetch(
          `${apiBaseUrl}/projects/widget-share/project/${encodeURIComponent(projectId)}/embed-config`,
          {
            headers: {
              Accept: "application/json"
            }
          }
        );
        if (!response.ok) {
          throw new Error(`Request failed (${response.status})`);
        }
        const data = await response.json();
        console.info("[LandingHero Assistant] Loaded embed config", {
          projectId,
          rawProjectKind: data?.config?.rawProjectKind || null,
          projectKind: data?.config?.projectKind || null,
          sourceUrl: data?.config?.sourceUrl || null,
          navigationMode: data?.config?.navigationMode || "default"
        });
        return data?.config || null;
      } catch (error) {
        console.warn("[LandingHero Assistant] Failed to load embed config", {
          projectId,
          error: error instanceof Error ? error.message : String(error || "Unknown error")
        });
        return null;
      }
    }
    function buildRuntimeConfig(fetchedConfig) {
      var explicitPersonaMode = getExplicitStringConfigValue(
        scriptTag?.dataset?.personaMode,
        globalConfig.personaMode
      );
      var explicitAvatarMode = getExplicitBooleanConfigValue(
        scriptTag?.dataset?.avatarMode,
        globalConfig.avatarMode
      );
      var explicitLayoutMode = getExplicitStringConfigValue(
        scriptTag?.dataset?.layoutMode,
        globalConfig.layoutMode
      );
      var explicitSidePosition = getExplicitStringConfigValue(
        scriptTag?.dataset?.sidePosition,
        globalConfig.sidePosition
      );
      var explicitCallEnabled = getExplicitBooleanConfigValue(
        scriptTag?.dataset?.callEnabled,
        globalConfig.callEnabled
      );
      var explicitApiBaseUrl = getExplicitStringConfigValue(
        scriptTag?.dataset?.apiBaseUrl,
        globalConfig.apiBaseUrl
      );
      var explicitProjectId = getExplicitStringConfigValue(
        scriptTag?.dataset?.projectId,
        globalConfig.projectId
      );
      var explicitProjectKind = getExplicitStringConfigValue(
        scriptTag?.dataset?.projectKind,
        globalConfig.projectKind
      );
      var explicitWidgetShape = getExplicitStringConfigValue(
        scriptTag?.dataset?.widgetShape,
        globalConfig.widgetShape
      );
      var explicitPrimaryColor = getExplicitStringConfigValue(
        scriptTag?.dataset?.primaryColor,
        globalConfig.primaryColor
      );
      var explicitSecondaryColor = getExplicitStringConfigValue(
        scriptTag?.dataset?.secondaryColor,
        globalConfig.secondaryColor
      );
      var explicitFontFamily = getExplicitStringConfigValue(
        scriptTag?.dataset?.fontFamily,
        globalConfig.fontFamily
      );
      var explicitVoiceId = getExplicitStringConfigValue(
        scriptTag?.dataset?.voiceId,
        globalConfig.voiceId
      );
      var explicitLeadCaptureMode = getExplicitStringConfigValue(
        scriptTag?.dataset?.leadCaptureMode,
        globalConfig.leadCaptureMode
      );
      var explicitStorageKey = getExplicitStringConfigValue(
        scriptTag?.dataset?.storageKey,
        globalConfig.storageKey
      );
      var explicitFooterElementId = getExplicitStringConfigValue(
        scriptTag?.dataset?.footerElementId || scriptTag?.dataset?.bottomOffsetElementId,
        globalConfig.footerElementId || globalConfig.bottomOffsetElementId
      );
      var explicitFooterSelector = getExplicitStringConfigValue(
        scriptTag?.dataset?.footerSelector || scriptTag?.dataset?.bottomOffsetSelector,
        globalConfig.footerSelector || globalConfig.bottomOffsetSelector
      );
      var explicitEnableVoiceInput = getExplicitBooleanConfigValue(
        scriptTag?.dataset?.enableVoiceInput,
        globalConfig.enableVoiceInput
      );
      var explicitEnableIncomingCall = getExplicitBooleanConfigValue(
        scriptTag?.dataset?.enableIncomingCall,
        globalConfig.enableIncomingCall
      );
      var explicitInvertMessageBubbleColors = getExplicitBooleanConfigValue(
        scriptTag?.dataset?.invertMessageBubbleColors,
        globalConfig.invertMessageBubbleColors
      );
      var explicitUiVersion = getExplicitStringConfigValue(
        scriptTag?.dataset?.uiVersion,
        globalConfig.uiVersion
      );
      var explicitTextDirection = getExplicitStringConfigValue(
        scriptTag?.dataset?.textDirection || scriptTag?.dataset?.direction,
        globalConfig.textDirection || globalConfig.direction
      );
      var legacyUiVersion = normalizeWidgetUiVersion(
        explicitUiVersion || fetchedConfig?.uiVersion || "p1"
      );
      var fetchedTextDirection = normalizeTextDirection(
        fetchedConfig?.textDirection || fetchedConfig?.direction
      );
      var legacyPersonaMode = legacyUiVersion === "p2" ? "non_avatar" : "avatar";
      var fetchedPersonaMode = String(fetchedConfig?.personaMode || "").trim();
      var fetchedAvatarMode = typeof fetchedConfig?.avatarMode === "undefined" ? void 0 : fetchedConfig.avatarMode;
      var resolvedPersonaMode = normalizePersonaMode(
        explicitPersonaMode || (typeof explicitAvatarMode === "undefined" ? "" : normalizeBooleanFlag(explicitAvatarMode, true) ? "avatar" : "non_avatar") || fetchedPersonaMode || (typeof fetchedAvatarMode === "undefined" ? "" : normalizeBooleanFlag(fetchedAvatarMode, true) ? "avatar" : "non_avatar") || legacyPersonaMode,
        DEFAULT_PERSONA_MODE
      );
      var resolvedLayoutMode = normalizeLayoutMode(
        explicitLayoutMode || fetchedConfig?.layoutMode || (resolvedPersonaMode === "non_avatar" ? "center" : DEFAULT_LAYOUT_MODE),
        DEFAULT_LAYOUT_MODE
      );
      var resolvedTextDirection = resolvePreferredTextDirection(
        explicitTextDirection || fetchedTextDirection
      );
      var resolvedSidePosition = normalizeSidePosition(
        explicitSidePosition || fetchedConfig?.sidePosition || resolveDefaultSidePosition(resolvedTextDirection),
        DEFAULT_SIDE_POSITION
      );
      var resolvedUiVersion = resolvedPersonaMode === "non_avatar" ? "p2" : "p1";
      var resolvedCallEnabled = normalizeBooleanFlag(
        typeof explicitCallEnabled === "undefined" ? fetchedConfig?.callEnabled : explicitCallEnabled,
        true
      );
      var resolvedProjectKind = normalizeProjectKind(
        explicitProjectKind || fetchedConfig?.projectKind || "project"
      );
      var resolvedRawProjectKind = String(
        fetchedConfig?.rawProjectKind || explicitProjectKind || fetchedConfig?.projectKind || "project"
      ).trim().toLowerCase() || "project";
      return {
        apiBaseUrl: explicitApiBaseUrl || detectApiBaseUrl(),
        projectId: explicitProjectId || fetchedConfig?.projectId || "",
        projectKind: resolvedProjectKind,
        rawProjectKind: resolvedRawProjectKind,
        sourceUrl: String(fetchedConfig?.sourceUrl || "").trim(),
        navigationMode: normalizeWidgetNavigationMode(fetchedConfig?.navigationMode),
        placeholder: "Ask me anything...",
        widgetShape: normalizeWidgetShape(
          explicitWidgetShape || fetchedConfig?.widgetShape || DEFAULT_WIDGET_SHAPE
        ),
        primaryColor: normalizePrimaryColor(
          explicitPrimaryColor || fetchedConfig?.primaryColor,
          DEFAULT_PRIMARY_COLOR
        ),
        secondaryColor: normalizeHexColor(
          explicitSecondaryColor || fetchedConfig?.secondaryColor,
          DEFAULT_SECONDARY_COLOR
        ),
        personaMode: resolvedPersonaMode,
        avatarMode: resolvedPersonaMode === "avatar",
        layoutMode: resolvedLayoutMode,
        textDirection: resolvedTextDirection,
        sidePosition: resolvedSidePosition,
        callEnabled: resolvedCallEnabled,
        assistantLabel: String(fetchedConfig?.assistantLabel || "").trim() || "Ask AI",
        expandedAssistantLabel: String(fetchedConfig?.expandedAssistantLabel || "").trim() || "Tap and Ask AI",
        openingMessage: String(fetchedConfig?.openingMessage || "").trim() || "",
        chatEnabled: normalizeBooleanFlag(fetchedConfig?.chatEnabled, true),
        followUpMessagesEnabled: normalizeBooleanFlag(
          fetchedConfig?.followUpMessagesEnabled,
          true
        ),
        invertMessageBubbleColors: normalizeBooleanFlag(
          typeof explicitInvertMessageBubbleColors === "undefined" ? fetchedConfig?.invertMessageBubbleColors : explicitInvertMessageBubbleColors,
          false
        ),
        experimentalImageResponsesEnabled: normalizeBooleanFlag(
          fetchedConfig?.experimentalImageResponsesEnabled,
          false
        ),
        greetingLanguageCode: normalizeGreetingLanguageSetting(
          fetchedConfig?.greetingLanguageCode,
          DEFAULT_GREETING_LANGUAGE_SETTING
        ),
        whatsappUrl: String(fetchedConfig?.whatsappUrl || "").trim(),
        persona: fetchedConfig?.persona && typeof fetchedConfig.persona === "object" ? fetchedConfig.persona : null,
        fontFamily: explicitFontFamily || "",
        enableVoiceInput: normalizeBooleanFlag(
          typeof explicitEnableVoiceInput === "undefined" ? fetchedConfig?.voiceEnabled : explicitEnableVoiceInput,
          true
        ),
        enableIncomingCall: normalizeBooleanFlag(
          typeof explicitEnableIncomingCall === "undefined" ? typeof fetchedConfig?.enableIncomingCall === "undefined" ? resolvedCallEnabled : fetchedConfig.enableIncomingCall : explicitEnableIncomingCall,
          true
        ),
        voiceId: explicitVoiceId || fetchedConfig?.voiceId || "",
        assetBaseUrl: normalizeWidgetAssetBaseUrl(
          scriptTag?.dataset?.assetBaseUrl || globalConfig.assetBaseUrl || fetchedConfig?.assetBaseUrl || DEFAULT_WIDGET_ASSET_BASE_URL
        ),
        leadCaptureMode: normalizeLeadCaptureMode(
          explicitLeadCaptureMode || fetchedConfig?.leadCaptureMode || "email"
        ),
        shouldRender: fetchedConfig?.shouldRender !== false,
        hiddenReason: String(fetchedConfig?.hiddenReason || "").trim() || "",
        footerElementId: normalizeElementId(
          explicitFooterElementId || fetchedConfig?.footerElementId || fetchedConfig?.bottomOffsetElementId
        ),
        footerSelector: normalizeCssSelector(
          explicitFooterSelector || fetchedConfig?.footerSelector || fetchedConfig?.bottomOffsetSelector
        ),
        storageKey: explicitStorageKey || "landinghero_assistant_session",
        cancelDebounceMs: Number(scriptTag?.dataset?.cancelDebounceMs || globalConfig.cancelDebounceMs || 180),
        silenceThreshold: Number(scriptTag?.dataset?.silenceThreshold || globalConfig.silenceThreshold || 0.012),
        silenceMsToStop: Number(scriptTag?.dataset?.silenceMsToStop || globalConfig.silenceMsToStop || 1400),
        minSpeechMs: Number(scriptTag?.dataset?.minSpeechMs || globalConfig.minSpeechMs || 500),
        callVadMinLoudnessDb: Number(scriptTag?.dataset?.callVadMinLoudnessDb || globalConfig.callVadMinLoudnessDb || -54),
        maxRecordingMs: Number(scriptTag?.dataset?.maxRecordingMs || globalConfig.maxRecordingMs || 12e4),
        uiVersion: resolvedUiVersion,
        startMinimized: resolvedUiVersion === "p2" && resolvedLayoutMode === "side",
        startHidden: normalizeBooleanFlag(
          getExplicitBooleanConfigValue(
            scriptTag?.dataset?.startHidden,
            globalConfig.startHidden
          ),
          false
        ),
        onNavigate: typeof globalConfig.onNavigate === "function" ? globalConfig.onNavigate : null,
        mountTo: null
      };
    }
    function sanitizeRuntimePersona(value) {
      if (!value || typeof value !== "object") {
        return null;
      }
      return {
        name: String(value.name || "").trim(),
        role: String(value.role || "").trim(),
        cta: String(value.cta || "").trim(),
        avatarUrl: String(value.avatarUrl || "").trim()
      };
    }
    function buildConfigOverridePatch(nextOverrides) {
      var patch = nextOverrides && typeof nextOverrides === "object" ? nextOverrides : {};
      var nextConfig = {
        ...config
      };
      if (typeof patch.placeholder === "string") {
        nextConfig.placeholder = String(patch.placeholder || "").trim() || "Ask me anything...";
      }
      if (typeof patch.widgetShape !== "undefined") {
        nextConfig.widgetShape = normalizeWidgetShape(patch.widgetShape || config.widgetShape || DEFAULT_WIDGET_SHAPE);
      }
      if (typeof patch.primaryColor !== "undefined") {
        nextConfig.primaryColor = normalizePrimaryColor(patch.primaryColor, DEFAULT_PRIMARY_COLOR);
      }
      if (typeof patch.secondaryColor !== "undefined") {
        nextConfig.secondaryColor = normalizeHexColor(patch.secondaryColor, DEFAULT_SECONDARY_COLOR);
      }
      if (typeof patch.fontFamily === "string") {
        nextConfig.fontFamily = String(patch.fontFamily || "").trim();
      }
      if (typeof patch.assistantLabel === "string") {
        nextConfig.assistantLabel = String(patch.assistantLabel || "").trim() || "Ask AI";
      }
      if (typeof patch.expandedAssistantLabel === "string") {
        nextConfig.expandedAssistantLabel = String(patch.expandedAssistantLabel || "").trim() || "Tap and Ask AI";
      }
      if (typeof patch.openingMessage === "string") {
        nextConfig.openingMessage = String(patch.openingMessage || "").trim();
      }
      if (typeof patch.whatsappUrl === "string") {
        nextConfig.whatsappUrl = String(patch.whatsappUrl || "").trim();
      }
      if (typeof patch.greetingLanguageCode !== "undefined") {
        nextConfig.greetingLanguageCode = normalizeGreetingLanguageSetting(
          patch.greetingLanguageCode,
          DEFAULT_GREETING_LANGUAGE_SETTING
        );
      }
      if (typeof patch.textDirection !== "undefined" || typeof patch.direction !== "undefined") {
        nextConfig.textDirection = resolvePreferredTextDirection(
          patch.textDirection || patch.direction
        );
      }
      if (typeof patch.layoutMode !== "undefined") {
        nextConfig.layoutMode = normalizeLayoutMode(
          patch.layoutMode || config.layoutMode || DEFAULT_LAYOUT_MODE,
          DEFAULT_LAYOUT_MODE
        );
      }
      if (typeof patch.sidePosition !== "undefined") {
        nextConfig.sidePosition = normalizeSidePosition(
          patch.sidePosition || config.sidePosition || DEFAULT_SIDE_POSITION,
          DEFAULT_SIDE_POSITION
        );
      }
      if (typeof patch.persona !== "undefined") {
        nextConfig.persona = sanitizeRuntimePersona(patch.persona);
      }
      if (typeof patch.enableVoiceInput !== "undefined") {
        nextConfig.enableVoiceInput = normalizeBooleanFlag(patch.enableVoiceInput, true);
      }
      if (typeof patch.enableIncomingCall !== "undefined") {
        nextConfig.enableIncomingCall = normalizeBooleanFlag(patch.enableIncomingCall, true);
      }
      if (typeof patch.invertMessageBubbleColors !== "undefined") {
        nextConfig.invertMessageBubbleColors = normalizeBooleanFlag(
          patch.invertMessageBubbleColors,
          false
        );
      }
      if (typeof patch.voiceId === "string") {
        nextConfig.voiceId = String(patch.voiceId || "").trim();
      }
      if (typeof patch.assetBaseUrl !== "undefined") {
        nextConfig.assetBaseUrl = normalizeWidgetAssetBaseUrl(
          patch.assetBaseUrl || DEFAULT_WIDGET_ASSET_BASE_URL
        );
      }
      if (typeof patch.leadCaptureMode !== "undefined") {
        nextConfig.leadCaptureMode = normalizeLeadCaptureMode(patch.leadCaptureMode || "email");
      }
      if (typeof patch.sourceUrl === "string") {
        nextConfig.sourceUrl = String(patch.sourceUrl || "").trim();
      }
      if (typeof patch.footerElementId !== "undefined" || typeof patch.bottomOffsetElementId !== "undefined") {
        nextConfig.footerElementId = normalizeElementId(
          patch.footerElementId || patch.bottomOffsetElementId
        );
      }
      if (typeof patch.footerSelector !== "undefined" || typeof patch.bottomOffsetSelector !== "undefined") {
        nextConfig.footerSelector = normalizeCssSelector(
          patch.footerSelector || patch.bottomOffsetSelector
        );
      }
      if (typeof patch.rawProjectKind === "string") {
        nextConfig.rawProjectKind = String(patch.rawProjectKind || "").trim().toLowerCase() || "project";
      }
      if (typeof patch.navigationMode !== "undefined") {
        nextConfig.navigationMode = normalizeWidgetNavigationMode(patch.navigationMode);
      }
      return nextConfig;
    }
    function shouldPreserveExpandedSurface() {
      return Boolean(
        state.mode === "text" || state.callActive || state.answerCardOpen || state.isSending || state.pendingTextReply || state.pendingVoiceSubmit || state.partialTranscript
      );
    }
    function reconcileUiStateAfterRuntimeConfigUpdate(previousConfig, nextConfig) {
      var layoutModeChanged = previousConfig.layoutMode !== nextConfig.layoutMode;
      if (nextConfig.uiVersion === "p2") {
        if (!layoutModeChanged) {
          return;
        }
        if (nextConfig.layoutMode === "center") {
          state.minimized = false;
          return;
        }
        if (!shouldPreserveExpandedSurface()) {
          state.minimized = true;
        }
        return;
      }
      if (nextConfig.layoutMode === "center") {
        state.personaExpanded = true;
        return;
      }
      if (layoutModeChanged && !shouldPreserveExpandedSurface()) {
        state.personaExpanded = false;
      }
    }
    function setRuntimeConfig(nextConfig, options) {
      var resetUiState = !options || options.resetUiState !== false;
      var previousConfig = config;
      config = nextConfig;
      if (normalizeGreetingLanguageSetting(
        previousConfig?.greetingLanguageCode,
        DEFAULT_GREETING_LANGUAGE_SETTING
      ) !== normalizeGreetingLanguageSetting(
        config?.greetingLanguageCode,
        DEFAULT_GREETING_LANGUAGE_SETTING
      )) {
        resetGreetingCaches();
      }
      theme = createTheme(
        config.projectKind,
        config.primaryColor,
        config.secondaryColor
      );
      shapeTokens = getShapeTokens(config.widgetShape);
      answerLinkColor = theme.linkColor;
      detectedHostPageFontFamily = getHostPageFontFamily();
      resolvedFontFamily = resolveWidgetFontFamily(
        config.fontFamily,
        detectedHostPageFontFamily
      );
      widgetFontFamily = resolvedFontFamily.fontFamily;
      configureWidgetUi();
      if (resetUiState) {
        state.minimized = config.startMinimized;
        state.visible = !config.startHidden;
        state.callNudgeCompleted = state.callNudgeCompleted || !config.enableIncomingCall;
        state.personaExpanded = config.uiVersion === "p1" && config.layoutMode === "center";
      } else if (!config.enableIncomingCall) {
        state.callNudgeCompleted = true;
      }
      if (!resetUiState) {
        reconcileUiStateAfterRuntimeConfigUpdate(previousConfig, config);
      }
      console.log("[LandingHero Assistant] Widget font resolved:", {
        projectId: config.projectId,
        source: resolvedFontFamily.source,
        configuredFontFamily: config.fontFamily || null,
        detectedHostPageFontFamily: detectedHostPageFontFamily || null,
        fallbackFontFamily: DEFAULT_FONT_FAMILY,
        resolvedFontFamily: widgetFontFamily
      });
    }
    async function hydrateRuntimeConfig() {
      var initialConfig = buildRuntimeConfig(null);
      if (!initialConfig.projectId) {
        return initialConfig;
      }
      var fetchedConfig = await fetchProjectEmbedConfig(
        initialConfig.apiBaseUrl,
        initialConfig.projectId
      );
      return buildRuntimeConfig(fetchedConfig);
    }
    let config = buildRuntimeConfig(null);
    let theme = createTheme(
      config.projectKind,
      config.primaryColor,
      config.secondaryColor
    );
    let shapeTokens = getShapeTokens(config.widgetShape);
    let answerLinkColor = theme.linkColor;
    let detectedHostPageFontFamily = getHostPageFontFamily();
    let resolvedFontFamily = resolveWidgetFontFamily(
      config.fontFamily,
      detectedHostPageFontFamily
    );
    let widgetFontFamily = resolvedFontFamily.fontFamily;
    const CALL_NUDGE_SCHEDULE_MS = [1e4, 4e4];
    const CALL_NUDGE_VISIBLE_MS = 2e4;
    const CALL_NUDGE_PICKUP_ANIMATION_MS = 180;
    const CALL_NUDGE_GREETING_DELAY_MS = 1e3;
    const CALL_NUDGE_POST_GREETING_PAUSE_MS = 1500;
    const CALL_NUDGE_GREETING = "Hi! I'm here to help you. What are you looking for today?";
    const OWNER_LOW_CREDITS_FALLBACK_MESSAGE = "This widget is currently unavailable because the owner is low on credits.";
    const DEFAULT_PERSONA_NAME = "Solaine";
    const DEFAULT_PERSONA_ROLE = "AI Assistant";
    const DEFAULT_PERSONA_AGENT_ROLE = "AI Assistant";
    const DEFAULT_PERSONA_AVATAR_URL = "https://assets.landinghero.app/public/widget-avatars/solaine/profile.jpg";
    const TEMP_WHATSAPP_URL = String(config.whatsappUrl || "").trim();
    const DEFAULT_NUDGE_TEXT = "Hey there! I'm here to help. Do you have any questions?";
    const DEFAULT_CHAT_EMPTY_MESSAGE = "Hi! I'm here to help. Need a hand?";
    const MAX_PENDING_CALL_AUDIO_CHUNKS = 48;
    const MAX_FOLLOW_UP_SUGGESTIONS = 3;
    function getResolvedPersonaConfig() {
      var rawPersona = config.persona && typeof config.persona === "object" ? config.persona : {};
      var name = String(rawPersona.name || "").trim() || DEFAULT_PERSONA_NAME;
      var role = String(rawPersona.role || "").trim() || DEFAULT_PERSONA_ROLE;
      var cta = String(rawPersona.cta || "").trim() || "Talk to " + name;
      var avatarUrl = String(rawPersona.avatarUrl || "").trim() || DEFAULT_PERSONA_AVATAR_URL;
      return {
        name,
        role,
        agentRole: role || DEFAULT_PERSONA_AGENT_ROLE,
        cta,
        avatarUrl
      };
    }
    function getResolvedOpeningMessage() {
      return String(config.openingMessage || "").trim();
    }
    function resetGreetingCaches() {
      state.cachedCallGreeting = null;
      state.cachedCallGreetingLanguageCode = "";
      state.cachedCallGreetingByLanguage = {};
      state.cachedCallGreetingPromiseByLanguage = {};
      state.cachedCallGreetingAudio = null;
      state.cachedCallGreetingAudioLanguageCode = "";
      state.cachedCallGreetingAudioByLanguage = {};
      state.cachedCallGreetingAudioPromiseByLanguage = {};
    }
    function getResolvedEmptyChatMessage() {
      return String(
        state.cachedCallGreeting?.text || getResolvedOpeningMessage() || DEFAULT_CHAT_EMPTY_MESSAGE
      ).trim() || DEFAULT_CHAT_EMPTY_MESSAGE;
    }
    function normalizeFollowUpSuggestions(values) {
      if (!Array.isArray(values)) {
        return [];
      }
      var seen = /* @__PURE__ */ new Set();
      return values.map(function(value) {
        return String(value || "").replace(/\s+/g, " ").trim();
      }).filter(function(value) {
        if (!value || value.length > 90) {
          return false;
        }
        var normalized = value.toLowerCase();
        if (seen.has(normalized)) {
          return false;
        }
        seen.add(normalized);
        return true;
      }).slice(0, MAX_FOLLOW_UP_SUGGESTIONS);
    }
    function resolveFollowUpSuggestions(_assistantText, explicitSuggestions) {
      if (!config.followUpMessagesEnabled) {
        return [];
      }
      return normalizeFollowUpSuggestions(explicitSuggestions);
    }
    function clearVoiceModeFollowUpSuggestions() {
      if (state.followUpSuggestions.length) {
        state.followUpSuggestions = [];
      }
    }
    function restoreMinimizedAnswerCard(elements) {
      if (!state.answerCardMinimized) {
        return;
      }
      state.answerCardMinimized = false;
      state.answerCardMinimizedText = "";
      render(elements);
    }
    function restoreGreetingFollowUpSuggestionsForEmptyChat() {
      if (state.textHistory.length || state.pendingTextReply || !config.followUpMessagesEnabled) {
        return;
      }
      state.followUpSuggestions = resolveFollowUpSuggestions(
        state.cachedCallGreeting?.text || "",
        state.cachedCallGreeting?.followUpSuggestions || []
      );
    }
    const state = {
      mode: "voice",
      minimized: config.startMinimized,
      visible: !config.startHidden,
      mountTarget: null,
      mountedInline: false,
      aiState: "idle",
      // idle | listening | transcribing | thinking | speaking
      textComposerOpen: false,
      isSending: false,
      isRecording: false,
      currentAudio: null,
      realtimeSocket: null,
      voiceSessionSocket: null,
      voiceSessionReady: false,
      voiceSessionWarmed: false,
      voiceSessionExpectedClose: false,
      voiceSessionWarmupPromise: null,
      voiceSessionKeepAliveTimer: null,
      voiceSessionInterruptPromise: null,
      resolveVoiceSessionInterrupt: null,
      voiceTurnActive: false,
      scriptProcessor: null,
      sourceNode: null,
      partialTranscript: "",
      transcriptWordQueue: [],
      transcriptWordPollTimer: null,
      committedTranscriptTimer: null,
      shouldCommitRealtime: false,
      waitingForRealtimeCommit: false,
      lastRealtimeAudioChunk: "",
      lastRealtimePartialText: "",
      mediaRecorder: null,
      recordingChunks: [],
      audioContext: null,
      analyser: null,
      rmsInterval: null,
      maxTimer: null,
      stream: null,
      speechDetectedAt: 0,
      silenceSince: 0,
      latestCardText: "",
      answerCardOpen: false,
      answerCardMinimized: false,
      answerCardMinimizedText: "",
      textHistory: [],
      followUpSuggestions: [],
      pendingChatScroll: "",
      pendingTextReply: false,
      latestVoiceLanguageCode: "",
      userEndedVoiceMode: false,
      expectedRealtimeSocketClose: false,
      realtimeRestartTimer: null,
      currentAudioCleanup: null,
      currentAudioPause: null,
      currentAudioResume: null,
      ttsAudioContext: null,
      ttsPcmWorkletUrl: "",
      ttsPcmWorkletReadyPromise: null,
      ttsAudioElement: null,
      audioPlaybackUnlocked: false,
      audioUnlockPromise: null,
      lastCancelActionAt: 0,
      lastVoiceStopReason: "manual",
      hasUserInteracted: false,
      callNudgeVisible: false,
      proactiveNudgeVisible: false,
      callNudgeCompleted: !config.enableIncomingCall,
      callNudgeTimers: [],
      callNudgeHideTimer: null,
      currentAudioDonePromise: null,
      resolveCurrentAudioDone: null,
      cachedCallGreeting: null,
      cachedCallGreetingLanguageCode: "",
      cachedCallGreetingByLanguage: {},
      cachedCallGreetingPromiseByLanguage: {},
      cachedCallGreetingAudio: null,
      cachedCallGreetingAudioLanguageCode: "",
      cachedCallGreetingAudioByLanguage: {},
      cachedCallGreetingAudioPromiseByLanguage: {},
      callGreetingFlowId: 0,
      suppressVoicePanelClickUntil: 0,
      activeChatAbortController: null,
      pendingVoiceSubmit: false,
      billingBlocked: false,
      billingBlockedMessage: "",
      personaExpanded: false,
      callMuted: false,
      leadForm: {
        email: "",
        phone: "",
        error: "",
        visible: false,
        submitting: false,
        submitted: false,
        submittedMessage: "Thanks. The team has your details and can follow up with you."
      },
      // Continuous call mode
      callActive: false,
      callState: "idle",
      // idle | stt_pending | llm_tts | llm_tts_paused
      callSocket: null,
      callSocketReady: false,
      callPendingEvents: [],
      callKeepaliveStop: null,
      callMicStream: null,
      callMicCapturePromise: null,
      callMicCaptureRequestId: 0,
      callAudioContext: null,
      callScriptProcessor: null,
      callSourceNode: null,
      callAnalyser: null,
      callVadInstance: null,
      callVadSpeechRealActive: false,
      callVadFrameDb: -96,
      callRmsInterval: null,
      callNoiseFloorRms: 0,
      callSpeechActive: false,
      callSpeechConfirmed: false,
      callSpeechDetectedAt: 0,
      callSpeechCandidateAt: 0,
      callSpeechFrameCount: 0,
      callSpeechChunkCount: 0,
      callPreSpeechAudioChunks: [],
      callPreSpeechFlushPending: false,
      callSilenceSince: 0,
      callAwaitingTranscriptConfirmation: false,
      callTranscriptValidationDeadline: 0,
      callLastSttText: "",
      callLastSttActivityAt: 0,
      callPlaybackInterruptPending: false,
      _callInterruptCandidateAt: 0,
      callTurnHadAssistantOutput: false,
      callStreamingAudioPayload: null,
      callStreamingPlaybackPromise: null,
      iframeNavSupported: false,
      iframeOverlayEl: null
    };
    let render;
    let createRoot;
    let syncWidgetBottomOffsetRafId = 0;
    let teardownWidgetBottomOffsetTracking = null;
    let bindAnswerLinkInteractions;
    let bindCallNudgeInteractions;
    let bindOutsideDismiss;
    let callVadAssetsPromise = null;
    function clearScheduledWidgetBottomOffsetSync() {
      if (!syncWidgetBottomOffsetRafId) {
        return;
      }
      window.cancelAnimationFrame(syncWidgetBottomOffsetRafId);
      syncWidgetBottomOffsetRafId = 0;
    }
    function resolveFooterOffsetElement() {
      var footerElementId = normalizeElementId(config?.footerElementId);
      if (footerElementId) {
        var elementById = document.getElementById(footerElementId);
        if (elementById) {
          return elementById;
        }
      }
      var footerSelector = normalizeCssSelector(config?.footerSelector);
      if (!footerSelector) {
        return null;
      }
      try {
        return document.querySelector(footerSelector);
      } catch (_2) {
        return null;
      }
    }
    function getFooterAwareBottomOverlap() {
      var targetElement = resolveFooterOffsetElement();
      if (!targetElement) {
        return 0;
      }
      var viewportHeight = window.innerHeight || document.documentElement?.clientHeight || 0;
      if (!viewportHeight) {
        return 0;
      }
      var rect = targetElement.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= viewportHeight) {
        return 0;
      }
      if (rect.bottom < viewportHeight - 1) {
        return 0;
      }
      return Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
    }
    function syncWidgetBottomOffset(elements) {
      if (!elements?.root) {
        return;
      }
      var root = elements.root;
      root.style.bottom = "";
      if (config.mountTo) {
        return;
      }
      var obstructionHeight = getFooterAwareBottomOverlap();
      if (obstructionHeight <= 0) {
        return;
      }
      var computedBottom = Number.parseFloat(window.getComputedStyle(root).bottom);
      if (!Number.isFinite(computedBottom)) {
        return;
      }
      root.style.bottom = computedBottom + obstructionHeight + "px";
    }
    function scheduleWidgetBottomOffsetSync(elements) {
      clearScheduledWidgetBottomOffsetSync();
      syncWidgetBottomOffsetRafId = window.requestAnimationFrame(function() {
        syncWidgetBottomOffsetRafId = 0;
        syncWidgetBottomOffset(elements || widgetElements);
      });
    }
    function destroyWidgetBottomOffsetTracking() {
      clearScheduledWidgetBottomOffsetSync();
      if (typeof teardownWidgetBottomOffsetTracking === "function") {
        teardownWidgetBottomOffsetTracking();
      }
      teardownWidgetBottomOffsetTracking = null;
    }
    function setupWidgetBottomOffsetTracking(elements) {
      destroyWidgetBottomOffsetTracking();
      if (!elements?.root) {
        return;
      }
      scheduleWidgetBottomOffsetSync(elements);
      if (!normalizeElementId(config?.footerElementId) && !normalizeCssSelector(config?.footerSelector) || config.mountTo) {
        return;
      }
      var handlePositionChange = function() {
        scheduleWidgetBottomOffsetSync(elements);
      };
      window.addEventListener("resize", handlePositionChange, { passive: true });
      window.addEventListener("scroll", handlePositionChange, { passive: true });
      var resizeObserver = null;
      if (typeof ResizeObserver === "function") {
        resizeObserver = new ResizeObserver(handlePositionChange);
        resizeObserver.observe(document.documentElement);
        var targetElement = resolveFooterOffsetElement();
        if (targetElement) {
          resizeObserver.observe(targetElement);
        }
      }
      var mutationObserver = null;
      if (typeof MutationObserver === "function") {
        mutationObserver = new MutationObserver(function() {
          if (resizeObserver) {
            var targetElement2 = resolveFooterOffsetElement();
            if (targetElement2) {
              resizeObserver.observe(targetElement2);
            }
          }
          handlePositionChange();
        });
        mutationObserver.observe(document.documentElement, {
          childList: true,
          subtree: true,
          attributes: true
        });
      }
      teardownWidgetBottomOffsetTracking = function() {
        window.removeEventListener("resize", handlePositionChange);
        window.removeEventListener("scroll", handlePositionChange);
        if (resizeObserver) {
          resizeObserver.disconnect();
        }
        if (mutationObserver) {
          mutationObserver.disconnect();
        }
      };
    }
    function loadExternalScript(src, globalName) {
      if (globalName && typeof window[globalName] !== "undefined") {
        return Promise.resolve(window[globalName]);
      }
      return new Promise(function(resolve, reject) {
        var existingScript = document.querySelector('script[data-lh-external-script="' + src + '"]');
        if (existingScript) {
          existingScript.addEventListener("load", function() {
            resolve(globalName ? window[globalName] : void 0);
          }, { once: true });
          existingScript.addEventListener("error", function() {
            reject(new Error("Failed to load external script: " + src));
          }, { once: true });
          return;
        }
        var script = document.createElement("script");
        script.src = src;
        script.async = true;
        script.setAttribute("data-lh-external-script", src);
        script.addEventListener("load", function() {
          resolve(globalName ? window[globalName] : void 0);
        }, { once: true });
        script.addEventListener("error", function() {
          reject(new Error("Failed to load external script: " + src));
        }, { once: true });
        document.head.appendChild(script);
      });
    }
    async function ensureCallVadAssetsLoaded() {
      if (window.ort && window.vad && window.vad.MicVAD) {
        return window.vad;
      }
      if (!callVadAssetsPromise) {
        callVadAssetsPromise = (async function() {
          var assetUrls = resolveWidgetRuntimeAssetUrls();
          await loadExternalScript(assetUrls.onnxRuntimeScriptUrl, "ort");
          await loadExternalScript(assetUrls.vadBundleUrl, "vad");
          if (!window.vad || !window.vad.MicVAD) {
            throw new Error("MicVAD did not load from CDN.");
          }
          return window.vad;
        })().catch(function(error) {
          callVadAssetsPromise = null;
          throw error;
        });
      }
      return callVadAssetsPromise;
    }
    function getFrameDb(frame) {
      if (!(frame instanceof Float32Array) || !frame.length) {
        return -96;
      }
      var sumSquares = 0;
      for (var i = 0; i < frame.length; i += 1) {
        sumSquares += frame[i] * frame[i];
      }
      var rms = Math.sqrt(sumSquares / frame.length);
      if (!(rms > 0)) {
        return -96;
      }
      return Math.max(-96, 20 * Math.log10(rms));
    }
    function isCallTtsPlaying() {
      return state.aiState === "speaking" || state.callState === "llm_tts";
    }
    function maybeStartCallSpeechCandidate(elements, triggerSource) {
      if (state.callSpeechActive || !state.callVadSpeechRealActive) {
        return false;
      }
      if (state.callVadFrameDb < config.callVadMinLoudnessDb) {
        return false;
      }
      var isTtsPlaying = isCallTtsPlaying();
      var now = Date.now();
      console.log("[call][VAD] speech candidate detected", {
        source: triggerSource || "micvad",
        frameDb: state.callVadFrameDb.toFixed(1),
        gateDb: Number(config.callVadMinLoudnessDb || -54).toFixed(1),
        callState: state.callState,
        aiState: state.aiState,
        isTtsPlaying
      });
      state.callSpeechActive = true;
      state.callSpeechConfirmed = !isTtsPlaying;
      state.callSpeechDetectedAt = now;
      state.callSpeechCandidateAt = now;
      state.callSpeechFrameCount = 0;
      state.callSpeechChunkCount = 0;
      state.callPreSpeechFlushPending = true;
      state.callSilenceSince = 0;
      state.callAwaitingTranscriptConfirmation = isTtsPlaying && state.callSocketReady;
      state.callTranscriptValidationDeadline = isTtsPlaying && state.callSocketReady ? now + 900 : 0;
      state.callPlaybackInterruptPending = isTtsPlaying;
      state.callLastSttText = "";
      state.callLastSttActivityAt = 0;
      state.callState = "stt_pending";
      state.aiState = resolveCallReadyAiState();
      render(elements);
      sendOrQueueCallEvent({ type: "speech_start" });
      if (isTtsPlaying) {
        console.log("[call][VAD] interrupting TTS after MicVAD real-start + loudness gate");
        sendOrQueueCallEvent({ type: "interrupt" });
        pauseCurrentAudioPlayback(elements);
      }
      return true;
    }
    let bindSafariAudioUnlock;
    let bindTextModeInteractions;
    let widgetElements = null;
    function configureWidgetUi() {
      const resolvedPersona = getResolvedPersonaConfig();
      const resolvedOpeningMessage = getResolvedOpeningMessage();
      const widgetUiFactory = config.uiVersion === "p2" ? createWidgetUiP2 : createWidgetUi;
      const widgetUiBindingsFactory = config.uiVersion === "p2" ? createWidgetUiP2Bindings : createWidgetUiBindings;
      var widgetUi = widgetUiFactory({
        canCancelVoiceInput,
        escapeHtml,
        getAnswerLinkColor: function() {
          return answerLinkColor;
        },
        getConfig: function() {
          return config;
        },
        getEmptyChatMessage: function() {
          return getResolvedEmptyChatMessage();
        },
        getLogoUrl,
        getPublicAssetUrl,
        getShapeTokens: function() {
          return shapeTokens;
        },
        getTheme: function() {
          return theme;
        },
        getWidgetFontFamily: function() {
          return widgetFontFamily;
        },
        isBackgroundDark,
        isLeadCaptureEnabled,
        markdownToHtml,
        shouldRenderLeadField,
        state,
        TEMP_CHAT_EMPTY_MESSAGE: resolvedOpeningMessage || DEFAULT_CHAT_EMPTY_MESSAGE,
        TEMP_NUDGE_TEXT: resolvedOpeningMessage || DEFAULT_NUDGE_TEXT,
        TEMP_PERSONA_AGENT_ROLE: resolvedPersona.agentRole,
        TEMP_PERSONA_AVATAR_URL: resolvedPersona.avatarUrl,
        TEMP_PERSONA_CTA: resolvedPersona.cta,
        TEMP_PERSONA_NAME: resolvedPersona.name,
        TEMP_PERSONA_ROLE: resolvedPersona.role,
        TEMP_WHATSAPP_URL
      });
      createRoot = widgetUi.createRoot;
      render = function(elements) {
        widgetUi.render(elements);
        scheduleWidgetBottomOffsetSync(elements);
      };
      ({
        bindAnswerLinkInteractions,
        bindCallNudgeInteractions,
        bindOutsideDismiss,
        bindSafariAudioUnlock,
        bindTextModeInteractions
      } = widgetUiBindingsFactory({
        state,
        render,
        getConfig: function() {
          return config;
        },
        getCallNudgePickupAnimationMs: function() {
          return CALL_NUDGE_PICKUP_ANIMATION_MS;
        },
        isIosWebkitBrowser,
        unlockAudioPlayback,
        beginCallGreetingFlow,
        clearCallNudgeHideTimer,
        permanentlyDismissCallNudge,
        showGreetingCardAfterPickup,
        greetAfterCallPickup,
        markUserInteraction,
        closeAnswerCard,
        closeVoiceMode,
        cancelPendingVoiceSubmit,
        applyOwnerLowCreditsLock,
        switchToVoiceMode,
        stopCurrentAudioPlayback,
        interruptVoiceSessionTurn,
        startVoiceCapture,
        stopVoiceCapture,
        startCall,
        endCall,
        canCancelVoiceInput,
        cancelActiveVoiceSession,
        setCallMuted,
        restoreMinimizedAnswerCard,
        restoreGreetingFollowUpSuggestionsForEmptyChat,
        submitLeadCapture,
        sendAssistantRequest
      }));
    }
    configureWidgetUi();
    function escapeHtml(str) {
      return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function normalizeOwnerLowCreditsMessage(value) {
      var normalized = String(value || "").trim();
      return normalized || OWNER_LOW_CREDITS_FALLBACK_MESSAGE;
    }
    async function readResponseError(response) {
      var payload = null;
      var text = "";
      var contentType = String(response.headers.get("content-type") || "").toLowerCase();
      if (contentType.indexOf("application/json") >= 0) {
        payload = await response.json().catch(function() {
          return null;
        });
        text = String(
          payload?.message_for_visitor || payload?.error || payload?.message || ""
        ).trim();
      } else {
        text = String(await response.text().catch(function() {
          return "";
        }) || "").trim();
      }
      return {
        payload,
        text
      };
    }
    function createHttpError(status, payload, text) {
      var error = new Error(text || `Request failed (${status})`);
      error.status = Number(status || 0);
      error.payload = payload || null;
      return error;
    }
    function isOwnerLowCreditsError(error) {
      var payload = error?.payload || null;
      var status = Number(error?.status || 0);
      var combinedText = [
        payload?.message_for_visitor,
        payload?.error,
        payload?.message,
        error?.message
      ].filter(Boolean).join(" ").toLowerCase();
      return status === 402 && (payload?.owner_low_credits === true || payload?.code === "assistant_widget_insufficient_credits" || combinedText.indexOf("low on credits") >= 0 || combinedText.indexOf("insufficient credits") >= 0);
    }
    function applyOwnerLowCreditsLock(elements, message) {
      var blockedMessage = normalizeOwnerLowCreditsMessage(message);
      state.billingBlocked = true;
      state.billingBlockedMessage = blockedMessage;
      state.userEndedVoiceMode = true;
      state.pendingVoiceSubmit = false;
      state.isSending = false;
      state.leadForm.error = "";
      state.leadForm.visible = false;
      state.leadForm.submitting = false;
      state.leadForm.submitted = false;
      state.followUpSuggestions = [];
      permanentlyDismissCallNudge(elements);
      clearRealtimeRestartTimer();
      stopCurrentAudioPlayback(elements, "idle");
      stopVoiceCapture(elements, { commit: false, reason: "manual" });
      resetRealtimeTranscriptState();
      state.mode = "text";
      state.aiState = "idle";
      state.latestCardText = blockedMessage;
      state.answerCardOpen = true;
      var lastMessage = state.textHistory[state.textHistory.length - 1];
      if (!lastMessage || lastMessage.role !== "assistant" || lastMessage.text !== blockedMessage) {
        state.textHistory.push({ role: "assistant", text: blockedMessage });
      }
      render(elements);
    }
    function isSafariBrowser() {
      const userAgent = String(navigator.userAgent || "");
      return /safari/i.test(userAgent) && !/(chrome|chromium|crios|android|fxios|edgios)/i.test(userAgent);
    }
    function isIosWebkitBrowser() {
      const userAgent = String(navigator.userAgent || "");
      return /iphone|ipad|ipod/i.test(userAgent) && /applewebkit/i.test(userAgent);
    }
    function isIosSafariBrowser() {
      return isSafariBrowser() && isIosWebkitBrowser();
    }
    function shouldUseSafariPcmPlayback() {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      return (isSafariBrowser() || isIosWebkitBrowser()) && Boolean(AudioContextClass);
    }
    const SILENT_WAV_DATA_URI = "data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQgAAAAA";
    const SAFARI_PCM_WORKLET_SOURCE = `
    class LandingHeroPcmPlayerProcessor extends AudioWorkletProcessor {
      constructor() {
        super();
        this.queue = [];
        this.currentChunk = null;
        this.currentOffset = 0;
        this.streamEnded = false;
        this.started = false;
        this.endedMessageSent = false;
        this.paused = false;

        this.port.onmessage = (event) => {
          const data = event.data || {};
          if (data.type === 'push' && data.samples) {
            this.queue.push(new Float32Array(data.samples));
            return;
          }
          if (data.type === 'pause') {
            this.paused = true;
            return;
          }
          if (data.type === 'resume') {
            this.paused = false;
            return;
          }
          if (data.type === 'end') {
            this.streamEnded = true;
          }
        };
      }

      process(inputs, outputs) {
        const output = outputs[0];
        const channel = output[0];

        if (this.paused) {
          channel.fill(0);
          for (let channelIndex = 1; channelIndex < output.length; channelIndex += 1) {
            output[channelIndex].set(channel);
          }
          return true;
        }

        for (let i = 0; i < channel.length; i += 1) {
          if (!this.currentChunk || this.currentOffset >= this.currentChunk.length) {
            this.currentChunk = this.queue.length ? this.queue.shift() : null;
            this.currentOffset = 0;
          }

          let sample = 0;
          if (this.currentChunk) {
            sample = this.currentChunk[this.currentOffset] || 0;
            this.currentOffset += 1;
            if (!this.started) {
              this.started = true;
              this.port.postMessage({ type: 'started' });
            }
          }

          channel[i] = sample;
        }

        for (let channelIndex = 1; channelIndex < output.length; channelIndex += 1) {
          output[channelIndex].set(channel);
        }

        if (this.streamEnded && !this.currentChunk && !this.queue.length && !this.endedMessageSent) {
          this.endedMessageSent = true;
          this.port.postMessage({ type: 'ended' });
        }

        return true;
      }
    }

    registerProcessor('landinghero-pcm-player', LandingHeroPcmPlayerProcessor);
  `;
    function getOrCreateTtsAudioElement() {
      if (state.ttsAudioElement) {
        return state.ttsAudioElement;
      }
      const audio = new Audio();
      audio.preload = "auto";
      audio.playsInline = true;
      audio.setAttribute("playsinline", "true");
      audio.setAttribute("webkit-playsinline", "true");
      audio.autoplay = false;
      audio.controls = false;
      audio.volume = 1;
      audio.defaultMuted = false;
      audio.muted = false;
      audio.style.display = "none";
      document.body.appendChild(audio);
      state.ttsAudioElement = audio;
      return audio;
    }
    function getOrCreateTtsAudioContext() {
      if (state.ttsAudioContext && state.ttsAudioContext.state !== "closed") {
        return state.ttsAudioContext;
      }
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        return null;
      }
      state.ttsAudioContext = new AudioContextClass({
        latencyHint: "interactive"
      });
      state.ttsAudioContext.addEventListener("statechange", function() {
        console.log("[LandingHero Assistant] TTS audio context state changed", {
          state: state.ttsAudioContext?.state || "unknown",
          iosSafari: isIosSafariBrowser()
        });
      });
      return state.ttsAudioContext;
    }
    async function ensureSafariAudioContextRunning() {
      const context = getOrCreateTtsAudioContext();
      if (!context) {
        return null;
      }
      if (context.state !== "running") {
        try {
          await context.resume();
        } catch (error) {
          console.warn("[LandingHero Assistant] Could not resume TTS audio context", error);
        }
      }
      if (context.state !== "running") {
        console.warn("[LandingHero Assistant] TTS audio context is not running", {
          state: context.state,
          iosSafari: isIosSafariBrowser()
        });
      }
      return context;
    }
    function setIosSafariAudioSessionType(type) {
      if (!isIosWebkitBrowser()) {
        return;
      }
      const audioSession = navigator.audioSession;
      if (!audioSession || typeof audioSession.type !== "string") {
        return;
      }
      try {
        if (audioSession.type === type) {
          return;
        }
        audioSession.type = type;
        console.log("[LandingHero Assistant] iOS Safari audio session set", { type });
      } catch (error) {
        console.warn("[LandingHero Assistant] Could not set iOS Safari audio session type", {
          type,
          error
        });
      }
    }
    function createIosSafariPlaybackChain(context) {
      if (!isIosWebkitBrowser() || !context?.createGain || !context?.createDynamicsCompressor) {
        return null;
      }
      const compressor = context.createDynamicsCompressor();
      compressor.threshold.value = -24;
      compressor.knee.value = 18;
      compressor.ratio.value = 3;
      compressor.attack.value = 3e-3;
      compressor.release.value = 0.25;
      const gainNode = context.createGain();
      gainNode.gain.value = 1.8;
      compressor.connect(gainNode);
      gainNode.connect(context.destination);
      return {
        input: compressor,
        gainNode,
        compressor
      };
    }
    async function ensureSafariPcmWorkletReady() {
      const context = getOrCreateTtsAudioContext();
      if (!context || !context.audioWorklet) {
        throw new Error("AudioWorklet is not available for Safari PCM playback.");
      }
      if (state.ttsPcmWorkletReadyPromise) {
        return state.ttsPcmWorkletReadyPromise;
      }
      if (!state.ttsPcmWorkletUrl) {
        state.ttsPcmWorkletUrl = URL.createObjectURL(new Blob([SAFARI_PCM_WORKLET_SOURCE], {
          type: "application/javascript"
        }));
      }
      state.ttsPcmWorkletReadyPromise = context.audioWorklet.addModule(state.ttsPcmWorkletUrl);
      return state.ttsPcmWorkletReadyPromise;
    }
    async function unlockAudioPlayback() {
      if (shouldUseSafariPcmPlayback()) {
        if (state.audioPlaybackUnlocked) {
          return;
        }
        if (state.audioUnlockPromise) {
          return state.audioUnlockPromise;
        }
        const context = await ensureSafariAudioContextRunning();
        state.audioUnlockPromise = (async function() {
          if (!context) {
            return;
          }
          try {
            const buffer = context.createBuffer(1, 1, context.sampleRate || 24e3);
            const sourceNode = context.createBufferSource();
            sourceNode.buffer = buffer;
            sourceNode.connect(context.destination);
            sourceNode.start(0);
            state.audioPlaybackUnlocked = true;
          } catch (error) {
            console.warn("[LandingHero Assistant] Could not unlock Safari PCM playback", error);
          } finally {
            state.audioUnlockPromise = null;
          }
        })();
        return state.audioUnlockPromise;
      }
      if (!isSafariBrowser()) {
        return;
      }
      if (state.audioPlaybackUnlocked) {
        return;
      }
      if (state.audioUnlockPromise) {
        return state.audioUnlockPromise;
      }
      const audio = getOrCreateTtsAudioElement();
      state.audioUnlockPromise = (async function() {
        const previousMuted = audio.muted;
        const previousSrc = audio.src;
        try {
          audio.muted = true;
          audio.src = SILENT_WAV_DATA_URI;
          audio.currentTime = 0;
          await audio.play();
          audio.pause();
          audio.currentTime = 0;
          state.audioPlaybackUnlocked = true;
        } catch (error) {
          console.warn("[LandingHero Assistant] Could not unlock audio playback", error);
        } finally {
          audio.muted = previousMuted;
          if (!previousSrc) {
            audio.removeAttribute("src");
          } else if (audio.src !== previousSrc) {
            audio.src = previousSrc;
          }
          state.audioUnlockPromise = null;
        }
      })();
      return state.audioUnlockPromise;
    }
    function pcm16ToFloat32(uint8Buffer) {
      const sampleCount = Math.floor(uint8Buffer.length / 2);
      const output = new Float32Array(sampleCount);
      for (let i = 0; i < sampleCount; i += 1) {
        const byteOffset = i * 2;
        let sample = uint8Buffer[byteOffset] | uint8Buffer[byteOffset + 1] << 8;
        if (sample & 32768) {
          sample -= 65536;
        }
        output[i] = sample / 32768;
      }
      return output;
    }
    function resampleFloat32Mono(samples, sourceSampleRate, targetSampleRate) {
      if (!samples.length || sourceSampleRate === targetSampleRate) {
        return samples;
      }
      const outputLength = Math.max(1, Math.round(samples.length * targetSampleRate / sourceSampleRate));
      const output = new Float32Array(outputLength);
      const ratio = sourceSampleRate / targetSampleRate;
      for (let i = 0; i < outputLength; i += 1) {
        const sourceIndex = i * ratio;
        const leftIndex = Math.floor(sourceIndex);
        const rightIndex = Math.min(samples.length - 1, leftIndex + 1);
        const weight = sourceIndex - leftIndex;
        output[i] = samples[leftIndex] * (1 - weight) + samples[rightIndex] * weight;
      }
      return output;
    }
    function clearTranscriptWordPollTimer() {
      if (state.transcriptWordPollTimer) {
        clearInterval(state.transcriptWordPollTimer);
        state.transcriptWordPollTimer = null;
      }
    }
    function clearCommittedTranscriptTimer() {
      if (state.committedTranscriptTimer) {
        clearTimeout(state.committedTranscriptTimer);
        state.committedTranscriptTimer = null;
      }
    }
    function getEligibleTranscriptWords(text, includeLastWord) {
      var normalized = String(text || "").replace(/\s+/g, " ").trim();
      if (!normalized) return [];
      var words = normalized.split(/\s+/u).filter(Boolean);
      if (!includeLastWord && words.length) {
        words.pop();
      }
      return words;
    }
    function getLastTranscriptWord(text) {
      var words = getEligibleTranscriptWords(text, true);
      return words.length ? words[words.length - 1] : "";
    }
    function syncTranscriptWordQueue(text, includeLastWord) {
      var words = getEligibleTranscriptWords(text, includeLastWord);
      var displayedCount = state.transcriptWordQueue.reduce(function(count, entry) {
        return count + (entry.displayed ? 1 : 0);
      }, 0);
      state.transcriptWordQueue = words.map(function(word, index) {
        return {
          word,
          displayed: index < displayedCount
        };
      });
    }
    function pumpTranscriptWordQueue(elements) {
      var nextEntries = state.transcriptWordQueue.filter(function(entry) {
        return !entry.displayed;
      }).slice(0, 5);
      if (!nextEntries.length) {
        return;
      }
      var remaining = nextEntries.length;
      for (var i = 0; i < state.transcriptWordQueue.length && remaining > 0; i++) {
        if (state.transcriptWordQueue[i].displayed) {
          continue;
        }
        state.transcriptWordQueue[i].displayed = true;
        remaining -= 1;
      }
      state.partialTranscript = nextEntries.map(function(entry) {
        return entry.word;
      }).join(" ");
      updateTranscriptDisplay(elements);
    }
    function updateTranscriptDisplay(elements) {
      var transcript = elements.transcript;
      var text = state.partialTranscript || "";
      if (text) {
        elements.voiceLabelText.className = "lh-voice-label-text hidden";
      }
      var existingBlocks = transcript.querySelectorAll(".lh-word-block");
      existingBlocks.forEach(function(block) {
        if (!block.classList.contains("exiting")) {
          block.classList.add("exiting");
          setTimeout(function() {
            if (block.parentNode) {
              block.parentNode.removeChild(block);
            }
          }, 300);
        }
      });
      if (text) {
        var wordBlock = document.createElement("div");
        wordBlock.className = "lh-word-block";
        wordBlock.textContent = text;
        transcript.appendChild(wordBlock);
      }
      transcript.className = "lh-transcript" + (text ? " visible" : "");
    }
    function flushTranscriptWordQueue(elements) {
      var remainingEntries = state.transcriptWordQueue.filter(function(entry) {
        return !entry.displayed;
      });
      if (!remainingEntries.length) {
        return;
      }
      state.transcriptWordQueue.forEach(function(entry) {
        entry.displayed = true;
      });
      state.partialTranscript = remainingEntries.map(function(entry) {
        return entry.word;
      }).join(" ");
      updateTranscriptDisplay(elements);
    }
    function ensureTranscriptWordPoll(elements) {
      if (state.transcriptWordPollTimer) {
        return;
      }
      state.transcriptWordPollTimer = setInterval(function() {
        pumpTranscriptWordQueue(elements);
      }, 900);
    }
    function isBackgroundDark(element) {
      var bgColor = window.getComputedStyle(element).backgroundColor;
      var match = bgColor.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!match) return true;
      var r = parseInt(match[1], 10);
      var g2 = parseInt(match[2], 10);
      var b2 = parseInt(match[3], 10);
      var luminance = (0.299 * r + 0.587 * g2 + 0.114 * b2) / 255;
      return luminance < 0.5;
    }
    function getLogoUrl(isDark) {
      var base = config.apiBaseUrl.replace(/\/api$/, "");
      return isDark ? base + "/public/full_logo_dark_background.PNG" : base + "/public/full_logo_white_bg.png";
    }
    function getPublicAssetUrl(filename) {
      var base = config.apiBaseUrl.replace(/\/api$/, "");
      return base + "/public/" + filename;
    }
    function isExternalHref(href) {
      return /^[a-z][a-z0-9+.-]*:/i.test(String(href || ""));
    }
    function resolveSafeAssistantImageSrc(src) {
      var rawSrc = String(src || "").trim();
      if (!rawSrc) {
        return "";
      }
      try {
        var resolvedUrl = new URL(rawSrc, window.location.href);
        var protocol = String(resolvedUrl.protocol || "").toLowerCase();
        if (protocol === "https:") {
          return resolvedUrl.toString();
        }
        if (protocol === "http:" && resolvedUrl.origin === window.location.origin) {
          return resolvedUrl.toString();
        }
      } catch (_2) {
        return "";
      }
      return "";
    }
    const markdownRenderer = new g.Renderer();
    markdownRenderer.link = function({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      if (!href) {
        return text;
      }
      const safeHref = String(href);
      const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
      const externalAttrs = !config.onNavigate && isExternalHref(safeHref) ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${escapeHtml(safeHref)}"${titleAttr}${externalAttrs}>${text}</a>`;
    };
    markdownRenderer.image = function({ href, title, text }) {
      var safeSrc = resolveSafeAssistantImageSrc(href);
      var altText = String(text || "").trim();
      var safeAltText = escapeHtml(altText);
      var titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
      if (!safeSrc) {
        return safeAltText;
      }
      if (!config.experimentalImageResponsesEnabled) {
        return `<a href="${escapeHtml(safeSrc)}"${titleAttr} target="_blank" rel="noopener noreferrer">${safeAltText || escapeHtml(safeSrc)}</a>`;
      }
      return `<img class="lh-assistant-inline-image" src="${escapeHtml(safeSrc)}" alt="${safeAltText}"${titleAttr} loading="lazy" decoding="async" referrerpolicy="no-referrer" />`;
    };
    g.setOptions({
      gfm: true,
      breaks: true,
      renderer: markdownRenderer
    });
    function markdownToHtml(markdown) {
      const safeMarkdown = escapeHtml(markdown || "");
      try {
        return g.parse(safeMarkdown);
      } catch (error) {
        console.error("[LandingHero Assistant] Markdown render error", error);
        return `<p>${safeMarkdown.replace(/\n/g, "<br>")}</p>`;
      }
    }
    function getStoredSessionId() {
      try {
        return localStorage.getItem(config.storageKey) || "";
      } catch (_2) {
        return "";
      }
    }
    function setStoredSessionId(id) {
      if (!id) return;
      var previousId = getStoredSessionId();
      try {
        localStorage.setItem(config.storageKey, id);
      } catch (_2) {
      }
      if (previousId && previousId !== id) {
        state.leadForm.email = "";
        state.leadForm.phone = "";
        state.leadForm.error = "";
        state.leadForm.visible = false;
        state.leadForm.submitting = false;
        state.leadForm.submitted = false;
        clearWidgetState();
      }
    }
    function getWidgetStateKey() {
      return config.storageKey + "_state";
    }
    function saveWidgetState() {
      if (!state.textHistory.length && !state.latestCardText) {
        console.log("[LandingHero Assistant] saveWidgetState skipped \u2014 nothing to save");
        return;
      }
      try {
        var snapshot = {
          sessionId: getStoredSessionId(),
          textHistory: state.textHistory,
          latestCardText: state.latestCardText,
          followUpSuggestions: state.followUpSuggestions,
          chatWasOpen: state.mode === "text" && state.answerCardOpen
        };
        localStorage.setItem(getWidgetStateKey(), JSON.stringify(snapshot));
        console.log("[LandingHero Assistant] saveWidgetState saved", { sessionId: snapshot.sessionId, historyCount: snapshot.textHistory.length, chatWasOpen: snapshot.chatWasOpen });
      } catch (_2) {
      }
    }
    function loadWidgetState() {
      try {
        var raw = localStorage.getItem(getWidgetStateKey());
        return raw ? JSON.parse(raw) : null;
      } catch (_2) {
        return null;
      }
    }
    function clearWidgetState() {
      try {
        localStorage.removeItem(getWidgetStateKey());
      } catch (_2) {
      }
    }
    function restoreWidgetState() {
      var saved = loadWidgetState();
      if (!saved) {
        console.log("[LandingHero Assistant] restoreWidgetState \u2014 nothing saved");
        return;
      }
      var currentSessionId = getStoredSessionId();
      console.log("[LandingHero Assistant] restoreWidgetState", { savedSessionId: saved.sessionId, currentSessionId, historyCount: saved.textHistory?.length || 0, chatWasOpen: saved.chatWasOpen });
      if (saved.sessionId && currentSessionId && saved.sessionId !== currentSessionId) {
        console.log("[LandingHero Assistant] restoreWidgetState \u2014 session mismatch, clearing");
        clearWidgetState();
        return;
      }
      if (Array.isArray(saved.textHistory) && saved.textHistory.length) {
        state.textHistory = saved.textHistory;
      }
      if (saved.latestCardText) {
        state.latestCardText = saved.latestCardText;
      }
      if (config.followUpMessagesEnabled && Array.isArray(saved.followUpSuggestions) && saved.followUpSuggestions.length) {
        state.followUpSuggestions = normalizeFollowUpSuggestions(saved.followUpSuggestions);
      }
      if (saved.chatWasOpen) {
        state.mode = "text";
        state.answerCardOpen = true;
        state.minimized = false;
        state.visible = true;
      }
    }
    function parseSsePayload(raw) {
      const lines = raw.split("\n");
      let data = "";
      for (const line of lines) {
        if (line.startsWith("data:")) {
          data += line.slice(5).trim();
        }
      }
      if (!data) return null;
      try {
        return JSON.parse(data);
      } catch (_2) {
        return null;
      }
    }
    async function readSseStream(response, onEvent) {
      if (!response.body) return;
      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let buffer = "";
      while (true) {
        const result = await reader.read();
        if (result.done) break;
        buffer += decoder.decode(result.value, { stream: true });
        let boundaryIndex;
        while ((boundaryIndex = buffer.indexOf("\n\n")) !== -1) {
          const rawEvent = buffer.slice(0, boundaryIndex).trim();
          buffer = buffer.slice(boundaryIndex + 2);
          if (!rawEvent) continue;
          const event = parseSsePayload(rawEvent);
          if (event) onEvent(event);
        }
      }
    }
    function resetCurrentAudioDonePromise() {
      if (typeof state.resolveCurrentAudioDone === "function") {
        state.resolveCurrentAudioDone();
      }
      state.currentAudioDonePromise = new Promise(function(resolve) {
        state.resolveCurrentAudioDone = resolve;
      });
      return state.currentAudioDonePromise;
    }
    function resolveCurrentAudioDonePromise() {
      if (typeof state.resolveCurrentAudioDone === "function") {
        state.resolveCurrentAudioDone();
      }
      state.resolveCurrentAudioDone = null;
      state.currentAudioDonePromise = null;
    }
    function wait(ms) {
      return new Promise(function(resolve) {
        setTimeout(resolve, ms);
      });
    }
    async function fetchVoiceSummaryAudio(text, options) {
      if (!text) return null;
      var settings = Object.assign({ languageCode: "", featureTag: "assistant/chat-tts", ttsProvider: "" }, options);
      const requestStartedAt = performance.now();
      const effectiveVoiceLanguageCode = settings.languageCode || state.latestVoiceLanguageCode || resolvePreferredLanguageCode();
      const shouldUseSafariPcm = shouldUseSafariPcmPlayback();
      console.log("[LandingHero Assistant] TTS request started", {
        languageCode: effectiveVoiceLanguageCode || null,
        voiceId: config.voiceId || null,
        textLength: String(text || "").length,
        safariPcm: shouldUseSafariPcm
      });
      const response = await fetch(`${config.apiBaseUrl}/assistant/tts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text,
          voice_id: config.voiceId || void 0,
          language_code: effectiveVoiceLanguageCode || void 0,
          tts_provider: settings.ttsProvider || void 0,
          playback_target: shouldUseSafariPcm ? "safari_pcm" : void 0,
          project_id: config.projectId,
          session_id: getStoredSessionId() || void 0,
          feature_tag: settings.featureTag || "assistant/chat-tts"
        })
      });
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || `TTS failed (${response.status})`);
      }
      var generationMs = Number(response.headers.get("X-TTS-Generation-Ms") || "0") || null;
      var streamingEnabled = response.headers.get("X-TTS-Streaming") === "true";
      var modelId = response.headers.get("X-TTS-Model-Id") || null;
      var voiceId = response.headers.get("X-TTS-Voice-Id") || null;
      var audioFormat = response.headers.get("X-TTS-Audio-Format") || "";
      var sampleRate = Number(response.headers.get("X-TTS-Sample-Rate") || "0") || 0;
      if (shouldUseSafariPcm) {
        const audioBufferData = await response.arrayBuffer();
        const responseReadyAt2 = performance.now();
        console.log("[LandingHero Assistant] Safari audio buffer ready", {
          totalFetchMs: Math.round(responseReadyAt2 - requestStartedAt),
          generationMs,
          audioFormat: audioFormat || response.headers.get("content-type") || "unknown",
          sampleRate: sampleRate || null,
          modelId,
          voiceId
        });
        return {
          kind: "safari_audio_buffer",
          audioBufferData,
          requestStartedAt,
          responseReadyAt: responseReadyAt2,
          generationMs,
          cancelStream: null
        };
      }
      if (streamingEnabled && response.body && typeof MediaSource !== "undefined" && typeof MediaSource.isTypeSupported === "function" && MediaSource.isTypeSupported("audio/mpeg")) {
        var streamPayload = createStreamingVoiceSummaryAudio(response, {
          requestStartedAt,
          generationMs,
          modelId,
          voiceId
        });
        const responseReadyAt2 = await streamPayload.readyPromise;
        console.log("[LandingHero Assistant] TTS stream ready", {
          totalFetchMs: Math.round(responseReadyAt2 - requestStartedAt),
          generationMs,
          modelId,
          voiceId
        });
        return {
          audioUrl: streamPayload.audioUrl,
          requestStartedAt,
          responseReadyAt: responseReadyAt2,
          generationMs,
          cancelStream: streamPayload.cancel
        };
      }
      const audioBlob = await response.blob();
      const responseReadyAt = performance.now();
      console.log("[LandingHero Assistant] TTS response ready", {
        totalFetchMs: Math.round(responseReadyAt - requestStartedAt),
        generationMs,
        transportAndDecodeMs: generationMs == null ? null : Math.round(responseReadyAt - requestStartedAt - generationMs),
        modelId,
        voiceId
      });
      return {
        audioUrl: URL.createObjectURL(audioBlob),
        kind: "html_audio",
        requestStartedAt,
        responseReadyAt,
        generationMs,
        cancelStream: null
      };
    }
    async function fetchCallGreeting() {
      const preferredLanguageCode = resolvePrimaryGreetingLanguageCode();
      const response = await fetch(`${config.apiBaseUrl}/assistant/greeting`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          project_id: config.projectId,
          language_code: preferredLanguageCode || void 0
        })
      });
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || `Greeting request failed (${response.status})`);
      }
      const data = await response.json();
      return {
        text: String(data?.text || "").trim() || CALL_NUDGE_GREETING,
        followUpSuggestions: normalizeFollowUpSuggestions(data?.follow_up_suggestions),
        languageCode: String(data?.language_code || preferredLanguageCode || "").trim().toLowerCase()
      };
    }
    async function primeCallGreetingCache() {
      const greetingLanguageCode = resolvePrimaryGreetingLanguageCode();
      if (state.cachedCallGreeting?.text && state.cachedCallGreetingLanguageCode === greetingLanguageCode) {
        return state.cachedCallGreeting;
      }
      if (state.cachedCallGreetingByLanguage[greetingLanguageCode]?.text) {
        state.cachedCallGreeting = state.cachedCallGreetingByLanguage[greetingLanguageCode];
        state.cachedCallGreetingLanguageCode = greetingLanguageCode;
        return state.cachedCallGreeting;
      }
      if (state.cachedCallGreetingPromiseByLanguage[greetingLanguageCode]) {
        return state.cachedCallGreetingPromiseByLanguage[greetingLanguageCode];
      }
      state.cachedCallGreetingPromiseByLanguage[greetingLanguageCode] = fetchCallGreeting().then(function(greetingPayload) {
        state.cachedCallGreetingByLanguage[greetingLanguageCode] = greetingPayload;
        state.cachedCallGreeting = greetingPayload;
        state.cachedCallGreetingLanguageCode = greetingLanguageCode;
        return greetingPayload;
      }).catch(function(error) {
        console.error("[LandingHero Assistant] Call greeting prefetch error", error);
        const fallbackGreeting = {
          text: CALL_NUDGE_GREETING,
          followUpSuggestions: [],
          languageCode: greetingLanguageCode
        };
        state.cachedCallGreetingByLanguage[greetingLanguageCode] = fallbackGreeting;
        state.cachedCallGreeting = fallbackGreeting;
        state.cachedCallGreetingLanguageCode = greetingLanguageCode;
        return state.cachedCallGreeting;
      }).finally(function() {
        delete state.cachedCallGreetingPromiseByLanguage[greetingLanguageCode];
      });
      return state.cachedCallGreetingPromiseByLanguage[greetingLanguageCode];
    }
    async function primeCallGreetingAudioCache() {
      const greetingLanguageCode = resolvePrimaryGreetingLanguageCode();
      if (state.cachedCallGreetingAudio && state.cachedCallGreetingAudioLanguageCode === greetingLanguageCode) {
        return state.cachedCallGreetingAudio;
      }
      if (state.cachedCallGreetingAudioByLanguage[greetingLanguageCode]) {
        state.cachedCallGreetingAudio = state.cachedCallGreetingAudioByLanguage[greetingLanguageCode];
        state.cachedCallGreetingAudioLanguageCode = greetingLanguageCode;
        return state.cachedCallGreetingAudio;
      }
      if (state.cachedCallGreetingAudioPromiseByLanguage[greetingLanguageCode]) {
        return state.cachedCallGreetingAudioPromiseByLanguage[greetingLanguageCode];
      }
      state.cachedCallGreetingAudioPromiseByLanguage[greetingLanguageCode] = primeCallGreetingCache().then(function(greetingPayload) {
        return fetchVoiceSummaryAudio(greetingPayload.text, {
          languageCode: greetingPayload.languageCode,
          featureTag: "assistant/greeting-tts-prefetch"
        });
      }).then(function(audioPayload) {
        state.cachedCallGreetingAudioByLanguage[greetingLanguageCode] = audioPayload;
        state.cachedCallGreetingAudio = audioPayload;
        state.cachedCallGreetingAudioLanguageCode = greetingLanguageCode;
        return audioPayload;
      }).catch(function(error) {
        console.error("[LandingHero Assistant] Call greeting audio prefetch error", error);
        state.cachedCallGreetingAudio = null;
        return null;
      }).finally(function() {
        delete state.cachedCallGreetingAudioPromiseByLanguage[greetingLanguageCode];
      });
      return state.cachedCallGreetingAudioPromiseByLanguage[greetingLanguageCode];
    }
    function createStreamingVoiceSummaryAudio(response, meta) {
      var mediaSource = new MediaSource();
      var audioUrl = URL.createObjectURL(mediaSource);
      var reader = response.body.getReader();
      var queue = [];
      var sourceBuffer = null;
      var streamEnded = false;
      var cancelled = false;
      var readyResolved = false;
      var readyPromiseResolve;
      var readyPromiseReject;
      var readyPromise = new Promise(function(resolve, reject) {
        readyPromiseResolve = resolve;
        readyPromiseReject = reject;
      });
      function resolveReady() {
        if (readyResolved) return;
        readyResolved = true;
        readyPromiseResolve(performance.now());
      }
      function maybeFinishStream() {
        if (!streamEnded || !sourceBuffer || sourceBuffer.updating || queue.length || mediaSource.readyState !== "open") {
          return;
        }
        try {
          mediaSource.endOfStream();
        } catch (_2) {
        }
      }
      function appendNextChunk() {
        if (!sourceBuffer || sourceBuffer.updating || !queue.length) {
          maybeFinishStream();
          return;
        }
        var chunk = queue.shift();
        try {
          sourceBuffer.appendBuffer(chunk);
          resolveReady();
        } catch (error) {
          if (!readyResolved) {
            readyPromiseReject(error);
          }
        }
      }
      mediaSource.addEventListener("sourceopen", function() {
        if (mediaSource.readyState !== "open") return;
        try {
          sourceBuffer = mediaSource.addSourceBuffer("audio/mpeg");
        } catch (error) {
          if (!readyResolved) {
            readyPromiseReject(error);
          }
          return;
        }
        sourceBuffer.mode = "sequence";
        sourceBuffer.addEventListener("updateend", appendNextChunk);
        appendNextChunk();
      }, { once: true });
      (async function() {
        try {
          while (!cancelled) {
            var result = await reader.read();
            if (result.done) {
              break;
            }
            if (result.value && result.value.length) {
              queue.push(result.value);
              appendNextChunk();
            }
          }
          streamEnded = true;
          if (!readyResolved) {
            resolveReady();
          }
          maybeFinishStream();
        } catch (error) {
          if (!cancelled && !readyResolved) {
            readyPromiseReject(error);
          }
        }
      })();
      return {
        audioUrl,
        readyPromise,
        cancel: function() {
          cancelled = true;
          try {
            reader.cancel();
          } catch (_2) {
          }
        },
        meta
      };
    }
    function createStreamingPcmVoiceSummaryAudio(response, meta) {
      var reader = response.body.getReader();
      var chunkQueue = [];
      var waiters = [];
      var readyResolved = false;
      var cancelled = false;
      var streamEnded = false;
      var readyPromiseResolve;
      var readyPromiseReject;
      var readyPromise = new Promise(function(resolve, reject) {
        readyPromiseResolve = resolve;
        readyPromiseReject = reject;
      });
      function resolveReady() {
        if (readyResolved) return;
        readyResolved = true;
        readyPromiseResolve(performance.now());
      }
      function flushWaiters() {
        while (waiters.length) {
          var waiter = waiters.shift();
          waiter();
        }
      }
      (async function() {
        try {
          while (!cancelled) {
            var result = await reader.read();
            if (result.done) {
              break;
            }
            if (result.value && result.value.length) {
              chunkQueue.push(result.value);
              resolveReady();
              flushWaiters();
            }
          }
          streamEnded = true;
          resolveReady();
          flushWaiters();
        } catch (error) {
          if (!cancelled) {
            if (!readyResolved) {
              readyPromiseReject(error);
            }
            streamEnded = true;
            flushWaiters();
          }
        }
      })();
      return {
        readyPromise,
        readChunk: async function() {
          while (!chunkQueue.length && !streamEnded) {
            await new Promise(function(resolve) {
              waiters.push(resolve);
            });
          }
          return chunkQueue.length ? chunkQueue.shift() : null;
        },
        cancel: function() {
          cancelled = true;
          streamEnded = true;
          flushWaiters();
          try {
            reader.cancel();
          } catch (_2) {
          }
        },
        meta
      };
    }
    async function playSafariDecodedVoiceSummary(audioPayload, elements) {
      try {
        stopCurrentAudioPlayback(elements);
        setIosSafariAudioSessionType("playback");
        const context = await ensureSafariAudioContextRunning();
        if (!context) {
          throw new Error("AudioContext is not available for Safari decoded playback.");
        }
        if (context.state !== "running") {
          throw new Error(`Safari audio context is not running (${context.state}).`);
        }
        state.aiState = "speaking";
        render(elements);
        const decodedBuffer = await context.decodeAudioData(audioPayload.audioBufferData.slice(0));
        const sourceNode = context.createBufferSource();
        sourceNode.buffer = decodedBuffer;
        const playbackChain = createIosSafariPlaybackChain(context);
        sourceNode.connect(playbackChain ? playbackChain.input : context.destination);
        let cleanedUp = false;
        let playbackLogged = false;
        const cleanupAudioPlayback = function(nextAiState) {
          if (cleanedUp) return;
          cleanedUp = true;
          try {
            sourceNode.stop();
          } catch (_2) {
          }
          try {
            sourceNode.disconnect();
          } catch (_2) {
          }
          if (playbackChain) {
            try {
              playbackChain.compressor.disconnect();
            } catch (_2) {
            }
            try {
              playbackChain.gainNode.disconnect();
            } catch (_2) {
            }
          }
          if (state.currentAudioCleanup === cleanupAudioPlayback) {
            state.currentAudioCleanup = null;
          }
          if (state.currentAudio === sourceNode) {
            state.currentAudio = null;
          }
          state.aiState = nextAiState || "idle";
          resolveCurrentAudioDonePromise();
          render(elements);
        };
        sourceNode.addEventListener("ended", function() {
          cleanupAudioPlayback("idle");
        }, { once: true });
        resetCurrentAudioDonePromise();
        state.currentAudio = sourceNode;
        state.currentAudioCleanup = cleanupAudioPlayback;
        if (!playbackLogged) {
          playbackLogged = true;
          const playbackStartedAt = performance.now();
          console.log("[LandingHero Assistant] Safari decoded playback started", {
            afterFetchReadyMs: Math.round(playbackStartedAt - audioPayload.responseReadyAt),
            endToEndFromTtsRequestMs: Math.round(playbackStartedAt - audioPayload.requestStartedAt),
            generationMs: audioPayload.generationMs,
            bufferDurationMs: Math.round(decodedBuffer.duration * 1e3),
            iosGainBoost: playbackChain ? playbackChain.gainNode.gain.value : 1
          });
        }
        sourceNode.start();
      } catch (error) {
        console.error("[LandingHero Assistant] Safari decoded playback error", error);
        if (state.currentAudioCleanup) {
          state.currentAudioCleanup("idle");
        } else {
          state.aiState = "idle";
          render(elements);
        }
      }
    }
    async function playSafariPcmVoiceSummary(audioPayload, elements) {
      try {
        stopCurrentAudioPlayback(elements);
        const context = getOrCreateTtsAudioContext();
        if (!context) {
          throw new Error("AudioContext is not available for Safari PCM playback.");
        }
        await ensureSafariPcmWorkletReady();
        if (context.state === "suspended") {
          await context.resume();
        }
        state.aiState = "speaking";
        render(elements);
        const node = new AudioWorkletNode(context, "landinghero-pcm-player", {
          numberOfInputs: 0,
          numberOfOutputs: 1,
          outputChannelCount: [1]
        });
        node.connect(context.destination);
        let cleanedUp = false;
        let playbackLogged = false;
        let carryoverByte = null;
        let paused = false;
        const cleanupAudioPlayback = function(nextAiState) {
          if (cleanedUp) return;
          cleanedUp = true;
          if (typeof audioPayload.cancelStream === "function") {
            audioPayload.cancelStream();
          }
          try {
            node.port.postMessage({ type: "end" });
          } catch (_2) {
          }
          try {
            node.disconnect();
          } catch (_2) {
          }
          if (state.currentAudioCleanup === cleanupAudioPlayback) {
            state.currentAudioCleanup = null;
          }
          if (state.currentAudioPause === pauseAudioPlayback) {
            state.currentAudioPause = null;
          }
          if (state.currentAudioResume === resumeAudioPlayback) {
            state.currentAudioResume = null;
          }
          if (state.currentAudio === node) {
            state.currentAudio = null;
          }
          state.aiState = nextAiState || "idle";
          resolveCurrentAudioDonePromise();
          render(elements);
        };
        const pauseAudioPlayback = function() {
          if (cleanedUp || paused) return;
          paused = true;
          try {
            node.port.postMessage({ type: "pause" });
          } catch (_2) {
          }
        };
        const resumeAudioPlayback = function() {
          if (cleanedUp || !paused) return;
          paused = false;
          try {
            node.port.postMessage({ type: "resume" });
          } catch (_2) {
          }
        };
        node.port.onmessage = function(event) {
          const data = event.data || {};
          if (data.type === "started" && !playbackLogged) {
            playbackLogged = true;
            const playbackStartedAt = performance.now();
            console.log("[LandingHero Assistant] Safari PCM playback started", {
              afterFetchReadyMs: Math.round(playbackStartedAt - audioPayload.responseReadyAt),
              endToEndFromTtsRequestMs: Math.round(playbackStartedAt - audioPayload.requestStartedAt),
              generationMs: audioPayload.generationMs,
              sourceSampleRate: audioPayload.sampleRate,
              outputSampleRate: context.sampleRate
            });
          }
          if (data.type === "ended") {
            cleanupAudioPlayback("idle");
          }
        };
        resetCurrentAudioDonePromise();
        state.currentAudio = node;
        state.currentAudioCleanup = cleanupAudioPlayback;
        state.currentAudioPause = pauseAudioPlayback;
        state.currentAudioResume = resumeAudioPlayback;
        while (true) {
          const rawChunk = await audioPayload.readChunk();
          if (!rawChunk) {
            break;
          }
          let chunk = rawChunk;
          if (carryoverByte !== null) {
            const prefixedChunk = new Uint8Array(chunk.length + 1);
            prefixedChunk[0] = carryoverByte;
            prefixedChunk.set(chunk, 1);
            chunk = prefixedChunk;
            carryoverByte = null;
          }
          if (chunk.length % 2 === 1) {
            carryoverByte = chunk[chunk.length - 1];
            chunk = chunk.slice(0, chunk.length - 1);
          }
          if (!chunk.length) {
            continue;
          }
          const floatSamples = pcm16ToFloat32(chunk);
          const resampledSamples = resampleFloat32Mono(floatSamples, audioPayload.sampleRate, context.sampleRate);
          node.port.postMessage({
            type: "push",
            samples: resampledSamples.buffer
          }, [resampledSamples.buffer]);
        }
        node.port.postMessage({ type: "end" });
      } catch (error) {
        console.error("[LandingHero Assistant] Safari PCM playback error", error);
        if (state.currentAudioCleanup) {
          state.currentAudioCleanup("idle");
        } else {
          state.aiState = "idle";
          render(elements);
        }
      }
    }
    async function playVoiceSummary(audioPayload, elements) {
      if (!audioPayload) return;
      if (audioPayload.kind === "safari_audio_buffer") {
        return playSafariDecodedVoiceSummary(audioPayload, elements);
      }
      if (audioPayload.kind === "safari_pcm") {
        return playSafariPcmVoiceSummary(audioPayload, elements);
      }
      if (!audioPayload.audioUrl) return;
      try {
        stopCurrentAudioPlayback(elements);
        state.aiState = "speaking";
        render(elements);
        const audio = getOrCreateTtsAudioElement();
        audio.src = audioPayload.audioUrl;
        audio.load();
        audio.muted = false;
        audio.defaultMuted = false;
        audio.volume = 1;
        state.currentAudio = audio;
        let cleanedUp = false;
        let playbackLogged = false;
        const cleanupAudioPlayback = function(nextAiState) {
          if (cleanedUp) return;
          cleanedUp = true;
          audio.pause();
          audio.removeEventListener("ended", onAudioEnded);
          audio.removeEventListener("error", onAudioError);
          if (typeof audioPayload.cancelStream === "function") {
            audioPayload.cancelStream();
          }
          audio.pause();
          URL.revokeObjectURL(audioPayload.audioUrl);
          if (state.currentAudio === audio) {
            state.currentAudio = null;
          }
          if (state.currentAudioCleanup === cleanupAudioPlayback) {
            state.currentAudioCleanup = null;
          }
          if (state.currentAudioPause === pauseAudioPlayback) {
            state.currentAudioPause = null;
          }
          if (state.currentAudioResume === resumeAudioPlayback) {
            state.currentAudioResume = null;
          }
          state.aiState = nextAiState || "idle";
          resolveCurrentAudioDonePromise();
          render(elements);
        };
        const pauseAudioPlayback = function() {
          if (cleanedUp) return;
          audio.pause();
        };
        const resumeAudioPlayback = function() {
          if (cleanedUp) return;
          audio.play().catch(function(error) {
            console.error("[LandingHero Assistant] Could not resume paused TTS playback", error);
          });
        };
        const onAudioEnded = function() {
          cleanupAudioPlayback("idle");
        };
        const onAudioError = function() {
          cleanupAudioPlayback("idle");
        };
        resetCurrentAudioDonePromise();
        state.currentAudioCleanup = cleanupAudioPlayback;
        state.currentAudioPause = pauseAudioPlayback;
        state.currentAudioResume = resumeAudioPlayback;
        audio.addEventListener("ended", onAudioEnded);
        audio.addEventListener("error", onAudioError);
        audio.addEventListener("playing", function() {
          if (playbackLogged) return;
          playbackLogged = true;
          const playbackStartedAt = performance.now();
          console.log("[LandingHero Assistant] TTS playback started", {
            afterFetchReadyMs: Math.round(playbackStartedAt - audioPayload.responseReadyAt),
            endToEndFromTtsRequestMs: Math.round(playbackStartedAt - audioPayload.requestStartedAt),
            generationMs: audioPayload.generationMs
          });
        }, { once: true });
        await audio.play();
      } catch (error) {
        console.error("[LandingHero Assistant] TTS playback error", error);
        if (state.currentAudioCleanup) {
          state.currentAudioCleanup("idle");
        } else {
          URL.revokeObjectURL(audioPayload.audioUrl);
          state.aiState = "idle";
          render(elements);
        }
      }
    }
    function stopCurrentAudioPlayback(elements, nextAiState) {
      if (state.currentAudioCleanup) {
        state.currentAudioCleanup(nextAiState || "idle");
        return;
      }
      if (!state.currentAudio) {
        if (typeof nextAiState === "string") {
          state.aiState = nextAiState;
          render(elements);
        }
        return;
      }
      state.currentAudio.pause();
      if (state.currentAudio.src && state.currentAudio.src.indexOf("blob:") === 0) {
        URL.revokeObjectURL(state.currentAudio.src);
      }
      state.currentAudio = null;
      state.currentAudioPause = null;
      state.currentAudioResume = null;
      state.aiState = nextAiState || "idle";
      resolveCurrentAudioDonePromise();
      render(elements);
    }
    function pauseCurrentAudioPlayback(elements) {
      if (typeof state.currentAudioPause === "function") {
        state.currentAudioPause();
        state.aiState = state.callActive ? resolveCallReadyAiState() : "listening";
        render(elements);
      }
    }
    function resumeCurrentAudioPlayback(elements) {
      if (typeof state.currentAudioResume === "function") {
        state.currentAudioResume();
        state.aiState = "speaking";
        render(elements);
      }
    }
    function clearCallNudgeTimers() {
      state.callNudgeTimers.forEach(function(timerId) {
        clearTimeout(timerId);
      });
      state.callNudgeTimers = [];
    }
    function clearCallNudgeHideTimer() {
      if (state.callNudgeHideTimer) {
        clearTimeout(state.callNudgeHideTimer);
        state.callNudgeHideTimer = null;
      }
    }
    function beginCallGreetingFlow() {
      state.callGreetingFlowId += 1;
      return state.callGreetingFlowId;
    }
    function cancelPendingCallGreetingFlow() {
      state.callGreetingFlowId += 1;
    }
    function isCallGreetingFlowCurrent(flowId) {
      return Number(flowId) > 0 && flowId === state.callGreetingFlowId;
    }
    function permanentlyDismissCallNudge(elements) {
      clearCallNudgeTimers();
      clearCallNudgeHideTimer();
      state.proactiveNudgeVisible = false;
      state.callNudgeVisible = false;
      state.callNudgeCompleted = true;
      render(elements);
    }
    function markUserInteraction(elements) {
      if (state.hasUserInteracted) return;
      state.hasUserInteracted = true;
      permanentlyDismissCallNudge(elements);
    }
    function canShowCallNudge() {
      return config.enableIncomingCall && !state.callNudgeCompleted && !state.hasUserInteracted && state.mode === "voice" && !state.isSending && !state.isRecording && !state.currentAudio && state.aiState === "idle" && !state.answerCardOpen;
    }
    function canShowProactiveNudge() {
      return canShowCallNudge() && !state.proactiveNudgeVisible && !state.callNudgeVisible && !state.personaExpanded;
    }
    function hideCallNudge(elements) {
      clearCallNudgeHideTimer();
      state.proactiveNudgeVisible = false;
      state.callNudgeVisible = false;
      render(elements);
    }
    function showProactiveNudge(elements) {
      if (!canShowProactiveNudge()) {
        return;
      }
      clearCallNudgeHideTimer();
      state.proactiveNudgeVisible = true;
      render(elements);
      state.callNudgeHideTimer = setTimeout(function() {
        if (!state.hasUserInteracted && !state.personaExpanded && !state.callNudgeCompleted) {
          state.proactiveNudgeVisible = false;
          render(elements);
        }
      }, CALL_NUDGE_VISIBLE_MS);
    }
    async function showCallNudge(elements) {
      if (!canShowCallNudge()) {
        return;
      }
      await primeCallGreetingCache();
      await primeCallGreetingAudioCache();
      if (!canShowCallNudge()) {
        return;
      }
      clearCallNudgeHideTimer();
      state.proactiveNudgeVisible = false;
      state.callNudgeVisible = true;
      render(elements);
      state.callNudgeHideTimer = setTimeout(function() {
        hideCallNudge(elements);
      }, CALL_NUDGE_VISIBLE_MS);
    }
    function scheduleCallNudges(elements) {
      clearCallNudgeTimers();
      if (!config.enableIncomingCall) {
        return;
      }
      state.callNudgeTimers = [
        setTimeout(function() {
          showCallNudge(elements).catch(function(error) {
            console.error("[LandingHero Assistant] Could not show call nudge", error);
          });
        }, CALL_NUDGE_SCHEDULE_MS[0]),
        setTimeout(function() {
          showCallNudge(elements).catch(function(error) {
            console.error("[LandingHero Assistant] Could not show call nudge", error);
          });
        }, CALL_NUDGE_SCHEDULE_MS[1])
      ];
    }
    async function greetAfterCallPickup(elements, flowId) {
      if (!isCallGreetingFlowCurrent(flowId)) {
        return;
      }
      try {
        await primeCallGreetingCache();
      } catch (error) {
        console.error("[LandingHero Assistant] Call greeting cache warmup error", error);
      }
      if (!isCallGreetingFlowCurrent(flowId)) {
        return;
      }
      var greetingText = state.cachedCallGreeting?.text || CALL_NUDGE_GREETING;
      var greetingLanguageCode = state.cachedCallGreeting?.languageCode || resolvePrimaryGreetingLanguageCode();
      clearVoiceModeFollowUpSuggestions();
      state.mode = "voice";
      state.answerCardOpen = true;
      state.latestCardText = greetingText;
      state.latestVoiceLanguageCode = greetingLanguageCode || "";
      render(elements);
      try {
        const audioPayload = state.cachedCallGreetingAudio || await fetchVoiceSummaryAudio(greetingText, {
          languageCode: greetingLanguageCode,
          featureTag: "assistant/greeting-tts-playback"
        });
        state.cachedCallGreetingAudio = null;
        await wait(CALL_NUDGE_GREETING_DELAY_MS);
        if (!isCallGreetingFlowCurrent(flowId) || state.mode !== "voice" || state.isRecording || state.isSending) {
          return;
        }
        await playVoiceSummary(audioPayload, elements);
        if (state.currentAudioDonePromise) {
          await state.currentAudioDonePromise;
        }
      } catch (error) {
        console.error("[LandingHero Assistant] Call greeting playback error", error);
        state.aiState = "idle";
        render(elements);
      }
      if (!isCallGreetingFlowCurrent(flowId) || state.mode !== "voice" || state.isRecording || state.isSending) {
        return;
      }
      await wait(CALL_NUDGE_POST_GREETING_PAUSE_MS);
      if (!isCallGreetingFlowCurrent(flowId) || state.mode !== "voice" || state.isRecording || state.isSending) {
        return;
      }
      startCall(elements, {
        greetingFlowId: flowId,
        skipStopCurrentAudioPlayback: true
      }).catch(function(error) {
        console.error("[LandingHero Assistant] Could not auto-start call after greeting", error);
        state.aiState = "idle";
        render(elements);
      });
    }
    function showGreetingCardAfterPickup(elements) {
      var greetingText = state.cachedCallGreeting?.text || CALL_NUDGE_GREETING;
      var greetingLanguageCode = state.cachedCallGreeting?.languageCode || resolvePrimaryGreetingLanguageCode();
      clearVoiceModeFollowUpSuggestions();
      state.mode = "voice";
      state.answerCardOpen = true;
      state.latestCardText = greetingText;
      state.latestVoiceLanguageCode = greetingLanguageCode || "";
      render(elements);
    }
    function handleEmptyVoiceTranscript(elements) {
      const fallbackText = "I could not transcribe that. Please try again.";
      resetRealtimeTranscriptState();
      state.aiState = "idle";
      state.latestCardText = fallbackText;
      state.answerCardOpen = true;
      render(elements);
      if (state.mode !== "voice" || state.lastVoiceStopReason !== "auto") {
        return;
      }
      fetchVoiceSummaryAudio(fallbackText, {
        featureTag: "assistant/fallback-tts",
        ttsProvider: "gemini"
      }).then(function(audioPayload) {
        return playVoiceSummary(audioPayload, elements);
      }).catch(function(error) {
        console.error("[LandingHero Assistant] Empty transcript fallback TTS error", error);
      });
    }
    async function transcribeAudio(blob) {
      const formData = new FormData();
      formData.append("audio", blob, "recording.webm");
      const preferredLanguageCode = resolvePreferredLanguageCode();
      if (preferredLanguageCode) {
        formData.append("language_code", preferredLanguageCode);
      }
      const response = await fetch(`${config.apiBaseUrl}/assistant/transcribe`, {
        method: "POST",
        body: formData
      });
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || `Transcription failed (${response.status})`);
      }
      const data = await response.json();
      return String(data?.text || "").trim();
    }
    function buildRealtimeTranscribeWsUrl() {
      const wsBase = config.apiBaseUrl.replace(/^http/i, function(protocol) {
        return protocol.toLowerCase() === "https" ? "wss" : "ws";
      });
      const url = new URL(`${wsBase}/assistant/transcribe/realtime`);
      url.searchParams.set("project_id", config.projectId);
      const preferredLanguageCode = resolvePreferredLanguageCode();
      if (preferredLanguageCode) {
        url.searchParams.set("language_code", preferredLanguageCode);
      }
      const sessionId = getStoredSessionId();
      if (sessionId) {
        url.searchParams.set("session_id", sessionId);
      }
      url.searchParams.set("feature_tag", "assistant/stt-realtime");
      return url.toString();
    }
    function buildVoiceSessionWsUrl() {
      const wsBase = config.apiBaseUrl.replace(/^http/i, function(protocol) {
        return protocol.toLowerCase() === "https" ? "wss" : "ws";
      });
      const url = new URL(`${wsBase}/assistant/voice/session`);
      url.searchParams.set("project_id", config.projectId);
      const preferredLanguageCode = resolvePreferredLanguageCode();
      if (preferredLanguageCode) {
        url.searchParams.set("language_code", preferredLanguageCode);
      }
      const sessionId = getStoredSessionId();
      if (sessionId) {
        url.searchParams.set("session_id", sessionId);
      }
      if (window.location && window.location.hostname) {
        url.searchParams.set("source_host", window.location.hostname);
      }
      if (config.voiceId) {
        url.searchParams.set("voice_id", config.voiceId);
      }
      url.searchParams.set("feature_tag", "assistant/voice-session");
      return url.toString();
    }
    function buildCallSessionWsUrl() {
      var wsBase = config.apiBaseUrl.replace(/^http/i, function(protocol) {
        return protocol.toLowerCase() === "https" ? "wss" : "ws";
      });
      var url = new URL(wsBase + "/assistant/call/session");
      url.searchParams.set("project_id", config.projectId);
      var preferredLanguageCode = resolvePreferredLanguageCode();
      if (preferredLanguageCode) {
        url.searchParams.set("language_code", preferredLanguageCode);
      }
      var sessionId = getStoredSessionId();
      if (sessionId) {
        url.searchParams.set("session_id", sessionId);
      }
      if (window.location && window.location.hostname) {
        url.searchParams.set("source_host", window.location.hostname);
      }
      return url.toString();
    }
    function decodeBase64ToArrayBuffer(base64Value) {
      var binary = atob(String(base64Value || ""));
      var bytes = new Uint8Array(binary.length);
      for (var i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      return bytes.buffer;
    }
    function createVoiceSessionAudioPayload(payload) {
      var mimeType = String(payload?.mime_type || "audio/wav").trim() || "audio/wav";
      var audioBuffer = decodeBase64ToArrayBuffer(payload?.audio_base_64 || "");
      var requestStartedAt = performance.now();
      var responseReadyAt = requestStartedAt;
      if (shouldUseSafariPcmPlayback()) {
        return {
          kind: "safari_audio_buffer",
          audioBufferData: audioBuffer,
          requestStartedAt,
          responseReadyAt,
          generationMs: Number(payload?.generation_ms || 0) || null,
          cancelStream: null
        };
      }
      var audioBlob = new Blob([audioBuffer], { type: mimeType });
      return {
        kind: "html_audio",
        audioUrl: URL.createObjectURL(audioBlob),
        requestStartedAt,
        responseReadyAt,
        generationMs: Number(payload?.generation_ms || 0) || null,
        cancelStream: null
      };
    }
    function createStreamingVoiceSessionAudioPayload(payload) {
      var chunkQueue = [];
      var pendingReadResolve = null;
      var ended = false;
      var cancelled = false;
      var requestStartedAt = performance.now();
      var responseReadyAt = requestStartedAt;
      var sampleRate = Number(payload?.sample_rate || 0) || 24e3;
      function flushPendingRead() {
        if (!pendingReadResolve) {
          return;
        }
        if (chunkQueue.length) {
          var nextChunk = chunkQueue.shift();
          var resolveChunk = pendingReadResolve;
          pendingReadResolve = null;
          resolveChunk(nextChunk);
          return;
        }
        if (ended || cancelled) {
          var resolveEnd = pendingReadResolve;
          pendingReadResolve = null;
          resolveEnd(null);
        }
      }
      return {
        kind: "safari_pcm",
        sampleRate,
        requestStartedAt,
        responseReadyAt,
        generationMs: Number(payload?.first_chunk_ms || 0) || null,
        pushBase64Chunk: function(base64Value, mimeType) {
          if (!base64Value || ended || cancelled) {
            return;
          }
          if (mimeType) {
            var rateMatch = String(mimeType).match(/rate=(\d+)/i);
            if (rateMatch) {
              sampleRate = Number(rateMatch[1]) || sampleRate;
              this.sampleRate = sampleRate;
            }
          }
          chunkQueue.push(new Uint8Array(decodeBase64ToArrayBuffer(base64Value)));
          flushPendingRead();
        },
        finish: function(meta) {
          if (ended) {
            return;
          }
          ended = true;
          if (meta && Number(meta.first_chunk_ms || 0)) {
            this.generationMs = Number(meta.first_chunk_ms || 0);
          }
          flushPendingRead();
        },
        cancelStream: function() {
          cancelled = true;
          chunkQueue = [];
          flushPendingRead();
        },
        readChunk: function() {
          if (chunkQueue.length) {
            return Promise.resolve(chunkQueue.shift());
          }
          if (ended || cancelled) {
            return Promise.resolve(null);
          }
          return new Promise(function(resolve) {
            pendingReadResolve = resolve;
          });
        }
      };
    }
    function encodePcm16Base64(float32Array, inputSampleRate) {
      const targetSampleRate = 16e3;
      if (!float32Array || !float32Array.length) {
        return "";
      }
      const sampleRateRatio = inputSampleRate / targetSampleRate;
      const outputLength = Math.max(1, Math.round(float32Array.length / sampleRateRatio));
      const pcm16 = new Int16Array(outputLength);
      let offsetResult = 0;
      let offsetBuffer = 0;
      while (offsetResult < outputLength) {
        const nextOffsetBuffer = Math.min(float32Array.length, Math.round((offsetResult + 1) * sampleRateRatio));
        let accumulator = 0;
        let count = 0;
        for (let i = offsetBuffer; i < nextOffsetBuffer; i++) {
          accumulator += float32Array[i];
          count += 1;
        }
        const sample = count ? accumulator / count : 0;
        const clamped = Math.max(-1, Math.min(1, sample));
        pcm16[offsetResult] = clamped < 0 ? clamped * 32768 : clamped * 32767;
        offsetResult += 1;
        offsetBuffer = nextOffsetBuffer;
      }
      const bytes = new Uint8Array(pcm16.buffer);
      let binary = "";
      for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      return btoa(binary);
    }
    function closeRealtimeSocket() {
      if (state.realtimeSocket) {
        state.expectedRealtimeSocketClose = true;
        try {
          if (state.realtimeSocket.readyState === WebSocket.OPEN) {
            console.log("[LandingHero Assistant] closing realtime transcription socket");
            state.realtimeSocket.send(JSON.stringify({ type: "close" }));
          }
          state.realtimeSocket.close();
        } catch (_2) {
        }
        state.realtimeSocket = null;
      }
    }
    function clearVoiceSessionKeepAliveTimer() {
      if (state.voiceSessionKeepAliveTimer) {
        clearInterval(state.voiceSessionKeepAliveTimer);
        state.voiceSessionKeepAliveTimer = null;
      }
    }
    function startVoiceSessionKeepAlive() {
      clearVoiceSessionKeepAliveTimer();
      if (!state.voiceSessionSocket || state.voiceSessionSocket.readyState !== WebSocket.OPEN) {
        return;
      }
      state.voiceSessionKeepAliveTimer = setInterval(function() {
        if (!state.voiceSessionSocket || state.voiceSessionSocket.readyState !== WebSocket.OPEN) {
          clearVoiceSessionKeepAliveTimer();
          return;
        }
        state.voiceSessionSocket.send(JSON.stringify({ type: "ping" }));
      }, 2e4);
    }
    function closeVoiceSessionSocket() {
      clearVoiceSessionKeepAliveTimer();
      state.voiceSessionWarmupPromise = null;
      state.voiceSessionReady = false;
      state.voiceSessionWarmed = false;
      if (state.voiceSessionSocket) {
        state.voiceSessionExpectedClose = true;
        try {
          if (state.voiceSessionSocket.readyState === WebSocket.OPEN) {
            console.log("[LandingHero Assistant] closing voice session socket");
            state.voiceSessionSocket.send(JSON.stringify({ type: "close" }));
          }
          state.voiceSessionSocket.close();
        } catch (_2) {
        }
        state.voiceSessionSocket = null;
      }
    }
    function interruptVoiceSessionTurn() {
      if (!state.voiceSessionSocket || state.voiceSessionSocket.readyState !== WebSocket.OPEN) {
        return Promise.resolve();
      }
      if (state.voiceSessionInterruptPromise) {
        return state.voiceSessionInterruptPromise;
      }
      state.voiceSessionInterruptPromise = new Promise(function(resolve) {
        state.resolveVoiceSessionInterrupt = function() {
          state.voiceSessionInterruptPromise = null;
          state.resolveVoiceSessionInterrupt = null;
          resolve();
        };
      });
      try {
        state.voiceSessionSocket.send(JSON.stringify({ type: "interrupt_turn" }));
      } catch (_2) {
        if (typeof state.resolveVoiceSessionInterrupt === "function") {
          state.resolveVoiceSessionInterrupt();
        }
      }
      return state.voiceSessionInterruptPromise;
    }
    async function ensureVoiceSessionSocket() {
      if (typeof WebSocket === "undefined") {
        return null;
      }
      if (state.voiceSessionSocket && state.voiceSessionSocket.readyState === WebSocket.OPEN) {
        if (state.voiceSessionWarmed) {
          return state.voiceSessionSocket;
        }
        if (state.voiceSessionWarmupPromise) {
          await state.voiceSessionWarmupPromise;
        }
        return state.voiceSessionSocket;
      }
      if (state.voiceSessionWarmupPromise) {
        await state.voiceSessionWarmupPromise;
        return state.voiceSessionSocket;
      }
      const socket = new WebSocket(buildVoiceSessionWsUrl());
      state.voiceSessionSocket = socket;
      state.voiceSessionExpectedClose = false;
      state.voiceSessionReady = false;
      state.voiceSessionWarmed = false;
      console.log("[LandingHero Assistant] opening voice session socket", {
        url: buildVoiceSessionWsUrl()
      });
      socket.addEventListener("message", function(event) {
        var payload = {};
        try {
          payload = JSON.parse(String(event.data || "{}"));
        } catch (_2) {
          payload = {};
        }
        if (!payload.type) return;
        console.log("[LandingHero Assistant] voice session event", {
          type: payload.type,
          warmed: payload.payload?.warmed
        });
        if (payload.type === "connected") {
          state.voiceSessionReady = true;
          try {
            socket.send(JSON.stringify({ type: "warmup" }));
          } catch (_2) {
          }
          return;
        }
        if (payload.type === "warmed") {
          state.voiceSessionWarmed = true;
          startVoiceSessionKeepAlive();
          return;
        }
        if (payload.type === "interrupted") {
          if (typeof state.resolveVoiceSessionInterrupt === "function") {
            state.resolveVoiceSessionInterrupt();
          }
        }
      });
      socket.addEventListener("close", function() {
        console.log("[LandingHero Assistant] voice session socket closed");
        clearVoiceSessionKeepAliveTimer();
        state.voiceSessionReady = false;
        state.voiceSessionWarmed = false;
        state.voiceSessionWarmupPromise = null;
        if (state.voiceSessionSocket === socket) {
          state.voiceSessionSocket = null;
        }
        state.voiceSessionExpectedClose = false;
        if (typeof state.resolveVoiceSessionInterrupt === "function") {
          state.resolveVoiceSessionInterrupt();
        }
      });
      socket.addEventListener("error", function(error) {
        console.error("[LandingHero Assistant] voice session socket error", error);
      });
      state.voiceSessionWarmupPromise = new Promise(function(resolve, reject) {
        var didSettle = false;
        function settleResolve() {
          if (didSettle) return;
          didSettle = true;
          state.voiceSessionWarmupPromise = null;
          resolve(socket);
        }
        function settleReject(error) {
          if (didSettle) return;
          didSettle = true;
          state.voiceSessionWarmupPromise = null;
          reject(error);
        }
        var warmupTimeout = setTimeout(function() {
          settleReject(new Error("Voice session warmup timed out."));
        }, 1e4);
        socket.addEventListener("message", function onMessage(event) {
          var payload = {};
          try {
            payload = JSON.parse(String(event.data || "{}"));
          } catch (_2) {
            payload = {};
          }
          if (payload.type === "warmed") {
            clearTimeout(warmupTimeout);
            socket.removeEventListener("message", onMessage);
            settleResolve();
            return;
          }
          if (payload.type === "error") {
            clearTimeout(warmupTimeout);
            socket.removeEventListener("message", onMessage);
            settleReject(new Error(payload.payload?.message || "Voice session warmup failed."));
          }
        });
        socket.addEventListener("error", function onError() {
          clearTimeout(warmupTimeout);
          socket.removeEventListener("error", onError);
          settleReject(new Error("Voice session socket failed to connect."));
        }, { once: true });
      });
      return state.voiceSessionWarmupPromise;
    }
    function stopRealtimeLocalStream() {
      if (state.scriptProcessor) {
        state.scriptProcessor.disconnect();
        state.scriptProcessor.onaudioprocess = null;
        state.scriptProcessor = null;
      }
      if (state.sourceNode) {
        state.sourceNode.disconnect();
        state.sourceNode = null;
      }
      if (state.stream) {
        state.stream.getTracks().forEach(function(track) {
          track.stop();
        });
        state.stream = null;
      }
      cleanupAudioDetection();
      state.isRecording = false;
    }
    function resetRealtimeTranscriptState() {
      clearCommittedTranscriptTimer();
      state.partialTranscript = "";
      state.transcriptWordQueue = [];
      clearTranscriptWordPollTimer();
      state.shouldCommitRealtime = false;
      state.waitingForRealtimeCommit = false;
      state.lastRealtimeAudioChunk = "";
      state.lastRealtimePartialText = "";
      state.latestVoiceLanguageCode = "";
    }
    function clearRealtimeRestartTimer() {
      if (state.realtimeRestartTimer) {
        clearTimeout(state.realtimeRestartTimer);
        state.realtimeRestartTimer = null;
      }
    }
    function scheduleRealtimeRestart(elements) {
      clearRealtimeRestartTimer();
      if (state.userEndedVoiceMode || state.mode !== "voice" || state.isSending || state.isRecording) {
        return;
      }
      state.realtimeRestartTimer = setTimeout(function() {
        state.realtimeRestartTimer = null;
        if (state.userEndedVoiceMode || state.mode !== "voice" || state.isSending || state.isRecording) {
          return;
        }
        console.log("[LandingHero Assistant] restarting realtime transcription after unexpected close");
        startVoiceCapture(elements).catch(function(error) {
          console.error("[LandingHero Assistant] Could not restart voice mode", error);
          state.aiState = "idle";
          render(elements);
        });
      }, 250);
    }
    function cancelPendingVoiceSubmit(elements) {
      if (!state.pendingVoiceSubmit) return;
      if (state.activeChatAbortController) {
        state.activeChatAbortController.abort();
      }
      state.pendingVoiceSubmit = false;
      state.isSending = false;
      state.aiState = "idle";
      state.partialTranscript = "";
      state.latestCardText = "";
      state.answerCardOpen = false;
      render(elements);
    }
    function isLeadCaptureEnabled() {
      return config.leadCaptureMode !== "none";
    }
    function shouldRenderLeadField(fieldName) {
      return config.leadCaptureMode === fieldName;
    }
    function validateLeadForm() {
      var email = String(state.leadForm.email || "").trim();
      var phone = String(state.leadForm.phone || "").trim();
      var emailRequired = config.leadCaptureMode === "email";
      var phoneRequired = config.leadCaptureMode === "phone";
      var hasEmailField = shouldRenderLeadField("email");
      var hasPhoneField = shouldRenderLeadField("phone");
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      var phonePattern = /^[+\d][\d\s\-()]{6,}$/;
      if (emailRequired && !email) {
        return "Please enter your email address.";
      }
      if (phoneRequired && !phone) {
        return "Please enter your phone number.";
      }
      if (hasEmailField && email && !emailPattern.test(email)) {
        return "Please enter a valid email address.";
      }
      if (hasPhoneField && phone && !phonePattern.test(phone)) {
        return "Please enter a valid phone number.";
      }
      return "";
    }
    function buildLeadCaptureMessage() {
      var lines = ["Here are my contact details:"];
      var email = String(state.leadForm.email || "").trim();
      var phone = String(state.leadForm.phone || "").trim();
      if (email) {
        lines.push("Email: " + email);
      }
      if (phone) {
        lines.push("Phone: " + phone);
      }
      return lines.join("\n");
    }
    function waitForVoicePlaybackToFinish() {
      return new Promise(function(resolve) {
        var startedAt = Date.now();
        var poll = function() {
          if (!state.currentAudio && state.aiState !== "speaking") {
            resolve();
            return;
          }
          if (Date.now() - startedAt > 3e4) {
            resolve();
            return;
          }
          setTimeout(poll, 150);
        };
        poll();
      });
    }
    async function playLeadCaptureAcknowledgement(elements, voiceText) {
      var text = String(voiceText || "").trim();
      if (!text || state.mode !== "voice") {
        return;
      }
      try {
        await waitForVoicePlaybackToFinish();
        var audioPayload = await fetchVoiceSummaryAudio(text, {
          featureTag: "assistant/lead-capture-tts",
          ttsProvider: "gemini"
        });
        await playVoiceSummary(audioPayload, elements);
      } catch (error) {
        console.error("[LandingHero Assistant] Lead capture acknowledgement playback error", error);
      }
    }
    async function submitLeadCapture(elements) {
      if (!isLeadCaptureEnabled() || state.leadForm.submitting || state.isSending || state.billingBlocked) {
        return;
      }
      var validationError = validateLeadForm();
      if (validationError) {
        state.leadForm.error = validationError;
        render(elements);
        return;
      }
      state.leadForm.error = "";
      state.leadForm.submitting = true;
      render(elements);
      try {
        var response = await fetch(`${config.apiBaseUrl}/assistant/lead-capture`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            project_id: config.projectId,
            session_id: getStoredSessionId(),
            message: buildLeadCaptureMessage()
          })
        });
        if (!response.ok) {
          var errorResponse = await readResponseError(response);
          throw createHttpError(response.status, errorResponse.payload, errorResponse.text);
        }
        var data = await response.json();
        if (data?.session_id) {
          setStoredSessionId(data.session_id);
        }
        state.leadForm.submitted = true;
        state.leadForm.visible = true;
        void playLeadCaptureAcknowledgement(elements, data?.voice_text || "");
      } catch (error) {
        console.error("[LandingHero Assistant] Lead capture request error", error);
        if (isOwnerLowCreditsError(error)) {
          applyOwnerLowCreditsLock(
            elements,
            error?.payload?.message_for_visitor || error?.message
          );
        } else {
          state.leadForm.error = "Could not save your details. Please try again.";
        }
      } finally {
        state.leadForm.submitting = false;
        render(elements);
      }
    }
    async function sendAssistantRequest(elements, userText, forceVoiceFirst) {
      if (state.isSending || state.billingBlocked) return;
      const isVoiceSubmit = state.mode === "voice" && Boolean(forceVoiceFirst);
      const isTextSubmit = !isVoiceSubmit && state.mode === "text";
      const chatAbortController = new AbortController();
      const userMessageIndex = state.textHistory.push({ role: "user", text: userText }) - 1;
      state.followUpSuggestions = [];
      state.isSending = true;
      state.aiState = state.mode === "voice" ? "thinking" : state.aiState;
      state.answerCardOpen = isVoiceSubmit || isTextSubmit;
      state.leadForm.error = "";
      state.activeChatAbortController = chatAbortController;
      state.pendingVoiceSubmit = isVoiceSubmit;
      state.pendingTextReply = isTextSubmit;
      state.pendingChatScroll = isTextSubmit ? "user" : "";
      const payload = {
        project_id: config.projectId,
        message: userText,
        session_id: getStoredSessionId(),
        voice_first: Boolean(forceVoiceFirst),
        current_url: window.location.pathname,
        supports_iframe_nav: supportsNavigationOverlay() || void 0,
        nav_origin: supportsNavigationOverlay() ? window.location.origin : void 0
      };
      let latestDisplay = "";
      let latestVoice = "";
      let pendingVoiceAudio = null;
      let streamedFollowUpSuggestions = [];
      render(elements);
      try {
        const response = await fetch(`${config.apiBaseUrl}/assistant/chat`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload),
          signal: chatAbortController.signal
        });
        if (!response.ok) {
          const errorResponse = await readResponseError(response);
          throw createHttpError(
            response.status,
            errorResponse.payload,
            errorResponse.text
          );
        }
        const headerSessionId = response.headers.get("X-Assistant-Session-Id");
        if (headerSessionId) {
          setStoredSessionId(headerSessionId);
        }
        await readSseStream(response, function(event) {
          if (event.type === "meta" && event.payload?.session_id) {
            setStoredSessionId(event.payload.session_id);
            if (event.payload?.credits_charged) {
              emitConversationCreditsCharged(
                event.payload.session_id,
                event.payload.credits_amount
              );
            }
          }
          if (event.type === "lead_capture_prompt") {
            state.leadForm.visible = true;
            render(elements);
          }
          if (config.followUpMessagesEnabled && event.type === "follow_up_suggestions" && Array.isArray(event.payload?.suggestions)) {
            streamedFollowUpSuggestions = normalizeFollowUpSuggestions(event.payload.suggestions);
          }
          if (event.type === "text_chunk" && event.payload?.text) {
            const shouldScrollAssistantReply = state.mode === "text" && state.pendingTextReply;
            state.isSending = false;
            state.pendingVoiceSubmit = false;
            state.pendingTextReply = false;
            if (state.aiState === "thinking") {
              state.aiState = "idle";
            }
            if (state.mode === "voice") {
              resetRealtimeTranscriptState();
            }
            latestDisplay += event.payload.text;
            state.latestCardText = latestDisplay;
            state.answerCardOpen = true;
            const last = state.textHistory[state.textHistory.length - 1];
            if (last && last.role === "assistant") {
              last.text = latestDisplay;
            } else {
              state.textHistory.push({ role: "assistant", text: latestDisplay });
            }
            if (shouldScrollAssistantReply) {
              state.pendingChatScroll = "assistant";
            }
            render(elements);
          }
          if (event.type === "navigate_to" && event.payload?.url) {
            var navUrl = String(event.payload.url || "").trim();
            if (navUrl) {
              state.textHistory.push({ role: "navigate", text: navUrl });
              render(elements);
              void openNavigationOverlay(navUrl);
            }
          }
          if (event.type === "voice_ready" && event.payload?.text) {
            latestVoice = String(event.payload.text);
            state.latestVoiceLanguageCode = String(event.payload?.language_code || "").trim().toLowerCase();
            if (!pendingVoiceAudio && state.mode === "voice") {
              pendingVoiceAudio = fetchVoiceSummaryAudio(latestVoice, {
                languageCode: state.latestVoiceLanguageCode,
                featureTag: "assistant/chat-tts"
              });
            }
          }
        });
        if (isTextSubmit) {
          state.followUpSuggestions = resolveFollowUpSuggestions(
            latestDisplay || state.latestCardText,
            streamedFollowUpSuggestions
          );
        }
        if (state.mode === "voice" && latestVoice) {
          const audioPayload = pendingVoiceAudio ? await pendingVoiceAudio : await fetchVoiceSummaryAudio(latestVoice, {
            languageCode: state.latestVoiceLanguageCode,
            featureTag: "assistant/chat-tts"
          });
          await playVoiceSummary(audioPayload, elements);
        } else {
          state.aiState = "idle";
          render(elements);
        }
        return true;
      } catch (error) {
        const isAbortError = error && (error.name === "AbortError" || String(error.message || "").toLowerCase().includes("aborted"));
        if (isAbortError) {
          if (state.textHistory[userMessageIndex] && state.textHistory[userMessageIndex].role === "user") {
            state.textHistory.splice(userMessageIndex, 1);
          }
          state.pendingTextReply = false;
          return;
        }
        console.error("[LandingHero Assistant] Chat request error", error);
        if (isOwnerLowCreditsError(error)) {
          applyOwnerLowCreditsLock(
            elements,
            error?.payload?.message_for_visitor || error?.message
          );
          return false;
        }
        state.pendingVoiceSubmit = false;
        state.pendingTextReply = false;
        state.followUpSuggestions = [];
        state.latestCardText = "Something went wrong. Please try again.";
        state.answerCardOpen = true;
        state.textHistory.push({ role: "assistant", text: state.latestCardText });
        state.aiState = state.mode === "voice" ? "idle" : state.aiState;
        render(elements);
        return false;
      } finally {
        if (state.activeChatAbortController === chatAbortController) {
          state.activeChatAbortController = null;
        }
        state.isSending = false;
        state.pendingVoiceSubmit = false;
        state.pendingTextReply = false;
        render(elements);
      }
    }
    async function sendVoiceAssistantTurnViaSession(elements, userText) {
      if (state.isSending || state.billingBlocked) return false;
      var socket = await ensureVoiceSessionSocket().catch(function(error) {
        console.error("[LandingHero Assistant] Voice session unavailable", error);
        return null;
      });
      if (!socket || socket.readyState !== WebSocket.OPEN) {
        return sendAssistantRequest(elements, userText, true);
      }
      state.followUpSuggestions = [];
      state.isSending = true;
      state.aiState = "thinking";
      state.answerCardOpen = true;
      state.leadForm.error = "";
      state.pendingVoiceSubmit = true;
      state.voiceTurnActive = true;
      state.textHistory.push({ role: "user", text: userText });
      render(elements);
      var latestDisplay = "";
      var audioPayload = null;
      var streamingAudioPayload = null;
      var streamingPlaybackPromise = null;
      return new Promise(function(resolve) {
        function cleanup() {
          socket.removeEventListener("message", onMessage);
          state.isSending = false;
          state.pendingVoiceSubmit = false;
          state.voiceTurnActive = false;
          render(elements);
        }
        function releasePendingVoiceSubmit() {
          if (!state.isSending && !state.pendingVoiceSubmit) {
            return;
          }
          state.isSending = false;
          state.pendingVoiceSubmit = false;
          if (!state.currentAudio && state.aiState === "thinking") {
            state.aiState = "idle";
          }
          render(elements);
        }
        function ensureStreamingPlayback(streamMeta) {
          if (streamingAudioPayload) {
            return;
          }
          state.latestVoiceLanguageCode = String(streamMeta?.language_code || "").trim().toLowerCase();
          streamingAudioPayload = createStreamingVoiceSessionAudioPayload(streamMeta || {});
          if (state.mode === "voice") {
            streamingPlaybackPromise = playVoiceSummary(streamingAudioPayload, elements).catch(function(error) {
              console.error("[LandingHero Assistant] Voice session streaming playback error", error);
            });
          }
        }
        async function onMessage(event) {
          var message = {};
          try {
            message = JSON.parse(String(event.data || "{}"));
          } catch (_2) {
            message = {};
          }
          if (message.type === "meta" && message.payload?.session_id) {
            setStoredSessionId(message.payload.session_id);
            if (message.payload?.credits_charged) {
              emitConversationCreditsCharged(
                message.payload.session_id,
                message.payload.credits_amount
              );
            }
            return;
          }
          if (message.type === "lead_capture_prompt") {
            state.leadForm.visible = true;
            render(elements);
            return;
          }
          if (message.type === "text_chunk" && message.payload?.text) {
            releasePendingVoiceSubmit();
            state.partialTranscript = "";
            state.lastRealtimePartialText = "";
            latestDisplay += String(message.payload.text || "");
            state.latestCardText = latestDisplay;
            state.answerCardOpen = true;
            var last = state.textHistory[state.textHistory.length - 1];
            if (last && last.role === "assistant") {
              last.text = latestDisplay;
            } else {
              state.textHistory.push({ role: "assistant", text: latestDisplay });
            }
            render(elements);
            return;
          }
          if (message.type === "audio_payload" && message.payload?.audio_base_64) {
            state.latestVoiceLanguageCode = String(message.payload?.language_code || "").trim().toLowerCase();
            audioPayload = createVoiceSessionAudioPayload(message.payload);
            return;
          }
          if (message.type === "audio_stream_start") {
            ensureStreamingPlayback(message.payload || {});
            return;
          }
          if (message.type === "audio_chunk" && message.payload?.audio_base_64) {
            ensureStreamingPlayback(message.payload || {});
            if (streamingAudioPayload) {
              streamingAudioPayload.pushBase64Chunk(
                message.payload.audio_base_64,
                message.payload.mime_type
              );
            }
            return;
          }
          if (message.type === "audio_stream_end") {
            if (streamingAudioPayload) {
              streamingAudioPayload.finish(message.payload || {});
            }
            return;
          }
          if (message.type === "interrupted") {
            cleanup();
            if (streamingAudioPayload) {
              streamingAudioPayload.cancelStream();
            }
            resolve(false);
            return;
          }
          if (message.type === "done") {
            cleanup();
            if (streamingPlaybackPromise && state.mode === "voice") {
              streamingPlaybackPromise.catch(function(error) {
                console.error("[LandingHero Assistant] Voice session playback error", error);
              });
            } else if (audioPayload && state.mode === "voice") {
              playVoiceSummary(audioPayload, elements).catch(function(error) {
                console.error("[LandingHero Assistant] Voice session playback error", error);
              });
            } else {
              state.aiState = "idle";
              render(elements);
            }
            resolve(true);
            return;
          }
          if (message.type === "error") {
            cleanup();
            if (streamingAudioPayload) {
              streamingAudioPayload.cancelStream();
            }
            console.error("[LandingHero Assistant] Voice session turn error", message.payload?.message || "");
            state.latestCardText = "Something went wrong. Please try again.";
            state.answerCardOpen = true;
            state.textHistory.push({ role: "assistant", text: state.latestCardText });
            state.aiState = "idle";
            render(elements);
            resolve(false);
          }
        }
        socket.addEventListener("message", onMessage);
        socket.send(JSON.stringify({
          type: "run_turn",
          message: userText,
          power_mode: false
        }));
      });
    }
    function cleanupAudioDetection() {
      if (state.rmsInterval) {
        clearInterval(state.rmsInterval);
        state.rmsInterval = null;
      }
      if (state.maxTimer) {
        clearTimeout(state.maxTimer);
        state.maxTimer = null;
      }
      if (state.analyser) {
        state.analyser.disconnect();
        state.analyser = null;
      }
      if (state.audioContext) {
        state.audioContext.close().catch(function() {
        });
        state.audioContext = null;
      }
    }
    function stopVoiceCapture(elements, options) {
      const settings = Object.assign({ commit: true, reason: "manual" }, options);
      state.lastVoiceStopReason = settings.reason || "manual";
      if (state.isRecording) {
        if (settings.commit) {
          if (state.waitingForRealtimeCommit) {
            return;
          }
          state.waitingForRealtimeCommit = true;
          state.aiState = "transcribing";
          render(elements);
          if (state.realtimeSocket && state.realtimeSocket.readyState === WebSocket.OPEN && state.lastRealtimeAudioChunk) {
            state.realtimeSocket.send(JSON.stringify({
              type: "audio_chunk",
              audio_base_64: state.lastRealtimeAudioChunk,
              commit: true
            }));
            stopRealtimeLocalStream();
            return;
          }
          state.shouldCommitRealtime = true;
          return;
        }
        stopRealtimeLocalStream();
        closeRealtimeSocket();
        if (settings.reason === "auto") {
          handleEmptyVoiceTranscript(elements);
        } else {
          resetRealtimeTranscriptState();
          state.aiState = "idle";
          render(elements);
        }
        return;
      }
      stopRealtimeLocalStream();
      closeRealtimeSocket();
      if (settings.reason === "auto") {
        handleEmptyVoiceTranscript(elements);
      } else {
        resetRealtimeTranscriptState();
        state.aiState = "idle";
        render(elements);
      }
    }
    async function startVoiceCapture(elements) {
      if (state.isSending || state.isRecording || state.mode !== "voice" || state.billingBlocked) return;
      clearRealtimeRestartTimer();
      state.userEndedVoiceMode = false;
      state.expectedRealtimeSocketClose = false;
      if (state.voiceTurnActive) {
        await interruptVoiceSessionTurn().catch(function() {
          return null;
        });
      }
      stopCurrentAudioPlayback(elements, "idle");
      setIosSafariAudioSessionType("play-and-record");
      await ensureVoiceSessionSocket().catch(function(error) {
        console.error("[LandingHero Assistant] Voice session warmup failed before capture", error);
        return null;
      });
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof WebSocket === "undefined") {
        state.aiState = "idle";
        state.latestCardText = "Realtime voice input is not supported in this browser.";
        state.answerCardOpen = true;
        render(elements);
        return;
      }
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        state.aiState = "idle";
        state.latestCardText = "Realtime voice input is not supported in this browser.";
        state.answerCardOpen = true;
        render(elements);
        return;
      }
      resetRealtimeTranscriptState();
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      state.stream = stream;
      state.speechDetectedAt = 0;
      state.silenceSince = 0;
      const socket = new WebSocket(buildRealtimeTranscribeWsUrl());
      state.realtimeSocket = socket;
      let sentChunkCount = 0;
      console.log("[LandingHero Assistant] opening realtime transcription socket", {
        url: buildRealtimeTranscribeWsUrl()
      });
      socket.addEventListener("message", function(event) {
        let payload = {};
        try {
          payload = JSON.parse(String(event.data || "{}"));
        } catch (_2) {
          payload = {};
        }
        if (payload.type) {
          console.log("[LandingHero Assistant] realtime transcription event", {
            type: payload.type,
            text: payload.payload?.text || "",
            rawText: payload.payload?.raw_text || ""
          });
        }
        if (payload.type === "partial") {
          const partialText = String(payload.payload?.text || "").trim();
          if (!partialText || partialText === state.lastRealtimePartialText) {
            return;
          }
          stopCurrentAudioPlayback(elements, "listening");
          state.lastRealtimePartialText = partialText;
          syncTranscriptWordQueue(partialText, false);
          ensureTranscriptWordPoll(elements);
          if (!state.speechDetectedAt) {
            state.speechDetectedAt = Date.now();
          }
          state.silenceSince = Date.now();
          render(elements);
          return;
        }
        if (payload.type === "committed") {
          const transcript = String(payload.payload?.text || "").trim();
          stopRealtimeLocalStream();
          closeRealtimeSocket();
          state.waitingForRealtimeCommit = false;
          state.shouldCommitRealtime = false;
          if (!transcript) {
            handleEmptyVoiceTranscript(elements);
            return;
          }
          clearCommittedTranscriptTimer();
          clearTranscriptWordPollTimer();
          state.lastRealtimePartialText = transcript;
          state.transcriptWordQueue = [];
          state.partialTranscript = getLastTranscriptWord(transcript) || transcript;
          updateTranscriptDisplay(elements);
          render(elements);
          state.committedTranscriptTimer = setTimeout(function() {
            state.committedTranscriptTimer = null;
            state.partialTranscript = transcript;
            state.aiState = "thinking";
            updateTranscriptDisplay(elements);
            render(elements);
            sendVoiceAssistantTurnViaSession(elements, transcript);
          }, 400);
          return;
        }
        if (payload.type === "error") {
          console.error("[LandingHero Assistant] Realtime transcription error", payload.payload?.message || "");
          stopRealtimeLocalStream();
          closeRealtimeSocket();
          handleEmptyVoiceTranscript(elements);
        }
      });
      socket.addEventListener("close", function() {
        console.log("[LandingHero Assistant] realtime transcription socket closed");
        const wasExpectedClose = state.expectedRealtimeSocketClose;
        state.expectedRealtimeSocketClose = false;
        if (!state.isRecording && !state.isSending) {
          state.realtimeSocket = null;
        }
        if (!wasExpectedClose && state.mode === "voice" && !state.userEndedVoiceMode) {
          state.aiState = "listening";
          render(elements);
          scheduleRealtimeRestart(elements);
        }
      });
      socket.addEventListener("error", function(error) {
        console.error("[LandingHero Assistant] realtime transcription socket error", error);
      });
      await new Promise(function(resolve, reject) {
        const onOpen = function() {
          socket.removeEventListener("error", onError);
          console.log("[LandingHero Assistant] realtime transcription socket open");
          resolve();
        };
        const onError = function(error) {
          socket.removeEventListener("open", onOpen);
          console.error("[LandingHero Assistant] realtime transcription socket failed to connect", error);
          reject(new Error("Realtime transcription socket failed to connect."));
        };
        socket.addEventListener("open", onOpen, { once: true });
        socket.addEventListener("error", onError, { once: true });
      });
      state.audioContext = new AudioContextClass();
      const source = state.audioContext.createMediaStreamSource(stream);
      state.sourceNode = source;
      state.analyser = state.audioContext.createAnalyser();
      state.analyser.fftSize = 2048;
      source.connect(state.analyser);
      const processor = state.audioContext.createScriptProcessor(4096, 1, 1);
      state.scriptProcessor = processor;
      processor.onaudioprocess = function(audioEvent) {
        if (!state.realtimeSocket || state.realtimeSocket.readyState !== WebSocket.OPEN) return;
        if (!state.mode || state.mode !== "voice") return;
        if (state.waitingForRealtimeCommit && !state.shouldCommitRealtime) return;
        const inputChannel = audioEvent.inputBuffer.getChannelData(0);
        const audioBase64 = encodePcm16Base64(inputChannel, state.audioContext.sampleRate);
        if (!audioBase64) return;
        state.lastRealtimeAudioChunk = audioBase64;
        sentChunkCount += 1;
        if (sentChunkCount <= 3 || state.shouldCommitRealtime || sentChunkCount % 25 === 0) {
          console.log("[LandingHero Assistant] sending realtime audio chunk", {
            sentChunkCount,
            commit: state.shouldCommitRealtime,
            base64Length: audioBase64.length
          });
        }
        state.realtimeSocket.send(JSON.stringify({
          type: "audio_chunk",
          audio_base_64: audioBase64,
          commit: state.shouldCommitRealtime
        }));
        if (state.shouldCommitRealtime) {
          stopRealtimeLocalStream();
        }
      };
      source.connect(processor);
      processor.connect(state.audioContext.destination);
      state.isRecording = true;
      state.aiState = "listening";
      render(elements);
      const data = new Float32Array(state.analyser.fftSize);
      const startAt = Date.now();
      state.maxTimer = setTimeout(function() {
        stopVoiceCapture(elements, {
          commit: Boolean(state.lastRealtimePartialText || state.partialTranscript || state.speechDetectedAt),
          reason: "auto"
        });
      }, config.maxRecordingMs);
      state.rmsInterval = setInterval(function() {
        if (!state.analyser || !state.isRecording) return;
        state.analyser.getFloatTimeDomainData(data);
        let sumSquares = 0;
        for (let i = 0; i < data.length; i++) {
          sumSquares += data[i] * data[i];
        }
        const rms = Math.sqrt(sumSquares / data.length);
        const now = Date.now();
        if (rms >= config.silenceThreshold) {
          if (!state.speechDetectedAt) {
            state.speechDetectedAt = now;
          }
          state.silenceSince = 0;
          return;
        }
        if (!state.speechDetectedAt) {
          if (now - startAt > config.maxRecordingMs * 0.45) {
            stopVoiceCapture(elements, {
              commit: Boolean(state.lastRealtimePartialText || state.partialTranscript),
              reason: "auto"
            });
          }
          return;
        }
        if (now - state.speechDetectedAt < config.minSpeechMs) {
          return;
        }
        if (!state.silenceSince) {
          state.silenceSince = now;
          return;
        }
        if (now - state.silenceSince >= config.silenceMsToStop) {
          stopVoiceCapture(elements, { commit: true, reason: "auto" });
        }
      }, 100);
    }
    function switchToVoiceMode(elements) {
      if (state.billingBlocked) {
        return;
      }
      state.userEndedVoiceMode = false;
      clearVoiceModeFollowUpSuggestions();
      state.mode = "voice";
      state.partialTranscript = "";
      state.personaExpanded = true;
      render(elements);
      ensureVoiceSessionSocket().catch(function(error) {
        console.error("[LandingHero Assistant] Could not warm voice session", error);
      });
    }
    function closeVoiceMode(elements) {
      cancelPendingCallGreetingFlow();
      state.userEndedVoiceMode = true;
      clearRealtimeRestartTimer();
      stopCurrentAudioPlayback(elements);
      stopVoiceCapture(elements, { commit: false });
      closeVoiceSessionSocket();
      state.partialTranscript = "";
      state.mode = "text";
      state.aiState = "idle";
      render(elements);
    }
    function cancelActiveVoiceSession(elements) {
      const now = Date.now();
      if (now - state.lastCancelActionAt < config.cancelDebounceMs) {
        return;
      }
      state.lastCancelActionAt = now;
      cancelPendingCallGreetingFlow();
      clearRealtimeRestartTimer();
      state.userEndedVoiceMode = false;
      stopCurrentAudioPlayback(elements);
      stopVoiceCapture(elements, { commit: false });
      resetRealtimeTranscriptState();
      clearVoiceModeFollowUpSuggestions();
      state.latestCardText = "";
      state.answerCardOpen = false;
      state.aiState = "idle";
      state.mode = "voice";
      state.personaExpanded = true;
      render(elements);
    }
    function closeAnswerCard(elements) {
      const shouldMinimizeVoiceAnswer = state.mode === "voice" && (state.personaExpanded || state.callActive);
      if (shouldMinimizeVoiceAnswer) {
        state.answerCardMinimized = true;
        state.answerCardMinimizedText = String(state.latestCardText || "").trim();
        state.leadForm.visible = false;
        render(elements);
        return;
      }
      state.answerCardMinimized = false;
      state.answerCardMinimizedText = "";
      state.answerCardOpen = false;
      state.leadForm.visible = false;
      state.leadForm.submitted = false;
      state.leadForm.error = "";
      render(elements);
    }
    function statusLabel() {
      if (state.aiState === "listening") return "Listening...";
      if (state.aiState === "transcribing") return "Transcribing...";
      if (state.aiState === "thinking") return "Thinking...";
      if (state.aiState === "speaking") return "Speaking...";
      return "Ready";
    }
    function canCancelVoiceInput() {
      if (state.callActive) return false;
      return state.mode === "voice" && (state.isRecording || state.waitingForRealtimeCommit || state.aiState === "listening" || state.aiState === "transcribing");
    }
    function startCallAudioKeepalive() {
      var context = getOrCreateTtsAudioContext();
      if (!context) return null;
      var oscillator = context.createOscillator();
      var gain = context.createGain();
      gain.gain.value = 1e-3;
      oscillator.frequency.value = 400;
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start();
      return function stopKeepalive() {
        try {
          oscillator.stop();
        } catch (_2) {
        }
        try {
          oscillator.disconnect();
        } catch (_2) {
        }
        try {
          gain.disconnect();
        } catch (_2) {
        }
      };
    }
    function stopCallMicCapture() {
      console.log("[call] stopCallMicCapture");
      state.callMicCaptureRequestId += 1;
      state.callMicCapturePromise = null;
      if (state.callVadInstance) {
        var currentVadInstance = state.callVadInstance;
        state.callVadInstance = null;
        try {
          var destroyResult = currentVadInstance.destroy();
          if (destroyResult && typeof destroyResult.then === "function") {
            destroyResult.catch(function(error) {
              var message = error && error.message ? error.message : String(error || "");
              if (message.indexOf("Cannot close a closed AudioContext") >= 0) {
                console.warn("[call][VAD] MicVAD destroy ignored closed AudioContext warning");
                return;
              }
              console.warn("[call][VAD] failed to destroy MicVAD instance", error);
            });
          }
        } catch (error) {
          var destroyMessage = error && error.message ? error.message : String(error || "");
          if (destroyMessage.indexOf("Cannot close a closed AudioContext") < 0) {
            console.warn("[call][VAD] failed to destroy MicVAD instance", error);
          }
        }
      }
      state.callVadSpeechRealActive = false;
      state.callVadFrameDb = -96;
      if (state.callRmsInterval) {
        clearInterval(state.callRmsInterval);
        state.callRmsInterval = null;
      }
      if (state.callScriptProcessor) {
        state.callScriptProcessor.disconnect();
        state.callScriptProcessor.onaudioprocess = null;
        state.callScriptProcessor = null;
      }
      if (state.callSourceNode) {
        state.callSourceNode.disconnect();
        state.callSourceNode = null;
      }
      if (state.callAnalyser) {
        state.callAnalyser.disconnect();
        state.callAnalyser = null;
      }
      if (state.callAudioContext) {
        state.callAudioContext.close().catch(function() {
        });
        state.callAudioContext = null;
      }
      if (state.callMicStream) {
        state.callMicStream.getTracks().forEach(function(track) {
          track.stop();
        });
        state.callMicStream = null;
      }
    }
    function syncCallMicTrackMuteState() {
      if (!state.callMicStream) {
        return;
      }
      state.callMicStream.getAudioTracks().forEach(function(track) {
        track.enabled = !state.callMuted;
      });
    }
    function resolveCallReadyAiState() {
      if (!state.callActive || state.callMuted) {
        return "idle";
      }
      if (state.callMicStream) {
        return "listening";
      }
      if (state.callMicCapturePromise) {
        return "thinking";
      }
      return "idle";
    }
    function enqueuePendingCallEvent(event) {
      if (!event || !event.type) {
        return;
      }
      state.callPendingEvents.push(event);
      if (event.type !== "audio_chunk") {
        return;
      }
      var audioChunkCount = 0;
      for (var i = 0; i < state.callPendingEvents.length; i += 1) {
        if (state.callPendingEvents[i]?.type === "audio_chunk") {
          audioChunkCount += 1;
        }
      }
      while (audioChunkCount > MAX_PENDING_CALL_AUDIO_CHUNKS) {
        var removalIndex = state.callPendingEvents.findIndex(function(entry) {
          return entry?.type === "audio_chunk";
        });
        if (removalIndex < 0) {
          break;
        }
        state.callPendingEvents.splice(removalIndex, 1);
        audioChunkCount -= 1;
      }
    }
    function sendOrQueueCallEvent(event) {
      if (state.callSocketReady && state.callSocket && state.callSocket.readyState === WebSocket.OPEN) {
        state.callSocket.send(JSON.stringify(event));
        return;
      }
      enqueuePendingCallEvent(event);
    }
    function flushPendingCallEvents() {
      if (!state.callSocketReady || !state.callSocket || state.callSocket.readyState !== WebSocket.OPEN || !state.callPendingEvents.length) {
        return;
      }
      var pendingEvents = state.callPendingEvents.slice();
      state.callPendingEvents = [];
      pendingEvents.forEach(function(event) {
        state.callSocket.send(JSON.stringify(event));
      });
    }
    function setCallMuted(nextMuted, elements) {
      var shouldMute = Boolean(nextMuted);
      if (state.callMuted === shouldMute) {
        return;
      }
      state.callMuted = shouldMute;
      if (shouldMute) {
        stopCallMicCapture();
        state._callInterruptCandidateAt = 0;
        if (state.callSpeechActive) {
          resetCallSpeechTurnState({ preserveNoiseFloor: true });
          sendOrQueueCallEvent({ type: "speech_end" });
        }
        if (state.callActive && state.callState === "stt_pending") {
          state.callState = "idle";
        }
        if (state.callActive && state.aiState === "listening") {
          state.aiState = "idle";
        }
      } else if (state.callActive) {
        if (state.callState !== "llm_tts" && state.aiState !== "speaking") {
          state.aiState = "thinking";
        }
        render(elements);
        startCallMicCapture(elements).then(function(captureStarted) {
          if (!captureStarted || !state.callActive || state.callMuted) {
            return;
          }
          if (state.callState === "idle" && state.aiState !== "speaking") {
            state.aiState = resolveCallReadyAiState();
          }
          render(elements);
        }).catch(function(error) {
          console.error("[call] Failed to re-enable mic after unmute", error);
          state.callMuted = true;
          if (state.callState !== "llm_tts" && state.aiState !== "speaking") {
            state.aiState = "idle";
          }
          state.latestCardText = "Could not access the microphone. Please try again.";
          state.answerCardOpen = true;
          render(elements);
        });
        return;
      }
      render(elements);
    }
    function resetCallSpeechTurnState(options) {
      var preserveNoiseFloor = Boolean(options && options.preserveNoiseFloor);
      var preserveInterruptPending = Boolean(options && options.preserveInterruptPending);
      state.callSpeechActive = false;
      state.callSpeechConfirmed = false;
      state.callVadSpeechRealActive = false;
      state.callSpeechDetectedAt = 0;
      state.callSpeechCandidateAt = 0;
      state.callSpeechFrameCount = 0;
      state.callSpeechChunkCount = 0;
      state.callPreSpeechAudioChunks = [];
      state.callPreSpeechFlushPending = false;
      state.callSilenceSince = 0;
      state.callAwaitingTranscriptConfirmation = false;
      state.callTranscriptValidationDeadline = 0;
      state.callLastSttText = "";
      state.callLastSttActivityAt = 0;
      if (!preserveInterruptPending) {
        state.callPlaybackInterruptPending = false;
      }
      state._callInterruptCandidateAt = 0;
      if (!preserveNoiseFloor) {
        state.callNoiseFloorRms = 0;
      }
    }
    function confirmCallSpeechCandidate(elements, reason) {
      if (!state.callSpeechActive || state.callSpeechConfirmed) {
        return;
      }
      state.callSpeechConfirmed = true;
      state.callAwaitingTranscriptConfirmation = false;
      state.callTranscriptValidationDeadline = 0;
      state.callState = "stt_pending";
      state.aiState = resolveCallReadyAiState();
      if (state.callPlaybackInterruptPending) {
        console.log("[call][VAD] transcript confirmed speech interruption", {
          reason: reason || "stt_partial"
        });
      }
      render(elements);
    }
    function shouldFallbackConfirmCallSpeech(now) {
      if (!state.callSpeechActive || state.callSpeechConfirmed) {
        return false;
      }
      var speechDurationMs = state.callSpeechDetectedAt ? now - state.callSpeechDetectedAt : 0;
      return state.callSpeechChunkCount >= 4 || speechDurationMs >= 450;
    }
    function isCallSpeechTurnInFlight() {
      return Boolean(
        state.callSpeechActive || state.callAwaitingTranscriptConfirmation || state.callState === "stt_pending"
      );
    }
    function discardCallSpeechCandidate(elements, reason) {
      if (!state.callSpeechActive) {
        return;
      }
      if (!state.callSocketReady) {
        console.log("[call][VAD] preserving startup speech candidate until call_ready", {
          reason: reason || "startup",
          durationMs: state.callSpeechDetectedAt ? Date.now() - state.callSpeechDetectedAt : 0
        });
        state.callSilenceSince = 0;
        return;
      }
      console.log("[call][VAD] discarding speech candidate as noise", {
        reason: reason || "unconfirmed",
        durationMs: state.callSpeechDetectedAt ? Date.now() - state.callSpeechDetectedAt : 0,
        lastTranscript: state.callLastSttText || ""
      });
      var shouldResumePlayback = state.callPlaybackInterruptPending;
      resetCallSpeechTurnState({ preserveNoiseFloor: true });
      if (state.callState === "stt_pending") {
        state.callState = "idle";
      }
      if (shouldResumePlayback && (state.callStreamingAudioPayload || state.currentAudio)) {
        state.callState = "llm_tts";
        resumeCurrentAudioPlayback(elements);
      } else if (state.callState !== "llm_tts") {
        state.aiState = state.callActive && !state.callMuted ? "listening" : "idle";
      }
      render(elements);
      sendOrQueueCallEvent({ type: "speech_discard" });
    }
    async function startCallMicCapture(elements) {
      if (state.callMicCapturePromise) {
        return state.callMicCapturePromise;
      }
      console.log("[call] startCallMicCapture \u2014 requesting mic access");
      var AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !AudioContextClass) {
        throw new Error("Microphone or AudioContext is not supported in this browser.");
      }
      var requestId = state.callMicCaptureRequestId + 1;
      state.callMicCaptureRequestId = requestId;
      var capturePromise = (async function() {
        var stream = await navigator.mediaDevices.getUserMedia({
          audio: {
            channelCount: 1,
            echoCancellation: true,
            noiseSuppression: true,
            autoGainControl: false
          }
        });
        if (requestId !== state.callMicCaptureRequestId || !state.callActive || state.callMuted) {
          stream.getTracks().forEach(function(track) {
            track.stop();
          });
          return false;
        }
        state.callMicStream = stream;
        resetCallSpeechTurnState();
        syncCallMicTrackMuteState();
        console.log("[call] mic access granted, tracks:", stream.getAudioTracks().length);
        var audioContext = new AudioContextClass();
        state.callAudioContext = audioContext;
        var source = audioContext.createMediaStreamSource(stream);
        state.callSourceNode = source;
        var analyser = audioContext.createAnalyser();
        analyser.fftSize = 2048;
        source.connect(analyser);
        state.callAnalyser = analyser;
        var processor = audioContext.createScriptProcessor(4096, 1, 1);
        state.callScriptProcessor = processor;
        var _audioChunksSent = 0;
        var maxPreSpeechChunks = 10;
        function sendCallAudioChunk(audioBase64) {
          if (!audioBase64) return;
          _audioChunksSent++;
          state.callSpeechChunkCount += 1;
          if (_audioChunksSent === 1 || _audioChunksSent % 20 === 0) {
            console.log("[call] sending audio_chunk #" + _audioChunksSent + ", base64Len=" + audioBase64.length);
          }
          sendOrQueueCallEvent({
            type: "audio_chunk",
            data: audioBase64
          });
        }
        processor.onaudioprocess = function(audioEvent) {
          if (!state.callActive) return;
          if (state.callMuted) return;
          var inputChannel = audioEvent.inputBuffer.getChannelData(0);
          var audioBase64 = encodePcm16Base64(inputChannel, audioContext.sampleRate);
          if (!audioBase64) return;
          state.callPreSpeechAudioChunks.push(audioBase64);
          while (state.callPreSpeechAudioChunks.length > maxPreSpeechChunks) {
            state.callPreSpeechAudioChunks.shift();
          }
          if (!state.callSpeechActive) return;
          if (state.callPreSpeechFlushPending) {
            var bufferedChunks = state.callPreSpeechAudioChunks.slice();
            state.callPreSpeechAudioChunks = [];
            state.callPreSpeechFlushPending = false;
            if (bufferedChunks.length) {
              console.log("[call] flushing pre-speech audio chunks", { chunkCount: bufferedChunks.length });
            }
            bufferedChunks.forEach(sendCallAudioChunk);
            return;
          }
          state.callPreSpeechAudioChunks = [];
          sendCallAudioChunk(audioBase64);
        };
        source.connect(processor);
        processor.connect(audioContext.destination);
        await ensureCallVadAssetsLoaded();
        if (requestId !== state.callMicCaptureRequestId || !state.callActive || state.callMuted) {
          stream.getTracks().forEach(function(track) {
            track.stop();
          });
          return false;
        }
        var assetUrls = resolveWidgetRuntimeAssetUrls();
        var micVad = await window.vad.MicVAD.new({
          model: "v5",
          positiveSpeechThreshold: 0.3,
          negativeSpeechThreshold: 0.25,
          redemptionMs: Math.max(config.silenceMsToStop, 1200),
          preSpeechPadMs: 800,
          minSpeechMs: Math.max(240, Math.min(config.minSpeechMs, 320)),
          processorType: "auto",
          baseAssetPath: assetUrls.vadBaseAssetPath,
          onnxWASMBasePath: assetUrls.onnxRuntimeBasePath,
          getStream: async function() {
            return stream;
          },
          pauseStream: async function() {
          },
          resumeStream: async function() {
            return stream;
          },
          onSpeechRealStart: function() {
            state.callVadSpeechRealActive = true;
            maybeStartCallSpeechCandidate(elements, "onSpeechRealStart");
          },
          onSpeechEnd: function() {
            state.callVadSpeechRealActive = false;
            if (!state.callSpeechActive) {
              return;
            }
            var now = Date.now();
            if (!state.callSpeechConfirmed) {
              if (shouldFallbackConfirmCallSpeech(now)) {
                confirmCallSpeechCandidate(elements, "vad-speech-end");
              } else {
                discardCallSpeechCandidate(elements, "vad-speech-end");
                return;
              }
            }
            console.log("[call][VAD] speech_end \u2014 MicVAD detected speech end", {
              speechDurationMs: state.callSpeechDetectedAt ? now - state.callSpeechDetectedAt : 0,
              callState: state.callState
            });
            resetCallSpeechTurnState({
              preserveNoiseFloor: true,
              preserveInterruptPending: state.callPlaybackInterruptPending
            });
            state.aiState = "thinking";
            render(elements);
            sendOrQueueCallEvent({ type: "speech_end" });
          },
          onVADMisfire: function() {
            state.callVadSpeechRealActive = false;
            if (state.callSpeechActive && !state.callSpeechConfirmed) {
              discardCallSpeechCandidate(elements, "vad-misfire");
            }
          },
          onFrameProcessed: function(_probabilities, frame) {
            state.callVadFrameDb = getFrameDb(frame);
            if (state.callVadSpeechRealActive && !state.callSpeechActive) {
              maybeStartCallSpeechCandidate(elements, "onFrameProcessed");
            }
          }
        });
        if (requestId !== state.callMicCaptureRequestId || !state.callActive || state.callMuted) {
          try {
            var earlyDestroyResult = micVad.destroy();
            if (earlyDestroyResult && typeof earlyDestroyResult.then === "function") {
              await earlyDestroyResult.catch(function() {
              });
            }
          } catch (_2) {
          }
          stream.getTracks().forEach(function(track) {
            track.stop();
          });
          return false;
        }
        state.callVadInstance = micVad;
        micVad.start();
        state.callRmsInterval = setInterval(function() {
          if (!state.callActive) return;
          if (state.callMuted) return;
          var now = Date.now();
          if (state.callSocketReady && state.callSpeechActive && state.callAwaitingTranscriptConfirmation && state.callTranscriptValidationDeadline && now >= state.callTranscriptValidationDeadline && !state.callLastSttActivityAt) {
            if (shouldFallbackConfirmCallSpeech(now)) {
              confirmCallSpeechCandidate(elements, "micvad-fallback");
            } else {
              discardCallSpeechCandidate(elements, "transcript-timeout");
            }
          }
        }, 100);
        if (requestId !== state.callMicCaptureRequestId || !state.callActive || state.callMuted) {
          stopCallMicCapture();
          return false;
        }
        return true;
      })();
      state.callMicCapturePromise = capturePromise;
      try {
        return await capturePromise;
      } finally {
        if (state.callMicCapturePromise === capturePromise) {
          state.callMicCapturePromise = null;
        }
      }
    }
    async function detectIframeSupport() {
      try {
        var res = await fetch(window.location.href, { method: "HEAD" });
        var xfo = (res.headers.get("x-frame-options") || "").toLowerCase();
        var csp = res.headers.get("content-security-policy") || "";
        var supported = true;
        if (xfo === "deny") supported = false;
        if (csp.includes("frame-ancestors 'none'")) supported = false;
        console.log("[LandingHero Assistant] iframe nav detection", { supported, xfo: xfo || "(none)", frameAncestors: csp.match(/frame-ancestors[^;]*/)?.[0] || "(none)" });
        return supported;
      } catch (err) {
        console.log("[LandingHero Assistant] iframe nav detection failed", err?.message);
        return false;
      }
    }
    function createIframeOverlay() {
      hideIframeOverlay();
      var overlay = document.createElement("div");
      overlay.style.cssText = "position:fixed;inset:0;z-index:2147482999;display:flex;flex-direction:column;background:rgba(0,0,0,0.7)";
      var bar = document.createElement("div");
      bar.style.cssText = "display:flex;align-items:center;justify-content:flex-end;padding:8px 12px;background:#111111;flex-shrink:0";
      var closeBtn = document.createElement("button");
      closeBtn.textContent = "\u2715";
      closeBtn.style.cssText = "background:none;border:none;color:#ffffff;font-size:18px;cursor:pointer;padding:4px 8px;line-height:1;opacity:0.8";
      closeBtn.addEventListener("click", hideIframeOverlay);
      bar.appendChild(closeBtn);
      var iframe = document.createElement("iframe");
      iframe.name = IFRAME_OVERLAY_WINDOW_NAME;
      iframe.style.cssText = "flex:1;width:100%;border:none;background:#ffffff";
      overlay.appendChild(bar);
      overlay.appendChild(iframe);
      document.body.appendChild(overlay);
      state.iframeOverlayEl = overlay;
      return iframe;
    }
    function showIframeOverlayUrl(url, options) {
      var overlayOptions = options || {};
      try {
        var target = new URL(url, window.location.href);
        if (!/^https?:$/i.test(target.protocol || "")) {
          return false;
        }
        if (overlayOptions.sameOriginOnly !== false && target.origin !== window.location.origin) {
          return false;
        }
        var iframe = createIframeOverlay();
        iframe.src = target.href;
        console.info("[LandingHero Assistant] Opened overlay iframe with URL", {
          url: target.href,
          sameOriginOnly: overlayOptions.sameOriginOnly !== false
        });
        return true;
      } catch (_2) {
        return false;
      }
    }
    function showIframeOverlayHtml(html) {
      if (!String(html || "").trim()) {
        return false;
      }
      var iframe = createIframeOverlay();
      iframe.srcdoc = String(html);
      console.info("[LandingHero Assistant] Opened overlay iframe with preview HTML", {
        htmlLength: String(html).length
      });
      return true;
    }
    function hideIframeOverlay() {
      if (state.iframeOverlayEl) {
        state.iframeOverlayEl.remove();
        state.iframeOverlayEl = null;
      }
    }
    function supportsNavigationOverlay() {
      return state.iframeNavSupported || config.navigationMode === "source_url_overlay" || config.navigationMode === "stitched_html_preview";
    }
    function resolveSourceOverlayUrl(href) {
      var rawHref = String(href || "").trim();
      if (!rawHref) {
        return "";
      }
      if (isExternalHref(rawHref)) {
        return rawHref;
      }
      if (!config.sourceUrl) {
        return "";
      }
      try {
        return new URL(rawHref, config.sourceUrl).toString();
      } catch (_2) {
        return "";
      }
    }
    function shouldTreatAbsoluteUrlAsPreviewPath(parsedUrl) {
      if (!parsedUrl || !parsedUrl.origin) {
        return false;
      }
      if (parsedUrl.origin === window.location.origin) {
        return true;
      }
      if (!config.sourceUrl) {
        return false;
      }
      try {
        return parsedUrl.origin === new URL(config.sourceUrl).origin;
      } catch (_2) {
        return false;
      }
    }
    function resolvePreviewNavigationPath(href) {
      var rawHref = String(href || "").trim();
      if (!rawHref) {
        return "";
      }
      try {
        if (isExternalHref(rawHref)) {
          var absoluteUrl = new URL(rawHref);
          if (!/^https?:$/i.test(absoluteUrl.protocol || "")) {
            return "";
          }
          if (!shouldTreatAbsoluteUrlAsPreviewPath(absoluteUrl)) {
            return "";
          }
          rawHref = `${absoluteUrl.pathname}${absoluteUrl.search}${absoluteUrl.hash}`;
        }
        var parsedUrl = new URL(rawHref, "http://landinghero-preview.local");
        var pathname = String(parsedUrl.pathname || "/").replace(/\/{2,}/g, "/");
        if (pathname !== "/") {
          pathname = pathname.replace(/\/+$/g, "") || "/";
        }
        return `${pathname}${parsedUrl.search || ""}${parsedUrl.hash || ""}`;
      } catch (_2) {
        return "";
      }
    }
    async function fetchNavigationPreviewHtml(pathValue) {
      var requestUrl = new URL(
        `${config.apiBaseUrl}/projects/widget-share/project/${encodeURIComponent(config.projectId)}/navigation-preview`
      );
      requestUrl.searchParams.set("path", pathValue);
      console.info("[LandingHero Assistant] Fetching preview navigation HTML", {
        projectId: config.projectId,
        path: pathValue,
        url: requestUrl.toString()
      });
      var response = await fetch(requestUrl.toString(), {
        headers: {
          Accept: "application/json"
        }
      });
      if (!response.ok) {
        var errorResponse = await readResponseError(response);
        throw createHttpError(
          response.status,
          errorResponse.payload,
          errorResponse.text
        );
      }
      return response.json();
    }
    async function openNavigationOverlay(href) {
      var rawHref = String(href || "").trim();
      if (!rawHref) {
        return false;
      }
      console.info("[LandingHero Assistant] Resolving navigation overlay", {
        href: rawHref,
        navigationMode: config.navigationMode,
        rawProjectKind: config.rawProjectKind || null,
        sourceUrl: config.sourceUrl || null,
        hostOrigin: window.location.origin
      });
      if (config.navigationMode === "source_url_overlay") {
        var sourceOverlayUrl = resolveSourceOverlayUrl(rawHref);
        if (!sourceOverlayUrl) {
          console.warn("[LandingHero Assistant] Source overlay URL could not be resolved", {
            href: rawHref,
            sourceUrl: config.sourceUrl || null
          });
          return false;
        }
        console.info("[LandingHero Assistant] Using source URL overlay mode", {
          href: rawHref,
          resolvedUrl: sourceOverlayUrl
        });
        return showIframeOverlayUrl(sourceOverlayUrl, {
          sameOriginOnly: false
        });
      }
      if (config.navigationMode === "stitched_html_preview") {
        var previewPath = resolvePreviewNavigationPath(rawHref);
        if (previewPath) {
          try {
            console.info("[LandingHero Assistant] Using stitched preview mode", {
              href: rawHref,
              previewPath
            });
            var previewResponse = await fetchNavigationPreviewHtml(previewPath);
            return showIframeOverlayHtml(previewResponse?.html || "");
          } catch (error) {
            console.warn("[LandingHero Assistant] Preview navigation failed", {
              href: rawHref,
              projectId: config.projectId,
              status: Number(error?.status || 0) || null,
              message: error?.message || "Unknown error"
            });
            return false;
          }
        }
        if (isExternalHref(rawHref)) {
          console.info("[LandingHero Assistant] Falling back to external URL in stitched preview mode", {
            href: rawHref
          });
          return showIframeOverlayUrl(rawHref, { sameOriginOnly: false });
        }
        console.warn("[LandingHero Assistant] No preview path could be resolved", {
          href: rawHref
        });
        return false;
      }
      console.info("[LandingHero Assistant] Using default same-origin overlay mode", {
        href: rawHref
      });
      return showIframeOverlayUrl(rawHref, { sameOriginOnly: true });
    }
    function handleCallMessage(msg, elements) {
      if (!state.callActive) return;
      var type = msg.type || "";
      var payload = msg.payload || {};
      if (type !== "tts_audio_chunk" && type !== "pong") {
        console.log("[call][ws\u2190server]", type, payload);
      }
      if (type === "stt_partial") {
        var partialText = String(payload.text || "").trim();
        var previousPartialText = state.callLastSttText;
        if (partialText && partialText !== state.callLastSttText) {
          state.callLastSttText = partialText;
          state.callLastSttActivityAt = Date.now();
        }
        if (state.callSpeechActive && state.callAwaitingTranscriptConfirmation && partialText && partialText !== previousPartialText) {
          confirmCallSpeechCandidate(elements, "stt_partial");
        }
        state.partialTranscript = partialText;
        state.aiState = resolveCallReadyAiState();
        console.log("[call] stt_partial received");
        render(elements);
        return;
      }
      if (type === "stt_committed") {
        var text = String(payload.text || "").trim();
        if (text) {
          if (state.callPlaybackInterruptPending) {
            stopCurrentAudioPlayback(elements, "thinking");
            if (state.callStreamingAudioPayload) {
              state.callStreamingAudioPayload.cancelStream();
              state.callStreamingAudioPayload = null;
            }
          }
          if (state.callSpeechActive && !state.callSpeechConfirmed) {
            confirmCallSpeechCandidate(elements, "stt_committed");
          }
          console.log("[call] stt_committed (non-empty):", JSON.stringify(text), "\u2192 aiState=thinking");
          resetCallSpeechTurnState({ preserveNoiseFloor: true });
          state.callTurnHadAssistantOutput = false;
          state.callStreamingPlaybackPromise = null;
          state.partialTranscript = "";
          state.textHistory.push({ role: "user", text });
          state.aiState = "thinking";
        } else {
          console.log("[call] stt_committed (empty) \u2014 false alarm, back to idle/listening");
          var shouldResumePlayback = state.callPlaybackInterruptPending && (state.callStreamingAudioPayload || state.currentAudio);
          resetCallSpeechTurnState({ preserveNoiseFloor: true });
          state.partialTranscript = "";
          if (shouldResumePlayback) {
            state.callState = "llm_tts";
            resumeCurrentAudioPlayback(elements);
          } else {
            state.callState = "idle";
            state.aiState = resolveCallReadyAiState();
          }
        }
        render(elements);
        return;
      }
      if (type === "llm_text_chunk") {
        console.log("[call] llm_text_chunk received, displayChars:", String(payload.text || "").length, "\u2192 callState=llm_tts");
        state.partialTranscript = "";
        state.callState = "llm_tts";
        state.callTurnHadAssistantOutput = true;
        state.latestCardText = String(payload.text || "");
        state.answerCardOpen = true;
        var last = state.textHistory[state.textHistory.length - 1];
        if (last && last.role === "assistant") {
          last.text = state.latestCardText;
        } else {
          state.textHistory.push({ role: "assistant", text: state.latestCardText });
        }
        render(elements);
        return;
      }
      if (type === "lead_capture_prompt") {
        console.log("[call] lead_capture_prompt received");
        state.leadForm.visible = true;
        render(elements);
        return;
      }
      if (type === "interrupt_ack") {
        console.log("[call] interrupt_ack \u2192 TTS paused while waiting for committed interruption speech");
        if (state.callPlaybackInterruptPending) {
          state.callState = "llm_tts_paused";
          state.aiState = resolveCallReadyAiState();
          render(elements);
        }
        return;
      }
      if (type === "tts_audio_start") {
        console.log("[call] tts_audio_start \u2192 aiState=speaking", { mime_type: payload.mime_type, sample_rate: payload.sample_rate });
        state.aiState = "speaking";
        state.callState = "llm_tts";
        state.callTurnHadAssistantOutput = true;
        state.callStreamingAudioPayload = createStreamingVoiceSessionAudioPayload(payload);
        var playbackPromise = playVoiceSummary(state.callStreamingAudioPayload, elements).catch(function(error) {
          console.error("[call] TTS playback error", error);
        });
        state.callStreamingPlaybackPromise = playbackPromise;
        playbackPromise.finally(function() {
          if (state.callStreamingPlaybackPromise === playbackPromise) {
            state.callStreamingPlaybackPromise = null;
          }
        });
        render(elements);
        return;
      }
      if (type === "tts_audio_chunk") {
        if (state.callStreamingAudioPayload) {
          state.callStreamingAudioPayload.pushBase64Chunk(
            payload.data || "",
            payload.mime_type || null
          );
        }
        return;
      }
      if (type === "tts_audio_end") {
        console.log("[call] tts_audio_end \u2192 finishing audio stream");
        if (state.callStreamingAudioPayload) {
          state.callStreamingAudioPayload.finish(payload);
        }
        return;
      }
      if (type === "turn_complete") {
        console.log("[call] turn_complete \u2192 callState=idle, waiting for playback to finish before listening");
        var turnDisplayText = String(payload.display_text || "").trim();
        var turnVoiceText = String(payload.voice_text || "").trim();
        var turnHadOutput = state.callTurnHadAssistantOutput || Boolean(turnDisplayText || turnVoiceText);
        var speechTurnStillInFlight = isCallSpeechTurnInFlight();
        var shouldPreservePausedPlayback = state.callPlaybackInterruptPending && !speechTurnStillInFlight;
        state.callState = speechTurnStillInFlight ? "stt_pending" : shouldPreservePausedPlayback ? "llm_tts_paused" : "idle";
        state.callStreamingAudioPayload = null;
        if (!speechTurnStillInFlight) {
          resetCallSpeechTurnState({ preserveNoiseFloor: true });
        }
        if (shouldPreservePausedPlayback) {
          state.callPlaybackInterruptPending = true;
        }
        if (!speechTurnStillInFlight) {
          state.partialTranscript = "";
        }
        var playbackPromiseAtTurnComplete = state.callStreamingPlaybackPromise;
        state.callTurnHadAssistantOutput = false;
        if (!turnHadOutput) {
          console.warn("[call] turn_complete arrived without any assistant output for the active turn", {
            display_text: turnDisplayText,
            voice_text: turnVoiceText
          });
          state.latestCardText = "I did not receive a spoken or visible answer for that turn. Please try again.";
          state.answerCardOpen = true;
          var lastAssistant = state.textHistory[state.textHistory.length - 1];
          if (lastAssistant && lastAssistant.role === "assistant") {
            lastAssistant.text = state.latestCardText;
          } else {
            state.textHistory.push({ role: "assistant", text: state.latestCardText });
          }
        }
        if (playbackPromiseAtTurnComplete) {
          playbackPromiseAtTurnComplete.then(function() {
            if (state.callActive) {
              console.log("[call] playback finished \u2192 aiState=listening (ready for next utterance)");
              state.aiState = resolveCallReadyAiState();
              render(elements);
            }
          });
        } else {
          console.log("[call] no playback promise \u2192 aiState=listening immediately");
          state.aiState = resolveCallReadyAiState();
          render(elements);
        }
        return;
      }
      if (type === "turn_interrupted") {
        console.log("[call] turn_interrupted \u2014 cancelling TTS, back to stt_pending");
        if (state.callStreamingAudioPayload) {
          state.callStreamingAudioPayload.cancelStream();
          state.callStreamingAudioPayload = null;
        }
        stopCurrentAudioPlayback(elements, resolveCallReadyAiState());
        state.callPlaybackInterruptPending = false;
        state.callState = "stt_pending";
        render(elements);
        return;
      }
      if (type === "error") {
        console.error("[call] server error:", payload.message || "", payload);
        var normalizedErrorMessage = String(payload.message || "").trim();
        if (payload.code === "stt_error" && /timeout/i.test(normalizedErrorMessage) && (state.callLastSttText || state.partialTranscript)) {
          var fallbackCommittedText = String(state.callLastSttText || state.partialTranscript || "").trim();
          console.warn("[call] promoting last STT partial after timeout", {
            fallbackCommittedText,
            speechActive: state.callSpeechActive,
            callState: state.callState
          });
          if (fallbackCommittedText) {
            if (state.callPlaybackInterruptPending) {
              stopCurrentAudioPlayback(elements, "thinking");
              if (state.callStreamingAudioPayload) {
                state.callStreamingAudioPayload.cancelStream();
                state.callStreamingAudioPayload = null;
              }
            }
            resetCallSpeechTurnState({ preserveNoiseFloor: true });
            state.callTurnHadAssistantOutput = false;
            state.callStreamingPlaybackPromise = null;
            state.partialTranscript = "";
            state.textHistory.push({ role: "user", text: fallbackCommittedText });
            state.aiState = "thinking";
            render(elements);
            return;
          }
        }
        if (payload.owner_low_credits) {
          applyOwnerLowCreditsLock(elements, payload.message);
          endCall(elements);
          return;
        }
        state.latestCardText = String(payload.message || "Something went wrong.");
        state.answerCardOpen = true;
        state.callState = "idle";
        state.aiState = resolveCallReadyAiState();
        render(elements);
        return;
      }
      if (type === "navigate_to") {
        var navUrl = String(payload.url || "").trim();
        if (navUrl && supportsNavigationOverlay()) {
          state.textHistory.push({ role: "navigate", text: navUrl });
          render(elements);
          void openNavigationOverlay(navUrl);
        }
        return;
      }
      console.log("[call] unhandled message type:", type);
    }
    async function startCall(elements, options) {
      var startOptions = options || {};
      console.log("[call] startCall invoked", { callActive: state.callActive, billingBlocked: state.billingBlocked });
      if (state.callActive || state.billingBlocked) return;
      if (startOptions.greetingFlowId && !isCallGreetingFlowCurrent(startOptions.greetingFlowId)) return;
      cancelPendingCallGreetingFlow();
      if (state.isRecording) {
        console.log("[call] stopping existing voice capture");
        stopVoiceCapture(elements, { commit: false, reason: "manual" });
      }
      if (!startOptions.skipStopCurrentAudioPlayback) {
        stopCurrentAudioPlayback(elements, "idle");
      }
      closeRealtimeSocket();
      resetRealtimeTranscriptState();
      permanentlyDismissCallNudge(elements);
      console.log("[call] unlocking audio for Safari");
      unlockAudioPlayback();
      setIosSafariAudioSessionType("play-and-record");
      await ensureSafariPcmWorkletReady().catch(function() {
      });
      state.callKeepaliveStop = startCallAudioKeepalive();
      console.log("[call] audio keepalive started");
      state.callActive = true;
      state.callMuted = false;
      state.callSocketReady = false;
      state.callPendingEvents = [];
      state.callState = "idle";
      clearVoiceModeFollowUpSuggestions();
      state.mode = "voice";
      state.aiState = "thinking";
      render(elements);
      console.log("[call] starting mic capture immediately while call session warms...");
      var micCapturePromise = startCallMicCapture(elements).then(function(captureStarted) {
        if (captureStarted && state.callActive && !state.callMuted && state.aiState === "thinking") {
          state.aiState = resolveCallReadyAiState();
          render(elements);
        }
        return captureStarted;
      });
      var wsUrl = buildCallSessionWsUrl();
      var socket = new WebSocket(wsUrl);
      state.callSocket = socket;
      console.log("[call] opening WS", { url: wsUrl });
      try {
        await new Promise(function(resolve, reject) {
          socket.addEventListener("open", function() {
            resolve();
          }, { once: true });
          socket.addEventListener("error", function() {
            reject(new Error("Call session WebSocket failed to connect."));
          }, { once: true });
        });
        console.log("[call] sending call_start", {
          iframeNavSupported: supportsNavigationOverlay(),
          navOrigin: supportsNavigationOverlay() ? window.location.origin : null,
          navigationMode: config.navigationMode || "default"
        });
        socket.send(JSON.stringify({
          type: "call_start",
          project_id: config.projectId,
          session_id: getStoredSessionId() || "",
          language_code: resolvePreferredLanguageCode() || "",
          current_url: window.location.pathname,
          supports_iframe_nav: supportsNavigationOverlay() || void 0,
          nav_origin: supportsNavigationOverlay() ? window.location.origin : void 0
        }));
        await new Promise(function(resolve, reject) {
          function onMsg(event) {
            var msg = {};
            try {
              msg = JSON.parse(String(event.data || "{}"));
            } catch (_2) {
            }
            if (msg.type === "call_ready") {
              socket.removeEventListener("message", onMsg);
              if (msg.payload?.session_id) {
                setStoredSessionId(msg.payload.session_id);
              }
              if (msg.payload?.credits_charged) {
                emitConversationCreditsCharged(msg.payload.session_id, msg.payload.credits_amount);
              }
              state.callSocketReady = true;
              flushPendingCallEvents();
              resolve();
              return;
            }
            if (msg.type === "error") {
              socket.removeEventListener("message", onMsg);
              if (msg.payload?.owner_low_credits) {
                applyOwnerLowCreditsLock(elements, msg.payload?.message);
              }
              reject(new Error(msg.payload?.message || "Call start failed."));
              return;
            }
          }
          socket.addEventListener("message", onMsg);
        });
        console.log("[call] call_ready received \u2014 session established");
        socket.addEventListener("message", function(event) {
          var msg = {};
          try {
            msg = JSON.parse(String(event.data || "{}"));
          } catch (_2) {
          }
          handleCallMessage(msg, elements);
        });
        socket.addEventListener("close", function(event) {
          if (state.callSocket === socket) {
            console.log("[call] WS closed unexpectedly", { code: event.code, reason: event.reason });
            endCall(elements);
          }
        });
        await micCapturePromise;
        if (!state.callActive || state.callSocket !== socket) {
          return;
        }
        state.aiState = resolveCallReadyAiState();
        console.log("[call] \u2713 call fully started \u2014 listening for speech (VAD active, silenceThreshold=" + config.silenceThreshold + ", silenceMsToStop=" + config.silenceMsToStop + ", minSpeechMs=" + config.minSpeechMs + ")");
        render(elements);
      } catch (error) {
        console.error("[call] Failed to start call", error);
        endCall(elements);
        state.latestCardText = "Could not start the call. Please try again.";
        state.answerCardOpen = true;
        state.textHistory.push({ role: "assistant", text: state.latestCardText });
        render(elements);
      }
    }
    function endCall(elements) {
      cancelPendingCallGreetingFlow();
      if (!state.callActive) return;
      console.log("[call] endCall invoked", { callState: state.callState, aiState: state.aiState, speechActive: state.callSpeechActive });
      if (state.callSocket && state.callSocket.readyState === WebSocket.OPEN) {
        try {
          state.callSocket.send(JSON.stringify({ type: "call_end" }));
          state.callSocket.close();
        } catch (_2) {
        }
      }
      state.callSocket = null;
      state.callSocketReady = false;
      state.callPendingEvents = [];
      stopCallMicCapture();
      if (state.callKeepaliveStop) {
        state.callKeepaliveStop();
        state.callKeepaliveStop = null;
      }
      if (state.callStreamingAudioPayload) {
        state.callStreamingAudioPayload.cancelStream();
        state.callStreamingAudioPayload = null;
      }
      stopCurrentAudioPlayback(elements, "idle");
      hideIframeOverlay();
      state.callActive = false;
      state.callMuted = false;
      state.callState = "idle";
      resetCallSpeechTurnState();
      state.callTurnHadAssistantOutput = false;
      state.callStreamingPlaybackPromise = null;
      state.partialTranscript = "";
      state.aiState = "idle";
      state.answerCardOpen = false;
      state.answerCardMinimized = false;
      state.answerCardMinimizedText = "";
      if (config.uiVersion === "p2") {
        state.personaExpanded = false;
      }
      render(elements);
    }
    function destroyWidgetElements() {
      clearCallNudgeTimers();
      clearCallNudgeHideTimer();
      destroyWidgetBottomOffsetTracking();
      if (!widgetElements || !widgetElements.host) {
        widgetElements = null;
        return;
      }
      if (widgetElements.host.parentNode) {
        widgetElements.host.parentNode.removeChild(widgetElements.host);
      }
      widgetElements = null;
    }
    function mountWidgetElements() {
      widgetElements = createRoot();
      if (widgetElements.host.parentNode !== document.body) {
        document.body.appendChild(widgetElements.host);
      }
      state.mountTarget = null;
      state.mountedInline = false;
      bindSafariAudioUnlock(widgetElements);
      bindCallNudgeInteractions(widgetElements);
      bindTextModeInteractions(widgetElements);
      bindOutsideDismiss(widgetElements);
      bindAnswerLinkInteractions(widgetElements);
      scheduleCallNudges(widgetElements);
      render(widgetElements);
      setupWidgetBottomOffsetTracking(widgetElements);
      return widgetElements;
    }
    function isWidgetExpanded() {
      if (config.uiVersion === "p2") {
        return !state.minimized;
      }
      if (config.layoutMode === "center") {
        return true;
      }
      return state.personaExpanded || state.mode === "text" || state.callActive;
    }
    function getPublicState() {
      return {
        visible: state.visible,
        expanded: isWidgetExpanded()
      };
    }
    function registerWidgetApi() {
      window.LandingHeroAssistantWidget = {
        setState: function(nextState) {
          if (!widgetElements) {
            return getPublicState();
          }
          var patch = nextState && typeof nextState === "object" ? nextState : {};
          if (typeof patch.visible === "boolean") {
            state.visible = patch.visible;
          }
          render(widgetElements);
          return getPublicState();
        },
        updateConfig: function(nextOverrides) {
          var nextConfig = buildConfigOverridePatch(nextOverrides);
          setRuntimeConfig(nextConfig, { resetUiState: false });
          if (widgetElements) {
            destroyWidgetElements();
            mountWidgetElements();
          }
          return getPublicState();
        },
        state: function() {
          return getPublicState();
        }
      };
    }
    async function init() {
      const [runtimeConfig] = await Promise.all([
        hydrateRuntimeConfig(),
        detectIframeSupport().then(function(supported) {
          state.iframeNavSupported = supported;
        })
      ]);
      setRuntimeConfig(runtimeConfig);
      if (!config.projectId) {
        console.error("[LandingHero Assistant] Missing projectId.");
        return;
      }
      if (config.shouldRender === false) {
        state.visible = false;
        state.minimized = true;
        console.info("[LandingHero Assistant] Skipping widget mount", {
          projectId: config.projectId,
          reason: config.hiddenReason || "unavailable"
        });
        registerWidgetApi();
        return;
      }
      try {
        await primeCallGreetingCache();
        if (!state.textHistory.length && !state.pendingTextReply) {
          state.followUpSuggestions = resolveFollowUpSuggestions(
            state.cachedCallGreeting?.text || "",
            state.cachedCallGreeting?.followUpSuggestions || []
          );
        }
      } catch (_2) {
      }
      const elements = mountWidgetElements();
      restoreWidgetState();
      if (!state.textHistory.length && !state.pendingTextReply && !state.followUpSuggestions.length) {
        state.followUpSuggestions = resolveFollowUpSuggestions(
          state.cachedCallGreeting?.text || "",
          state.cachedCallGreeting?.followUpSuggestions || []
        );
      }
      render(elements);
      window.addEventListener("beforeunload", saveWidgetState);
      registerWidgetApi();
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init);
    } else {
      init();
    }
  })();
})();
