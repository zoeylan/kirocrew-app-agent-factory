import { jsx as n, jsxs as i, Fragment as F } from "react/jsx-runtime";
import { useState as w, useRef as b, useCallback as j, useEffect as R } from "react";
import { useAppApi as re, useAppInfo as oe, useTheme as ie, useChatLauncher as ae, activeLocale as se, appWebOriginStatus as ce } from "@kirocrew/app-sdk";
import { PageHeader as le, Badge as de, Btn as z, Card as v, CardTitle as S } from "@kirocrew/app-sdk/ui";
const pe = "agent-factory-operator", he = "agent-factory:signin", ue = "agent-factory:open-session", me = /^[A-Za-z0-9._-]{1,200}$/, ge = 3e3, fe = 3e4, ye = 3, K = 1360, we = {
  en: {
    subtitle: { demo: "Demo mode: simulated runs only", factory: "Factory mode: real runs on AWS" },
    operator: "Ask the operator",
    operatorDraft: "What is the Agent Factory doing right now?",
    newTab: "Open in a tab",
    starting: "Starting the control plane…",
    startingHint: "Its first start installs the Python packages it needs, which takes a minute or two.",
    setup: "Set up the control plane",
    setupHint: (t) => `Config: ${t}. This page checks again every few seconds and opens the control room once everything is in place.`,
    frameError: "The control room did not open",
    retry: "Try again",
    loop: "The control room keeps asking to sign in again.",
    remote: "The control room opens on this machine only",
    remoteHint: (t) => t === "remote-front-door" ? "This dashboard came through a tunnel, a relay or a published address, which has no app origin to frame. Open Kiro Crew on its own machine (http://localhost) to see the control room here." : "This dashboard address cannot frame app pages (IPv6 loopback, or an app name that is not a host name). Open Kiro Crew at http://localhost instead.",
    runs: "Runs"
  },
  zh: {
    subtitle: { demo: "演示模式：只有模拟运行", factory: "工厂模式：在 AWS 上真实运行" },
    operator: "问 Operator",
    operatorDraft: "Agent Factory 现在在做什么？",
    newTab: "在新标签页打开",
    starting: "控制面启动中…",
    startingHint: "第一次启动要先装好它的 Python 依赖，大约一两分钟。",
    setup: "配置控制面",
    setupHint: (t) => `配置文件：${t}。本页每隔几秒重新检查一次，一切就绪后自动打开控制室。`,
    frameError: "控制室没能打开",
    retry: "重试",
    loop: "控制室反复要求重新登录。",
    remote: "控制室只能在本机打开",
    remoteHint: (t) => t === "remote-front-door" ? "这个 Dashboard 是经隧道、中继或公开地址打开的，没有可以内嵌 app 页面的本机来源。请在运行 Kiro Crew 的这台机器上用 http://localhost 打开，就能在这里看到控制室。" : "这个 Dashboard 地址无法内嵌 app 页面（IPv6 回环地址，或 app 名不是合法主机名）。请改用 http://localhost 打开 Kiro Crew。",
    runs: "运行"
  }
};
function _(t) {
  if (t && typeof t == "object" && "status" in t && "body" in t && typeof t.status == "number" && typeof t.body == "string") {
    const h = t.status, g = t.body;
    try {
      const p = JSON.parse(g);
      if (p && typeof p == "object") {
        const T = "detail" in p ? p.detail : "error" in p ? p.error : void 0;
        if (typeof T == "string") return `${h}: ${T}`;
      }
    } catch {
    }
    return g ? `${h}: ${g.slice(0, 300)}` : `HTTP ${h}`;
  }
  return t instanceof Error ? t.message : String(t);
}
function Se() {
  const t = re(), h = oe(), g = ie(), { openChat: p } = ae(), T = se().toLowerCase().startsWith("zh") ? "zh" : "en", a = we[T], f = `/apps/${h.name}/api`, o = ce(h.name), d = !o.origin && o.reason === "remote-front-door", O = `/apps/${h.name}/api/ui`, C = o.origin ? new URL(o.origin).origin : d ? window.location.origin : null, [s, Z] = w(null), [U, M] = w(null), [B, G] = w(null), [$, y] = w(null), [I, q] = w(null), Y = b(null), x = b([]), k = b(g.mode);
  k.current = g.mode;
  const [E, Q] = w({ width: 0, height: 0 }), N = b(null), V = j((e) => {
    var r;
    (r = N.current) == null || r.disconnect(), N.current = null, e && (N.current = new ResizeObserver(([c]) => {
      Q({ width: c.contentRect.width, height: c.contentRect.height });
    }), N.current.observe(e));
  }, []), A = E.width > 0 && E.width < K ? E.width / K : 1;
  R(() => {
    let e = !0, r;
    const c = async () => {
      try {
        const u = await t.get(`${f}/kirocrew/status`);
        if (!e || (Z(u), M(null), u.ready)) return;
      } catch (u) {
        if (!e) return;
        M(_(u));
      }
      r = window.setTimeout(c, ge);
    };
    return c(), () => {
      e = !1, window.clearTimeout(r);
    };
  }, [t, f]);
  const H = j(async (e) => {
    const { ticket: r } = await t.post(`${f}/kirocrew/ticket`, {});
    return `${o.origin}/kirocrew/enter?${new URLSearchParams({ ticket: r, next: e, theme: k.current })}`;
  }, [t, f, o.origin]), W = j(async (e) => {
    if (!o.origin && !d) return;
    const r = Date.now();
    if (x.current = x.current.filter((c) => r - c < fe), x.current.length >= ye) {
      y(a.loop);
      return;
    }
    if (x.current.push(r), d || !o.origin) {
      try {
        (k.current === "dark" || k.current === "light") && localStorage.setItem("af.theme", k.current);
      } catch {
      }
      y(null), G(`${O}${e}`);
      return;
    }
    try {
      await fetch(new URL("/api/health", o.origin), { mode: "no-cors", cache: "no-store" });
      const c = await H(e);
      y(null), G(c);
    } catch (c) {
      y(_(c));
    }
  }, [H, o.origin, d, O, a.loop]), m = (s == null ? void 0 : s.ready) === !0, D = b(W);
  D.current = W, R(() => {
    m && (o.origin || d) && D.current("/");
  }, [m, o.origin, d]);
  const J = b(p);
  J.current = p, R(() => {
    if (!C) return;
    const e = C, r = `${h.name}-`, c = (u) => {
      var X;
      if (u.origin !== e || u.source !== ((X = Y.current) == null ? void 0 : X.contentWindow)) return;
      const l = u.data;
      if (!(!l || typeof l != "object" || !("type" in l)))
        if (l.type === he) {
          const ne = "next" in l && typeof l.next == "string" && l.next.startsWith("/") ? l.next : "/";
          D.current(ne);
        } else l.type === ue && "key" in l && typeof l.key == "string" && l.key.startsWith(r) && me.test(l.key) && J.current({ slotKey: l.key });
    };
    return window.addEventListener("message", c), () => window.removeEventListener("message", c);
  }, [C, h.name]), R(() => {
    !m || o.origin || d || t.get(`${f}/runs`).then(q, (e) => y(_(e)));
  }, [m, o.origin, d, t, f]);
  const ee = async () => {
    if (d) {
      window.open(`${O}/`, "_blank", "noopener");
      return;
    }
    const e = window.open("about:blank", "_blank");
    e && (e.opener = null);
    try {
      const r = await H("/");
      e ? e.location.href = r : window.open(r, "_blank", "noopener");
    } catch (r) {
      e == null || e.close(), y(_(r));
    }
  }, P = /* @__PURE__ */ n(
    le,
    {
      title: "Agent Factory",
      subtitle: m && s ? a.subtitle[s.mode] : void 0,
      actions: /* @__PURE__ */ i("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
        m && s && /* @__PURE__ */ n(de, { variant: s.mode === "factory" ? "aim" : "muted", children: s.mode }),
        /* @__PURE__ */ n(z, { onClick: () => p({ agent: pe, message: a.operatorDraft, autoSend: !1 }), children: a.operator }),
        m && (o.origin || d) && /* @__PURE__ */ n(z, { onClick: () => void ee(), children: a.newTab })
      ] })
    }
  ), L = { flex: 1, minHeight: 0, display: "flex", flexDirection: "column", gap: 12, padding: "0 24px 24px" }, te = {
    margin: "6px 0 0",
    padding: "8px 10px",
    borderRadius: 6,
    background: "rgba(127,127,127,.14)",
    whiteSpace: "pre-wrap",
    wordBreak: "break-all",
    fontSize: 12
  };
  return !s || !s.ready ? /* @__PURE__ */ i(F, { children: [
    P,
    /* @__PURE__ */ n("div", { style: L, children: s ? /* @__PURE__ */ i(v, { children: [
      /* @__PURE__ */ n(S, { children: a.setup }),
      /* @__PURE__ */ n("p", { className: "text-sm", children: s.problem }),
      /* @__PURE__ */ n("ol", { style: { margin: "8px 0", paddingLeft: 20 }, children: (s.steps ?? []).map((e, r) => /* @__PURE__ */ i("li", { className: "text-sm", style: { marginTop: 6 }, children: [
        e.text,
        e.command && /* @__PURE__ */ n("pre", { style: te, children: e.command })
      ] }, r)) }),
      s.config_file && /* @__PURE__ */ n("p", { className: "text-sm text-muted", children: a.setupHint(s.config_file) })
    ] }) : /* @__PURE__ */ i(v, { children: [
      /* @__PURE__ */ n(S, { children: a.starting }),
      /* @__PURE__ */ n("p", { className: "text-sm text-muted", children: a.startingHint }),
      U && /* @__PURE__ */ n("p", { className: "text-sm text-muted", children: U })
    ] }) })
  ] }) : !o.origin && !d ? /* @__PURE__ */ i(F, { children: [
    P,
    /* @__PURE__ */ i("div", { style: L, children: [
      /* @__PURE__ */ i(v, { children: [
        /* @__PURE__ */ n(S, { children: a.remote }),
        /* @__PURE__ */ n("p", { className: "text-sm text-muted", children: a.remoteHint(o.reason) })
      ] }),
      I && I.length > 0 && /* @__PURE__ */ i(v, { children: [
        /* @__PURE__ */ n(S, { children: a.runs }),
        /* @__PURE__ */ n("table", { className: "text-sm", style: { width: "100%", borderCollapse: "collapse", marginTop: 8 }, children: /* @__PURE__ */ n("tbody", { children: I.slice(0, 20).map((e) => /* @__PURE__ */ i("tr", { children: [
          /* @__PURE__ */ i("td", { style: { padding: "4px 8px 4px 0" }, children: [
            e.name,
            e.kind === "simulation" ? " (sim)" : ""
          ] }),
          /* @__PURE__ */ n("td", { style: { padding: "4px 8px" }, children: e.status }),
          /* @__PURE__ */ i("td", { style: { padding: "4px 8px" }, children: [
            e.features_passed,
            "/",
            e.features_total
          ] }),
          /* @__PURE__ */ i("td", { style: { padding: "4px 0 4px 8px", textAlign: "right" }, children: [
            "$",
            e.cost_usd.toFixed(2)
          ] })
        ] }, e.id)) }) })
      ] }),
      $ && /* @__PURE__ */ n("p", { className: "text-sm text-muted", children: $ })
    ] })
  ] }) : /* @__PURE__ */ i(F, { children: [
    P,
    /* @__PURE__ */ i("div", { style: L, children: [
      $ && /* @__PURE__ */ i(v, { children: [
        /* @__PURE__ */ n(S, { children: a.frameError }),
        /* @__PURE__ */ n("p", { className: "text-sm text-muted", children: $ }),
        /* @__PURE__ */ n(z, { onClick: () => {
          x.current = [], W("/");
        }, children: a.retry })
      ] }),
      B && /* @__PURE__ */ n(
        "div",
        {
          ref: V,
          style: {
            flex: 1,
            minHeight: 0,
            position: "relative",
            overflow: "hidden",
            border: "1px solid rgba(127,127,127,.25)",
            borderRadius: 10
          },
          children: /* @__PURE__ */ n(
            "iframe",
            {
              ref: Y,
              src: B,
              title: "Agent Factory",
              allow: "clipboard-write",
              style: {
                position: "absolute",
                top: 0,
                left: 0,
                border: 0,
                ...A < 1 ? {
                  width: K,
                  height: E.height / A,
                  transform: `scale(${A})`,
                  transformOrigin: "0 0"
                } : { width: "100%", height: "100%" }
              }
            }
          )
        }
      )
    ] })
  ] });
}
export {
  Se as default
};
