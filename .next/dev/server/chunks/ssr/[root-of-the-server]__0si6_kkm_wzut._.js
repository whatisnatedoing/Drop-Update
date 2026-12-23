module.exports=[(()=>{"use strict";return["[project]/app/icon.svg.mjs { IMAGE => \"[project]/app/icon.svg (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$icon$2e$svg__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/app/icon.svg (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$icon$2e$svg__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 64,
    height: 64
};
}),"[project]/app/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Auth$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Auth.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DropUpdate$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/DropUpdate.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/date.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/redact.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/server.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/index.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
const dynamic = "force-dynamic"; // the list changes all the time, so never bake it in at build
async function Page() {
    const events = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStore"])().feed(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$server$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NOBODY"]).then((list)=>list.map(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$redact$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["lockEvent"])).catch((error)=>{
        console.error(error);
        return null;
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Auth$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuthProvider"], {
        config: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["authConfig"])(),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DropUpdate$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
            initialEvents: events,
            practice: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practice"],
            initialToday: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])()
        }, void 0, false, {
            fileName: "[project]/app/page.tsx",
            lineNumber: 20,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),"[project]/components/Auth.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const AuthProvider = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call AuthProvider() from the server but AuthProvider is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/Auth.tsx", "AuthProvider");
const useAuth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call useAuth() from the server but useAuth is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/Auth.tsx", "useAuth");
}),"[project]/components/Auth.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Auth$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/Auth.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Auth$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/components/DropUpdate.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/DropUpdate.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/DropUpdate.tsx", "default");
}),"[project]/components/DropUpdate.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DropUpdate$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/DropUpdate.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DropUpdate$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/lib/auth.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "authConfig",
    ()=>authConfig,
    "authMode",
    ()=>authMode,
    "currentUser",
    ()=>currentUser,
    "deleteAccount",
    ()=>deleteAccount,
    "isAdmin",
    ()=>isAdmin,
    "practiceSignIn",
    ()=>practiceSignIn,
    "practiceSignOut",
    ()=>practiceSignOut,
    "publishableKey",
    ()=>publishableKey,
    "requireAdmin",
    ()=>requireAdmin,
    "requireUser",
    ()=>requireUser,
    "setName",
    ()=>setName
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/index.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/memory-food.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/validate.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
const url = process.env.SUPABASE_URL;
const secret = process.env.SUPABASE_SECRET_KEY;
const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
const authMode = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practice"] ? "practice" : publishableKey ? "supabase" : "off";
const COOKIE = "du_user";
let admin;
const supabase = ()=>admin ??= (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(url, secret, {
        auth: {
            persistSession: false,
            autoRefreshToken: false
        }
    });
async function bearer() {
    const value = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["headers"])()).get("authorization");
    return value?.startsWith("Bearer ") ? value.slice(7).trim() : null;
}
const nameOf = (metadata)=>{
    const n = metadata?.display_name;
    return typeof n === "string" && n.trim() ? n.trim().slice(0, 30) : null;
};
/** Who is signed in, or null. The browser's word is never trusted: the token is checked with Supabase. */ async function identify() {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practice"]) {
        const id = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])()).get(COOKIE)?.value;
        const user = id && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUuid"])(id) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practiceUsers"])().get(id) : undefined;
        return user ? {
            id: user.id,
            name: user.name,
            email: "",
            verified: true
        } : null;
    }
    const token = await bearer();
    if (!token) return null;
    const { data, error } = await supabase().auth.getUser(token);
    if (error || !data.user) return null;
    return {
        id: data.user.id,
        name: nameOf(data.user.user_metadata),
        email: (data.user.email ?? "").toLowerCase(),
        verified: !!data.user.email_confirmed_at
    };
}
async function currentUser() {
    const who = await identify();
    return who && {
        id: who.id,
        name: who.name
    };
}
const adminEmails = (process.env.ADMIN_EMAILS ?? "").split(",").map((e)=>e.trim().toLowerCase()).filter(Boolean);
async function isAdmin() {
    const who = await identify();
    if (!who) return false;
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practice"]) return ("TURBOPACK compile-time value", "development") !== "production" || process.env.PRACTICE_ADMIN === "1";
    return who.verified && !!who.email && adminEmails.includes(who.email);
}
async function requireAdmin() {
    if (!await isAdmin()) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NotFound"]();
}
async function deleteAccount() {
    const me = await currentUser();
    if (!me) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuthError"]("Sign in first.", "signin");
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getStore"])().eraseUser(me.id);
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practice"]) {
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practiceUsers"])().delete(me.id);
        (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])()).delete(COOKIE);
        return;
    }
    const { error } = await supabase().auth.admin.deleteUser(me.id);
    if (error) throw new Error(`deleteUser: ${error.message}`);
}
const authConfig = ()=>({
        mode: authMode,
        url: authMode === "supabase" ? process.env.SUPABASE_URL : "",
        key: publishableKey ?? ""
    });
async function requireUser() {
    const me = await currentUser();
    if (!me) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuthError"]("Sign in first.", "signin");
    if (!me.name) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuthError"]("Choose the name people will see.", "name");
    return {
        id: me.id,
        name: me.name
    };
}
async function setName(value) {
    const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseName"])(value);
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practice"]) {
        const me = await currentUser();
        if (!me) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuthError"]("Sign in first.", "signin");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practiceUsers"])().set(me.id, {
            id: me.id,
            name
        });
        return;
    }
    const token = await bearer();
    const { data } = token ? await supabase().auth.getUser(token) : {
        data: {
            user: null
        }
    };
    if (!data.user) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuthError"]("Sign in first.", "signin");
    const { error } = await supabase().auth.admin.updateUserById(data.user.id, {
        user_metadata: {
            ...data.user.user_metadata,
            display_name: name
        }
    });
    if (error) throw new Error(`setName: ${error.message}`);
}
async function practiceSignIn(value) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practice"]) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Practice sign-in is off.");
    const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["parseName"])(value);
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])();
    const existing = jar.get(COOKIE)?.value;
    const id = existing && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUuid"])(existing) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practiceUsers"])().has(existing) ? existing : (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["practiceUsers"])().set(id, {
        id,
        name
    });
    jar.set(COOKIE, id, {
        httpOnly: true,
        sameSite: "lax",
        secure: ("TURBOPACK compile-time value", "development") === "production",
        maxAge: 60 * 60 * 24 * 30,
        path: "/"
    });
}
async function practiceSignOut() {
    (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["cookies"])()).delete(COOKIE);
}
}),"[project]/lib/constants.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ENTRY",
    ()=>ENTRY,
    "FOOD",
    ()=>FOOD,
    "STATES",
    ()=>STATES,
    "TYPES",
    ()=>TYPES,
    "TYPE_KEY",
    ()=>TYPE_KEY
]);
const STATES = [
    "Abia",
    "Adamawa",
    "Akwa Ibom",
    "Anambra",
    "Bauchi",
    "Bayelsa",
    "Benue",
    "Borno",
    "Cross River",
    "Delta",
    "Ebonyi",
    "Edo",
    "Ekiti",
    "Enugu",
    "FCT (Abuja)",
    "Gombe",
    "Imo",
    "Jigawa",
    "Kaduna",
    "Kano",
    "Katsina",
    "Kebbi",
    "Kogi",
    "Kwara",
    "Lagos",
    "Nasarawa",
    "Niger",
    "Ogun",
    "Ondo",
    "Osun",
    "Oyo",
    "Plateau",
    "Rivers",
    "Sokoto",
    "Taraba",
    "Yobe",
    "Zamfara"
];
const TYPES = [
    "Party",
    "Festival",
    "Concert",
    "Wedding",
    "Church / carol",
    "Food fair",
    "Giveaway",
    "Other"
];
const FOOD = {
    food: "Food available",
    drinks: "Drinks only",
    paid: "Food for sale"
};
const ENTRY = {
    free: "Free entry",
    ticket: "Ticket",
    invite: "Invite only"
};
const TYPE_KEY = {
    "Party": "party",
    "Festival": "festival",
    "Concert": "concert",
    "Wedding": "wedding",
    "Church / carol": "church",
    "Food fair": "foodfair",
    "Giveaway": "giveaway"
};
}),"[project]/lib/date.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addDays",
    ()=>addDays,
    "ago",
    ()=>ago,
    "calendarDay",
    ()=>calendarDay,
    "clock",
    ()=>clock,
    "dayMonth",
    ()=>dayMonth,
    "dayNumber",
    ()=>dayNumber,
    "daysBetween",
    ()=>daysBetween,
    "left",
    ()=>left,
    "monthShort",
    ()=>monthShort,
    "partyDay",
    ()=>partyDay,
    "weekdayName",
    ()=>weekdayName,
    "weekend",
    ()=>weekend
]);
// Dates are plain YYYY-MM-DD strings. Names are written out here so the server
// and the browser always render the same text.
const DAYS = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];
const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];
const partyDay = (t = Date.now())=>new Date(t - 4 * 3600e3).toISOString().slice(0, 10);
const calendarDay = (t = Date.now())=>new Date(t + 3600e3).toISOString().slice(0, 10);
const addDays = (d, n)=>new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
const daysBetween = (a, b)=>(Date.parse(b) - Date.parse(a)) / 864e5;
function weekend(today) {
    const dow = new Date(today).getUTCDay();
    if (dow === 0) return [
        today,
        today
    ];
    return [
        dow >= 5 ? today : addDays(today, 5 - dow),
        addDays(today, 7 - dow)
    ];
}
const weekdayName = (d)=>DAYS[new Date(d).getUTCDay()];
const dayNumber = (d)=>String(new Date(d).getUTCDate());
const monthShort = (d)=>MONTHS[new Date(d).getUTCMonth()].slice(0, 3);
const dayMonth = (d)=>`${new Date(d).getUTCDate()} ${MONTHS[new Date(d).getUTCMonth()]}`;
function clock(t) {
    if (!t) return "";
    const [h, m] = t.split(":").map(Number);
    return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""}${h < 12 ? "am" : "pm"}`;
}
function ago(iso) {
    const m = Math.max(0, Math.round((Date.now() - Date.parse(iso)) / 60000));
    if (m < 1) return "now";
    if (m < 60) return `${m}m ago`;
    const h = Math.floor(m / 60);
    return h < 24 ? `${h}h ago` : `${Math.floor(h / 24)}d ago`;
}
function left(iso) {
    const m = Math.round((Date.parse(iso) - Date.now()) / 60000);
    if (m <= 0) return "Ending";
    if (m < 60) return `${m}m left`;
    const h = Math.floor(m / 60);
    return m % 60 ? `${h}h ${m % 60}m left` : `${h}h left`;
}
}),"[project]/lib/errors.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


/** An error whose message is safe to show to the person using the app. */ __turbopack_context__.s([
    "AuthError",
    ()=>AuthError,
    "NotFound",
    ()=>NotFound,
    "UserError",
    ()=>UserError
]);
class UserError extends Error {
}
class AuthError extends UserError {
    code;
    constructor(message, code){
        super(message), this.code = code;
    }
}
class NotFound extends Error {
}
}),"[project]/lib/redact.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "lockEvent",
    ()=>lockEvent,
    "lockOffer",
    ()=>lockOffer
]);
const lockEvent = (e)=>({
        ...e,
        place: "",
        link: "",
        note: "",
        owner_name: "",
        photos: [],
        my_vote: null,
        my_r: [],
        mine: false,
        locked: true
    });
const lockOffer = (o)=>({
        ...o,
        note: "",
        owner_name: "",
        place: "",
        my_ping: null,
        pings: [],
        mine: false,
        locked: true
    });
}),"[project]/lib/server.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "NOBODY",
    ()=>NOBODY,
    "checkId",
    ()=>checkId,
    "handle",
    ()=>handle,
    "housekeeping",
    ()=>housekeeping
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/validate.ts [app-rsc] (ecmascript)");
;
;
;
const NOBODY = "00000000-0000-0000-0000-000000000000";
function checkId(id) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isUuid"])(id)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("That update does not exist.");
    return id;
}
async function handle(work) {
    try {
        return Response.json(await work() ?? {
            ok: true
        });
    } catch (error) {
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["NotFound"]) return Response.json({
            error: "Not found"
        }, {
            status: 404
        });
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["AuthError"]) return Response.json({
            error: error.message,
            code: error.code
        }, {
            status: 401
        });
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]) return Response.json({
            error: error.message
        }, {
            status: 400
        });
        console.error(error);
        return Response.json({
            error: "Server no respond well. Try again."
        }, {
            status: 500
        });
    }
}
let lastPurge = 0;
async function housekeeping() {
    if (Date.now() - lastPurge < 600e3) return;
    lastPurge = Date.now();
    const { getStore } = await __turbopack_context__.A("[project]/lib/store/index.ts [app-rsc] (ecmascript, async loader)");
    await getStore().purge().catch((e)=>console.error("purge failed", e));
}
}),"[project]/lib/store/index.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getStore",
    ()=>getStore,
    "practice",
    ()=>practice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/memory.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$supabase$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/supabase.ts [app-rsc] (ecmascript)");
;
;
;
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
const practice = !(url && key);
let store;
const getStore = ()=>store ??= url && key ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$supabase$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["supabaseStore"])(url, key) : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memoryStore"];
}),"[project]/lib/store/memory-food.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Practice mode for food sharing. Same rules as the food section of supabase/setup.sql.
__turbopack_context__.s([
    "adminRemoveOffer",
    ()=>adminRemoveOffer,
    "chatAdmin",
    ()=>chatAdmin,
    "clearOfferReports",
    ()=>clearOfferReports,
    "eraseFood",
    ()=>eraseFood,
    "foodWorld",
    ()=>foodWorld,
    "memoryFood",
    ()=>memoryFood,
    "notify",
    ()=>notify,
    "notifyOnce",
    ()=>notifyOnce,
    "practiceUsers",
    ()=>practiceUsers,
    "purgeFood",
    ()=>purgeFood
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-rsc] (ecmascript)");
;
;
;
const holder = globalThis;
const foodWorld = ()=>holder.dropFood ??= {
        offers: [],
        pings: [],
        notes: [],
        users: new Map(),
        msgs: []
    };
const practiceUsers = ()=>foodWorld().users;
const HOUR = 3600e3;
const live = (o)=>o.status === "open" && o.expires > Date.now();
const notify = (user, text, ref, kind = "offer")=>foodWorld().notes.push({
        id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
        user,
        text,
        offer_id: ref,
        kind,
        read: false,
        created_at: new Date().toISOString()
    });
const notifyOnce = (user, text, ref, kind, windowMs)=>{
    const since = Date.now() - windowMs;
    if (!foodWorld().notes.some((n)=>n.user === user && n.text === text && n.offer_id === ref && Date.parse(n.created_at) > since)) notify(user, text, ref, kind);
};
const offerOf = (id)=>{
    const o = foodWorld().offers.find((x)=>x.id === id);
    if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("That one has finished.");
    return o;
};
function adminRemoveOffer(id) {
    const w = foodWorld();
    const o = w.offers.find((x)=>x.id === id);
    if (!o) return;
    notify(o.owner, `${o.what} was removed by the Drop Update team.`, id);
    w.offers = w.offers.filter((x)=>x.id !== id);
    const gone = new Set(w.pings.filter((x)=>x.offer === id).map((x)=>x.id));
    w.pings = w.pings.filter((x)=>x.offer !== id);
    w.msgs = w.msgs.filter((m)=>!gone.has(m.ping));
}
const clearOfferReports = (id)=>foodWorld().offers.find((x)=>x.id === id)?.reports.clear();
function eraseFood(user) {
    const w = foodWorld();
    const mine = new Set(w.offers.filter((o)=>o.owner === user).map((o)=>o.id));
    w.offers = w.offers.filter((o)=>o.owner !== user);
    w.pings = w.pings.filter((g)=>g.from !== user && !mine.has(g.offer));
    w.msgs = w.msgs.filter((m)=>m.from !== user && w.pings.some((g)=>g.id === m.ping));
    w.notes = w.notes.filter((n)=>n.user !== user);
    for (const o of w.offers)o.reports.delete(user);
    w.users.delete(user);
}
function purgeFood() {
    const w = foodWorld();
    w.offers = w.offers.filter((o)=>o.expires > Date.now() - 24 * HOUR);
    const ids = new Set(w.offers.map((o)=>o.id));
    w.pings = w.pings.filter((g)=>ids.has(g.offer));
    w.msgs = w.msgs.filter((m)=>w.pings.some((g)=>g.id === m.ping));
    w.notes = w.notes.filter((n)=>Date.parse(n.created_at) > Date.now() - 14 * 24 * HOUR);
}
/** The chat a person may use: they must be the poster or the requester, and the request approved. */ function chatOf(user, pingId) {
    const w = foodWorld();
    const g = w.pings.find((x)=>x.id === pingId);
    if (!g) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("That chat is gone.");
    const o = w.offers.find((x)=>x.id === g.offer);
    if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("That chat is gone.");
    if (![
        o.owner,
        g.from
    ].includes(user) || g.status !== "approved") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("That chat is not open to you.");
    return {
        w,
        g,
        o
    };
}
const chatAdmin = {
    reported: ()=>foodWorld().pings.filter((g)=>g.chatReported).map((g)=>({
                g,
                o: foodWorld().offers.find((x)=>x.id === g.offer)
            })).filter((x)=>x.o),
    count: (pingId)=>foodWorld().msgs.filter((m)=>m.ping === pingId).length,
    clear: (pingId)=>{
        const g = foodWorld().pings.find((x)=>x.id === pingId);
        if (g) g.chatReported = false;
    },
    read: (pingId)=>foodWorld().msgs.filter((m)=>m.ping === pingId).map((m)=>({
                id: m.id,
                name: m.name,
                body: m.body,
                created_at: new Date(m.at).toISOString()
            }))
};
const memoryFood = {
    async chat (user, pingId) {
        const { w, g, o } = chatOf(user, pingId);
        return {
            what: o.what,
            other: user === o.owner ? g.name : o.owner_name,
            reported: !!g.chatReported,
            open: o.expires > Date.now() - 2 * HOUR,
            messages: w.msgs.filter((m)=>m.ping === pingId).slice(-200).map((m)=>({
                    id: m.id,
                    mine: m.from === user,
                    name: m.name,
                    body: m.body,
                    created_at: new Date(m.at).toISOString()
                }))
        };
    },
    async sendChat (who, pingId, raw) {
        const { w, g, o } = chatOf(who.id, pingId);
        if (o.expires <= Date.now() - 2 * HOUR) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("This chat has closed.");
        const body = raw.trim();
        if (body.length < 1 || body.length > 500) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Write a message of up to 500 letters.");
        if (w.msgs.filter((m)=>m.from === who.id && m.at > Date.now() - 60e3).length >= 20) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Slow down a little.");
        if (w.msgs.filter((m)=>m.ping === pingId).length >= 300) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("This chat is full.");
        w.msgs.push({
            id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
            ping: pingId,
            from: who.id,
            name: who.name,
            body,
            at: Date.now()
        });
        const other = who.id === o.owner ? g.from : o.owner;
        const text = `${who.name}: ${body.slice(0, 80)}`;
        const live = w.notes.find((n)=>n.user === other && n.kind === "chat" && n.offer_id === pingId && !n.read);
        if (live) Object.assign(live, {
            text,
            created_at: new Date().toISOString()
        });
        else notify(other, text, pingId, "chat");
    },
    async reportChat (user, pingId) {
        chatOf(user, pingId).g.chatReported = true;
    },
    async food (user) {
        const w = foodWorld();
        return w.offers.filter((o)=>live(o) && o.reports.size < 3 && !o.reports.has(user)).sort((a, b)=>b.at - a.at).map((o)=>{
            const mine = o.owner === user;
            const mineP = w.pings.find((g)=>g.offer === o.id && g.from === user && g.status !== "cancelled");
            return {
                id: o.id,
                kind: o.kind,
                what: o.what,
                note: o.note,
                state: o.state,
                area: o.area,
                owner_name: o.owner_name,
                created_at: new Date(o.at).toISOString(),
                expires_at: new Date(o.expires).toISOString(),
                mine,
                place: mine ? o.place : "",
                my_ping: mineP ? {
                    id: mineP.id,
                    status: mineP.status,
                    place: mineP.place
                } : null,
                pings: mine ? w.pings.filter((g)=>g.offer === o.id && g.status !== "cancelled").sort((a, b)=>a.at - b.at).map((g)=>({
                        id: g.id,
                        from_name: g.name,
                        message: g.message,
                        place: g.place,
                        status: g.status,
                        created_at: new Date(g.at).toISOString()
                    })) : []
            };
        });
    },
    async addOffer ({ hours, ...o }, who) {
        const w = foodWorld();
        w.offers = w.offers.filter((x)=>x.expires > Date.now() - 24 * HOUR);
        const mine = w.offers.filter((x)=>x.owner === who.id);
        if (mine.filter((x)=>x.at > Date.now() - HOUR).length >= 5) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("You have posted a lot. Try again in an hour.");
        if (mine.filter(live).length >= 3) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("You get 3 posts running. Close one first.");
        w.offers.push({
            ...o,
            id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
            owner: who.id,
            owner_name: who.name,
            status: "open",
            at: Date.now(),
            expires: Date.now() + hours * HOUR,
            reports: new Set()
        });
    },
    async ping (offerId, who, message, place) {
        const w = foodWorld();
        const o = w.offers.find((x)=>x.id === offerId && live(x));
        if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("That one has finished.");
        if (o.owner === who.id) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("This is your own post.");
        if (o.kind === "need" && place.trim().length < 3) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Add the pickup spot.");
        if (w.pings.filter((g)=>g.from === who.id && g.at > Date.now() - HOUR).length >= 20) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("You have asked a lot. Try again in an hour.");
        const spot = o.kind === "need" ? place.trim() : "";
        const g = w.pings.find((x)=>x.offer === offerId && x.from === who.id);
        if (g) {
            if (g.status === "pending" || g.status === "approved") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("You already asked for this one.");
            if (g.status === "declined") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("This one did not work out.");
            Object.assign(g, {
                status: "pending",
                name: who.name,
                message,
                place: spot,
                at: Date.now()
            });
        } else {
            w.pings.push({
                id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
                offer: offerId,
                from: who.id,
                name: who.name,
                message,
                place: spot,
                status: "pending",
                at: Date.now()
            });
        }
        notify(o.owner, o.kind === "have" ? `${who.name} wants to collect your ${o.what}` : `${who.name} has ${o.what} for you`, o.id);
    },
    async answer (pingId, user, approve, place) {
        const g = foodWorld().pings.find((x)=>x.id === pingId);
        if (!g) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("That request is gone.");
        const o = offerOf(g.offer);
        if (o.owner !== user) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Only the person who posted can answer.");
        if (g.status !== "pending") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("You already answered this one.");
        if (o.status !== "open") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("That one has finished.");
        if (approve) {
            const spot = o.kind === "have" ? place.trim() || o.place.trim() : g.place;
            if (spot.length < 3) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Add the pickup spot.");
            Object.assign(g, {
                status: "approved",
                place: spot
            });
            notify(g.from, o.kind === "have" ? `${o.owner_name} approved you for ${o.what}. Your pickup spot is ready.` : `${o.owner_name} accepted your offer of ${o.what}. They will come to your spot.`, o.id);
        } else {
            g.status = "declined";
            notify(g.from, o.kind === "have" ? `${o.owner_name} cannot do ${o.what} this time.` : `${o.owner_name} did not take your offer of ${o.what}.`, o.id);
        }
    },
    async cancelPing (pingId, user) {
        const g = foodWorld().pings.find((x)=>x.id === pingId && x.from === user && (x.status === "pending" || x.status === "approved"));
        if (!g) return;
        g.status = "cancelled";
        const o = offerOf(g.offer);
        notify(o.owner, o.kind === "have" ? `${g.name} cancelled their request for ${o.what}.` : `${g.name} withdrew their offer of ${o.what}.`, o.id);
    },
    async closeOffer (id, user) {
        const w = foodWorld();
        const o = w.offers.find((x)=>x.id === id && x.owner === user && x.status === "open");
        if (!o) return;
        o.status = "closed";
        for (const g of w.pings.filter((x)=>x.offer === id && (x.status === "pending" || x.status === "approved")))notify(g.from, `${o.what} is finished.`, id);
    },
    async removeOffer (id, user) {
        const w = foodWorld();
        const o = w.offers.find((x)=>x.id === id && x.owner === user);
        if (!o) return;
        if (o.status === "open") for (const g of w.pings.filter((x)=>x.offer === id && (x.status === "pending" || x.status === "approved")))notify(g.from, `${o.what} is finished.`, id);
        w.offers = w.offers.filter((x)=>x.id !== id);
        w.pings = w.pings.filter((x)=>x.offer !== id);
    },
    async reportOffer (id, user) {
        foodWorld().offers.find((x)=>x.id === id)?.reports.add(user);
    },
    async notices (user) {
        const w = foodWorld();
        w.notes = w.notes.filter((n)=>!(n.user === user && Date.parse(n.created_at) < Date.now() - 14 * 24 * HOUR));
        const mine = w.notes.filter((n)=>n.user === user).sort((a, b)=>b.created_at.localeCompare(a.created_at));
        return {
            unread: mine.filter((n)=>!n.read).length,
            items: mine.slice(0, 30).map(({ user: _u, ...n })=>n)
        };
    },
    async markRead (user) {
        for (const n of foodWorld().notes)if (n.user === user) n.read = true;
    }
};
}),"[project]/lib/store/memory.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


// Practice mode: everything lives in the server's memory and is lost on restart.
// It follows the same rules as supabase/setup.sql, so you can develop without a database.
__turbopack_context__.s([
    "memoryStore",
    ()=>memoryStore,
    "readPracticePhoto",
    ()=>readPracticePhoto
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/date.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/memory-food.ts [app-rsc] (ecmascript)");
;
;
;
;
;
// Kept on globalThis so editing code in `next dev` does not wipe it.
const holder = globalThis;
const events = ()=>holder.dropUpdate ??= [];
const onToday = (e)=>e.starts <= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])() && e.ends >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])();
const find = (id)=>{
    const e = events().find((x)=>x.id === id);
    if (!e) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("That update is gone.");
    return e;
};
const mustBeOn = (id)=>{
    const e = find(id);
    if (!onToday(e)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("This one is not on today.");
    return e;
};
const lastHour = (items, device)=>items.filter((x)=>x.device === device && x.at > Date.now() - 3600e3).length;
const readPracticePhoto = (photoId)=>events().flatMap((e)=>e.photos).find((p)=>p.id === photoId)?.bytes;
const memoryStore = {
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["memoryFood"],
    async feed (device) {
        return events().filter((e)=>e.ends >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])() && e.reports.size < 3 && !e.reports.has(device)).sort((a, b)=>a.starts.localeCompare(b.starts) || b.at - a.at).map(({ device: owner, at: _at, votes, reactions, reports: _reports, photos, ...e })=>{
            const todays = [
                ...votes.values()
            ].filter((v)=>v.day === (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])());
            const mine = votes.get(device);
            const r = {};
            for (const set of reactions.values())for (const k of set)r[k] = (r[k] ?? 0) + 1;
            return {
                ...e,
                mine: owner === device,
                dey: todays.filter((v)=>v.kind === "dey").length,
                don: todays.filter((v)=>v.kind === "don").length,
                my_vote: mine?.day === (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])() ? mine.kind : null,
                r,
                my_r: [
                    ...reactions.get(device) ?? []
                ],
                photos: photos.filter((p)=>p.reports.size < 2 && !p.reports.has(device)).map((p)=>({
                        id: p.id,
                        url: `/api/photos/${p.id}`,
                        mine: p.device === device
                    }))
            };
        });
    },
    async add (event, who) {
        if (lastHour(events(), who.id) >= 5) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("You have posted a lot. Try again in an hour.");
        events().push({
            ...event,
            id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
            device: who.id,
            owner_name: who.name,
            at: Date.now(),
            votes: new Map(),
            reactions: new Map(),
            reports: new Set(),
            photos: []
        });
    },
    async vote (id, device, kind) {
        mustBeOn(id).votes.set(device, {
            kind,
            day: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])()
        });
    },
    async react (id, who, kind) {
        const e = kind === "go" ? find(id) : mustBeOn(id);
        const set = e.reactions.get(who.id) ?? new Set();
        if (!set.delete(kind)) {
            set.add(kind);
            if (kind === "go" && e.device !== who.id) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOnce"])(e.device, `${who.name} is going to ${e.title}`, e.id, "event", 24 * 3600e3);
        }
        e.reactions.set(who.id, set);
    },
    async report (id, device) {
        find(id).reports.add(device);
    },
    async remove (id, device) {
        holder.dropUpdate = events().filter((e)=>!(e.id === id && e.device === device));
    },
    async addPhoto (id, who, bytes) {
        const e = mustBeOn(id);
        const all = events().flatMap((x)=>x.photos);
        if (lastHour(all, who.id) >= 10) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("You have posted a lot of photos. Try again in an hour.");
        if (all.length >= 100) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Practice mode is full. Delete some photos.");
        e.photos.unshift({
            id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
            device: who.id,
            at: Date.now(),
            bytes,
            reports: new Set()
        });
        if (e.device !== who.id) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notifyOnce"])(e.device, `${who.name} added a photo to ${e.title}`, e.id, "event", 3600e3);
    },
    async reportPhoto (photoId, device) {
        events().flatMap((e)=>e.photos).find((p)=>p.id === photoId)?.reports.add(device);
    },
    async removePhoto (photoId, device) {
        for (const e of events())e.photos = e.photos.filter((p)=>!(p.id === photoId && p.device === device));
    },
    async overview () {
        const w = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["foodWorld"])();
        const all = events();
        const iso = (t)=>new Date(t).toISOString();
        const people = new Map();
        const touch = (id, name, kind, at)=>{
            const p = people.get(id) ?? {
                name,
                posts: 0,
                requests: 0,
                last: 0
            };
            p[kind]++;
            if (at >= p.last) {
                p.last = at;
                p.name = name;
            }
            people.set(id, p);
        };
        for (const e of all)touch(e.device, e.owner_name, "posts", e.at);
        for (const o of w.offers)touch(o.owner, o.owner_name, "posts", o.at);
        for (const g of w.pings)touch(g.from, g.name, "requests", g.at);
        const everyone = new Set([
            ...all.map((e)=>e.device),
            ...all.flatMap((e)=>[
                    ...e.votes.keys(),
                    ...e.reactions.keys(),
                    ...e.photos.map((p)=>p.device)
                ]),
            ...w.offers.map((o)=>o.owner),
            ...w.pings.map((g)=>g.from)
        ]);
        const pings = w.pings.filter((g)=>g.status !== "cancelled");
        const going = (e)=>[
                ...e.reactions.values()
            ].filter((r)=>r.has("go")).length;
        return {
            totals: {
                events: all.length,
                events_live: all.filter(onToday).length,
                offers: w.offers.length,
                offers_open: w.offers.filter((o)=>o.status === "open" && o.expires > Date.now()).length,
                pings: pings.length,
                approved: w.pings.filter((g)=>g.status === "approved").length,
                photos: all.reduce((n, e)=>n + e.photos.length, 0),
                people: everyone.size
            },
            connections: w.pings.slice().sort((a, b)=>b.at - a.at).slice(0, 100).flatMap((g)=>{
                const o = w.offers.find((x)=>x.id === g.offer);
                return o ? [
                    {
                        id: g.id,
                        what: o.what,
                        kind: o.kind,
                        state: o.state,
                        area: o.area,
                        poster: o.owner_name,
                        requester: g.name,
                        status: g.status,
                        message: g.message,
                        messages: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["chatAdmin"].count(g.id),
                        created_at: iso(g.at)
                    }
                ] : [];
            }),
            reported_chats: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["chatAdmin"].reported().map(({ g, o })=>({
                    id: g.id,
                    what: o.what,
                    poster: o.owner_name,
                    requester: g.name,
                    messages: __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["chatAdmin"].count(g.id)
                })),
            reported_events: all.filter((e)=>e.reports.size).map((e)=>({
                    id: e.id,
                    title: e.title,
                    owner: e.owner_name,
                    state: e.state,
                    reports: e.reports.size,
                    hidden: e.reports.size >= 3
                })).sort((a, b)=>b.reports - a.reports),
            reported_offers: w.offers.filter((o)=>o.reports.size).map((o)=>({
                    id: o.id,
                    title: o.what,
                    owner: o.owner_name,
                    state: o.state,
                    reports: o.reports.size,
                    hidden: o.reports.size >= 3
                })).sort((a, b)=>b.reports - a.reports),
            reported_photos: all.flatMap((e)=>e.photos.filter((p)=>p.reports.size).map((p)=>({
                        id: p.id,
                        url: `/api/photos/${p.id}`,
                        title: e.title,
                        reports: p.reports.size,
                        hidden: p.reports.size >= 2
                    }))).sort((a, b)=>b.reports - a.reports),
            events: all.slice().sort((a, b)=>b.at - a.at).slice(0, 50).map((e)=>({
                    id: e.id,
                    title: e.title,
                    owner: e.owner_name,
                    state: e.state,
                    area: e.area,
                    starts: e.starts,
                    ends: e.ends,
                    going: going(e),
                    photos: e.photos.length,
                    reports: e.reports.size,
                    created_at: iso(e.at)
                })),
            offers: w.offers.slice().sort((a, b)=>b.at - a.at).slice(0, 50).map((o)=>({
                    id: o.id,
                    kind: o.kind,
                    what: o.what,
                    owner: o.owner_name,
                    state: o.state,
                    area: o.area,
                    status: o.status,
                    expires_at: iso(o.expires),
                    pings: w.pings.filter((g)=>g.offer === o.id && g.status !== "cancelled").length,
                    reports: o.reports.size,
                    created_at: iso(o.at)
                })),
            people: [
                ...people.values()
            ].sort((a, b)=>b.last - a.last).slice(0, 100).map((p)=>({
                    name: p.name,
                    posts: p.posts,
                    requests: p.requests,
                    last: iso(p.last)
                }))
        };
    },
    async adminRemove (kind, id) {
        if (kind === "event") {
            const e = events().find((x)=>x.id === id);
            if (e) (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notify"])(e.device, `${e.title} was removed by the Drop Update team.`, id, "event");
            holder.dropUpdate = events().filter((x)=>x.id !== id);
        } else if (kind === "photo") {
            for (const e of events())e.photos = e.photos.filter((p)=>p.id !== id);
        } else (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminRemoveOffer"])(id);
    },
    async adminChat (pingId) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["chatAdmin"].read(pingId);
    },
    async adminClear (kind, id) {
        if (kind === "event") find(id).reports.clear();
        else if (kind === "chat") __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["chatAdmin"].clear(id);
        else if (kind === "photo") events().flatMap((e)=>e.photos).find((p)=>p.id === id)?.reports.clear();
        else (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["clearOfferReports"])(id);
    },
    async eraseUser (user) {
        holder.dropUpdate = events().filter((e)=>e.device !== user);
        for (const e of events()){
            e.votes.delete(user);
            e.reactions.delete(user);
            e.reports.delete(user);
            e.photos = e.photos.filter((p)=>p.device !== user);
            for (const p of e.photos)p.reports.delete(user);
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["eraseFood"])(user);
    },
    async purge () {
        holder.dropUpdate = events().filter((e)=>e.ends >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addDays"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])(), -30));
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["purgeFood"])();
    }
};
}),"[project]/lib/store/supabase.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "supabaseStore",
    ()=>supabaseStore
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-rsc] (ecmascript)");
;
;
;
;
function supabaseStore(url, secretKey) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(url, secretKey, {
        auth: {
            persistSession: false,
            autoRefreshToken: false
        }
    });
    const bucket = db.storage.from("photos");
    async function rpc(name, args) {
        const { data, error } = await db.rpc(name, args);
        // P0001 is "raise exception" in setup.sql, written for people to read.
        if (error) throw error.code === "P0001" ? new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"](error.message) : new Error(`${name}: ${error.message}`);
        return data;
    }
    async function erase(files) {
        if (!files?.length) return;
        const { error } = await bucket.remove(files);
        if (error) console.error("Could not erase photo files", files, error.message);
    }
    return {
        async feed (device) {
            const rows = await rpc("feed", {
                p_device: device
            }) ?? [];
            return rows.map((row)=>({
                    ...row,
                    photos: row.photos.map((p)=>({
                            id: p.id,
                            mine: p.mine,
                            url: bucket.getPublicUrl(p.file).data.publicUrl
                        }))
                }));
        },
        add: async (event, who)=>void await rpc("add_update", {
                p: event,
                p_device: who.id,
                p_name: who.name
            }),
        vote: async (id, device, kind)=>void await rpc("vote", {
                p_id: id,
                p_device: device,
                p_kind: kind
            }),
        react: async (id, who, kind)=>void await rpc("react", {
                p_id: id,
                p_device: who.id,
                p_kind: kind,
                p_name: who.name
            }),
        report: async (id, device)=>void await rpc("report", {
                p_id: id,
                p_device: device
            }),
        remove: async (id, device)=>erase(await rpc("remove_update", {
                p_id: id,
                p_device: device
            })),
        async addPhoto (id, who, bytes) {
            const file = `${(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])()}.jpg`;
            const { error } = await bucket.upload(file, bytes, {
                contentType: "image/jpeg"
            });
            if (error) throw new Error(`upload: ${error.message}`);
            try {
                await rpc("add_photo", {
                    p_id: id,
                    p_device: who.id,
                    p_file: file,
                    p_name: who.name
                });
            } catch (e) {
                await erase([
                    file
                ]); // do not leave a picture nobody can see
                throw e;
            }
        },
        reportPhoto: async (photoId, device)=>void await rpc("report_photo", {
                p_photo: photoId,
                p_device: device
            }),
        removePhoto: async (photoId, device)=>erase(await rpc("remove_photo", {
                p_photo: photoId,
                p_device: device
            })),
        food: async (user)=>await rpc("food_feed", {
                p_user: user
            }) ?? [],
        addOffer: async (offer, who)=>void await rpc("add_offer", {
                p: offer,
                p_user: who.id,
                p_name: who.name
            }),
        ping: async (offerId, who, message, place)=>void await rpc("ping_offer", {
                p_offer: offerId,
                p_user: who.id,
                p_name: who.name,
                p_message: message,
                p_place: place
            }),
        answer: async (pingId, user, approve, place)=>void await rpc("answer_ping", {
                p_ping: pingId,
                p_user: user,
                p_approve: approve,
                p_place: place
            }),
        cancelPing: async (pingId, user)=>void await rpc("cancel_ping", {
                p_ping: pingId,
                p_user: user
            }),
        closeOffer: async (id, user)=>void await rpc("close_offer", {
                p_id: id,
                p_user: user
            }),
        removeOffer: async (id, user)=>void await rpc("remove_offer", {
                p_id: id,
                p_user: user
            }),
        reportOffer: async (id, user)=>void await rpc("report_offer", {
                p_id: id,
                p_user: user
            }),
        notices: async (user)=>await rpc("notices", {
                p_user: user
            }),
        markRead: async (user)=>void await rpc("mark_notices_read", {
                p_user: user
            }),
        chat: (user, pingId)=>rpc("chat_get", {
                p_user: user,
                p_ping: pingId
            }),
        sendChat: async (who, pingId, body)=>void await rpc("chat_send", {
                p_user: who.id,
                p_ping: pingId,
                p_name: who.name,
                p_body: body
            }),
        reportChat: async (user, pingId)=>void await rpc("chat_report", {
                p_user: user,
                p_ping: pingId
            }),
        adminChat: async (pingId)=>(await rpc("admin_chat", {
                p_ping: pingId
            })).messages,
        async overview () {
            const o = await rpc("admin_overview", {});
            return {
                ...o,
                reported_photos: o.reported_photos.map(({ file, ...p })=>({
                        ...p,
                        url: bucket.getPublicUrl(file).data.publicUrl
                    }))
            };
        },
        async adminRemove (kind, id) {
            if (kind === "event") await erase(await rpc("admin_remove_update", {
                p_id: id
            }));
            else if (kind === "photo") await erase(await rpc("admin_remove_photo", {
                p_id: id
            }));
            else await rpc("admin_remove_offer", {
                p_id: id
            });
        },
        adminClear: async (kind, id)=>void await rpc("admin_clear_reports", {
                p_kind: kind,
                p_id: id
            }),
        eraseUser: async (user)=>erase(await rpc("erase_user", {
                p_user: user
            })),
        purge: async ()=>erase(await rpc("purge_old", {}))
    };
}
}),"[project]/lib/validate.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "isUuid",
    ()=>isUuid,
    "parseMessage",
    ()=>parseMessage,
    "parseName",
    ()=>parseName,
    "parseNewEvent",
    ()=>parseNewEvent,
    "parseNewOffer",
    ()=>parseNewOffer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constants.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/date.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-rsc] (ecmascript)");
;
;
;
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const isDate = (s)=>DATE.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
const isUuid = (s)=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);
function parseNewEvent(body) {
    const o = body ?? {};
    const text = (key, max, min = 0)=>{
        const v = typeof o[key] === "string" ? o[key].trim() : "";
        if (v.length < min || v.length > max) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"](`Check the ${key.replace("_", " ")}.`);
        return v;
    };
    const e = {
        title: text("title", 80, 3),
        type: text("type", 30, 1),
        state: text("state", 30, 1),
        area: text("area", 80),
        place: text("place", 300, 3),
        link: text("link", 500),
        starts: text("starts", 10, 10),
        ends: text("ends", 10, 10),
        start_time: text("start_time", 5),
        food: text("food", 10, 1),
        entry: text("entry", 10, 1),
        note: text("note", 280)
    };
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["TYPES"].includes(e.type)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Choose the kind of event.");
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["STATES"].includes(e.state)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Choose a state.");
    if (!Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["FOOD"], e.food) || !Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ENTRY"], e.entry)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Choose the food and entry.");
    if (e.link && !e.link.startsWith("https://")) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("The link must start with https://");
    if (e.start_time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(e.start_time)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Check the time.");
    if (!isDate(e.starts) || !isDate(e.ends)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Check the date.");
    if (e.ends < e.starts) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("The end date is before the start date.");
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["daysBetween"])(e.starts, e.ends) > 31) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("One update can cover 31 days at most.");
    if (e.ends < (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])() || e.starts > (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["addDays"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["partyDay"])(), 90)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Check the date.");
    return e;
}
const clean = (value)=>typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
function parseName(value) {
    const name = clean(value);
    if (name.length < 2 || name.length > 30) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Use a name between 2 and 30 letters.");
    return name;
}
function parseNewOffer(body) {
    const o = body ?? {};
    const text = (key, label, max, min = 0)=>{
        const v = typeof o[key] === "string" ? o[key].trim() : "";
        if (v.length < min || v.length > max) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"](`Check the ${label}.`);
        return v;
    };
    const kind = text("kind", "kind", 4, 1);
    if (kind !== "have" && kind !== "need") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Choose what you want to do.");
    const state = text("state", "state", 30, 1);
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["STATES"].includes(state)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Choose a state.");
    const hours = Number(o.hours);
    if (![
        1,
        3,
        6,
        12,
        24
    ].includes(hours)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"]("Choose how long it will last.");
    return {
        kind,
        what: text("what", "food", 60, 2),
        note: text("note", "note", 200),
        state,
        area: text("area", "area", 80, 2),
        place: text("place", "pickup spot", 300),
        hours: hours
    };
}
function parseMessage(value, label, max, min = 0) {
    const v = typeof value === "string" ? value.trim() : "";
    if (v.length < min || v.length > max) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["UserError"](`Check the ${label}.`);
    return v;
}
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:crypto [external] (node:crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),"[project]/app/icon.svg (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/icon.2bnl6kywpvtpc.svg" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),"[project]/app/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0si6_kkm_wzut._.js.map