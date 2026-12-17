module.exports=[(()=>{"use strict";return["[project]/app/api/food/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/server.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/index.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/validate.ts [app-route] (ecmascript)");
;
;
;
;
const NOBODY = "00000000-0000-0000-0000-000000000000";
const GET = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["handle"])(async ()=>({
            offers: await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStore"])().food((await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["currentUser"])())?.id ?? NOBODY)
        }));
const POST = (request)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$server$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["handle"])(async ()=>{
        const who = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireUser"])(); // sign-in is checked before anything else
        const offer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseNewOffer"])(await request.json().catch(()=>null));
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getStore"])().addOffer(offer, who);
    });
}),"[project]/lib/auth.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "authMode",
    ()=>authMode,
    "currentUser",
    ()=>currentUser,
    "practiceSignIn",
    ()=>practiceSignIn,
    "practiceSignOut",
    ()=>practiceSignOut,
    "publishableKey",
    ()=>publishableKey,
    "requireUser",
    ()=>requireUser,
    "setName",
    ()=>setName
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/index.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/memory-food.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/validate.ts [app-route] (ecmascript)");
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
const authMode = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["practice"] ? "practice" : publishableKey ? "supabase" : "off";
const COOKIE = "du_user";
let admin;
const supabase = ()=>admin ??= (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(url, secret, {
        auth: {
            persistSession: false,
            autoRefreshToken: false
        }
    });
async function bearer() {
    const value = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["headers"])()).get("authorization");
    return value?.startsWith("Bearer ") ? value.slice(7).trim() : null;
}
const nameOf = (metadata)=>{
    const n = metadata?.display_name;
    return typeof n === "string" && n.trim() ? n.trim().slice(0, 30) : null;
};
async function currentUser() {
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["practice"]) {
        const id = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])()).get(COOKIE)?.value;
        const user = id && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isUuid"])(id) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["practiceUsers"])().get(id) : undefined;
        return user ? {
            id: user.id,
            name: user.name
        } : null;
    }
    const token = await bearer();
    if (!token) return null;
    const { data, error } = await supabase().auth.getUser(token);
    if (error || !data.user) return null;
    return {
        id: data.user.id,
        name: nameOf(data.user.user_metadata)
    };
}
async function requireUser() {
    const me = await currentUser();
    if (!me) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuthError"]("Sign in first.", "signin");
    if (!me.name) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuthError"]("Choose the name people go see.", "name");
    return {
        id: me.id,
        name: me.name
    };
}
async function setName(value) {
    const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseName"])(value);
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["practice"]) {
        const me = await currentUser();
        if (!me) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuthError"]("Sign in first.", "signin");
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["practiceUsers"])().set(me.id, {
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
    if (!data.user) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuthError"]("Sign in first.", "signin");
    const { error } = await supabase().auth.admin.updateUserById(data.user.id, {
        user_metadata: {
            ...data.user.user_metadata,
            display_name: name
        }
    });
    if (error) throw new Error(`setName: ${error.message}`);
}
async function practiceSignIn(value) {
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["practice"]) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Practice sign-in is off.");
    const name = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["parseName"])(value);
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    const existing = jar.get(COOKIE)?.value;
    const id = existing && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isUuid"])(existing) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["practiceUsers"])().has(existing) ? existing : (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["practiceUsers"])().set(id, {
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
    (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])()).delete(COOKIE);
}
}),"[project]/lib/constants.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ENTRY",
    ()=>ENTRY,
    "FOOD",
    ()=>FOOD,
    "STATES",
    ()=>STATES,
    "TYPES",
    ()=>TYPES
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
    food: "Food dey",
    drinks: "Drinks only",
    paid: "Come with your money"
};
const ENTRY = {
    free: "Free entry",
    ticket: "Ticket",
    invite: "Invite only"
};
}),"[project]/lib/date.ts [app-route] (ecmascript)",((__turbopack_context__) => {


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
    "daysBetween",
    ()=>daysBetween,
    "left",
    ()=>left,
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
}),"[project]/lib/errors.ts [app-route] (ecmascript)",((__turbopack_context__) => {


/** An error whose message is safe to show to the person using the app. */ __turbopack_context__.s([
    "AuthError",
    ()=>AuthError,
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
}),"[project]/lib/server.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "checkId",
    ()=>checkId,
    "getDevice",
    ()=>getDevice,
    "handle",
    ()=>handle,
    "peekDevice",
    ()=>peekDevice
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/validate.ts [app-route] (ecmascript)");
;
;
;
;
;
const COOKIE = "du_device";
const NOBODY = "00000000-0000-0000-0000-000000000000";
async function peekDevice() {
    const value = (await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])()).get(COOKIE)?.value;
    return value && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isUuid"])(value) ? value : NOBODY;
}
async function getDevice() {
    const jar = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    const value = jar.get(COOKIE)?.value;
    if (value && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isUuid"])(value)) return value;
    const id = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])();
    jar.set(COOKIE, id, {
        httpOnly: true,
        sameSite: "lax",
        secure: ("TURBOPACK compile-time value", "development") === "production",
        maxAge: 60 * 60 * 24 * 365,
        path: "/"
    });
    return id;
}
function checkId(id) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$validate$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isUuid"])(id)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("That update no dey.");
    return id;
}
async function handle(work) {
    try {
        return Response.json(await work() ?? {
            ok: true
        });
    } catch (error) {
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["AuthError"]) return Response.json({
            error: error.message,
            code: error.code
        }, {
            status: 401
        });
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]) return Response.json({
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
}),"[project]/lib/store/index.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getStore",
    ()=>getStore,
    "practice",
    ()=>practice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/memory.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/supabase.ts [app-route] (ecmascript)");
;
;
;
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
const practice = !(url && key);
let store;
const getStore = ()=>store ??= url && key ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$supabase$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["supabaseStore"])(url, key) : __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["memoryStore"];
}),"[project]/lib/store/memory-food.ts [app-route] (ecmascript)",((__turbopack_context__) => {


// Practice mode for food sharing. Same rules as the food section of supabase/setup.sql.
__turbopack_context__.s([
    "memoryFood",
    ()=>memoryFood,
    "practiceUsers",
    ()=>practiceUsers
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-route] (ecmascript)");
;
;
;
const holder = globalThis;
const world = ()=>holder.dropFood ??= {
        offers: [],
        pings: [],
        notes: [],
        users: new Map()
    };
const practiceUsers = ()=>world().users;
const HOUR = 3600e3;
const live = (o)=>o.status === "open" && o.expires > Date.now();
const notify = (user, text, offer)=>world().notes.push({
        id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
        user,
        text,
        offer_id: offer,
        read: false,
        created_at: new Date().toISOString()
    });
const offerOf = (id)=>{
    const o = world().offers.find((x)=>x.id === id);
    if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("E don finish.");
    return o;
};
const memoryFood = {
    async food (user) {
        const w = world();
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
        const w = world();
        w.offers = w.offers.filter((x)=>x.expires > Date.now() - 24 * HOUR);
        const mine = w.offers.filter((x)=>x.owner === who.id);
        if (mine.filter((x)=>x.at > Date.now() - HOUR).length >= 5) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("You don post plenty. Try again in one hour.");
        if (mine.filter(live).length >= 3) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("You get 3 posts running. Close one first.");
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
        const w = world();
        const o = w.offers.find((x)=>x.id === offerId && live(x));
        if (!o) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("E don finish.");
        if (o.owner === who.id) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("This one na your own post.");
        if (o.kind === "need" && place.trim().length < 3) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Add the pickup spot.");
        if (w.pings.filter((g)=>g.from === who.id && g.at > Date.now() - HOUR).length >= 20) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("You don ping plenty. Try again in one hour.");
        const spot = o.kind === "need" ? place.trim() : "";
        const g = w.pings.find((x)=>x.offer === offerId && x.from === who.id);
        if (g) {
            if (g.status === "pending" || g.status === "approved") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("You don ping this one already.");
            if (g.status === "declined") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("This one no work out.");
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
        notify(o.owner, o.kind === "have" ? `${who.name} wan collect your ${o.what}` : `${who.name} get ${o.what} for you`, o.id);
    },
    async answer (pingId, user, approve, place) {
        const g = world().pings.find((x)=>x.id === pingId);
        if (!g) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("That ping no dey again.");
        const o = offerOf(g.offer);
        if (o.owner !== user) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Only the person who posted fit answer.");
        if (g.status !== "pending") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("You don answer this one already.");
        if (o.status !== "open") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("E don finish.");
        if (approve) {
            const spot = o.kind === "have" ? place.trim() || o.place.trim() : g.place;
            if (spot.length < 3) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Add the pickup spot.");
            Object.assign(g, {
                status: "approved",
                place: spot
            });
            notify(g.from, o.kind === "have" ? `${o.owner_name} approve you for ${o.what}. Your pickup spot dey ready.` : `${o.owner_name} accept your ${o.what}.`, o.id);
        } else {
            g.status = "declined";
            notify(g.from, `${o.owner_name} no fit do ${o.what} this time.`, o.id);
        }
    },
    async cancelPing (pingId, user) {
        const g = world().pings.find((x)=>x.id === pingId && x.from === user && (x.status === "pending" || x.status === "approved"));
        if (!g) return;
        g.status = "cancelled";
        const o = offerOf(g.offer);
        notify(o.owner, `${g.name} cancel for ${o.what}.`, o.id);
    },
    async closeOffer (id, user) {
        const w = world();
        const o = w.offers.find((x)=>x.id === id && x.owner === user && x.status === "open");
        if (!o) return;
        o.status = "closed";
        for (const g of w.pings.filter((x)=>x.offer === id && (x.status === "pending" || x.status === "approved")))notify(g.from, `${o.what} don finish.`, id);
    },
    async removeOffer (id, user) {
        const w = world();
        const o = w.offers.find((x)=>x.id === id && x.owner === user);
        if (!o) return;
        if (o.status === "open") for (const g of w.pings.filter((x)=>x.offer === id && (x.status === "pending" || x.status === "approved")))notify(g.from, `${o.what} don finish.`, id);
        w.offers = w.offers.filter((x)=>x.id !== id);
        w.pings = w.pings.filter((x)=>x.offer !== id);
    },
    async reportOffer (id, user) {
        world().offers.find((x)=>x.id === id)?.reports.add(user);
    },
    async notices (user) {
        const w = world();
        w.notes = w.notes.filter((n)=>!(n.user === user && Date.parse(n.created_at) < Date.now() - 14 * 24 * HOUR));
        const mine = w.notes.filter((n)=>n.user === user).sort((a, b)=>b.created_at.localeCompare(a.created_at));
        return {
            unread: mine.filter((n)=>!n.read).length,
            items: mine.slice(0, 30).map(({ user: _u, ...n })=>n)
        };
    },
    async markRead (user) {
        for (const n of world().notes)if (n.user === user) n.read = true;
    }
};
}),"[project]/lib/store/memory.ts [app-route] (ecmascript)",((__turbopack_context__) => {


// Practice mode: everything lives in the server's memory and is lost on restart.
// It follows the same rules as supabase/setup.sql, so you can develop without a database.
__turbopack_context__.s([
    "memoryStore",
    ()=>memoryStore,
    "readPracticePhoto",
    ()=>readPracticePhoto
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/date.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store/memory-food.ts [app-route] (ecmascript)");
;
;
;
;
;
// Kept on globalThis so editing code in `next dev` does not wipe it.
const holder = globalThis;
const events = ()=>holder.dropUpdate ??= [];
const onToday = (e)=>e.starts <= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["partyDay"])() && e.ends >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["partyDay"])();
const find = (id)=>{
    const e = events().find((x)=>x.id === id);
    if (!e) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("That update no dey again.");
    return e;
};
const mustBeOn = (id)=>{
    const e = find(id);
    if (!onToday(e)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("This one is not on today.");
    return e;
};
const lastHour = (items, device)=>items.filter((x)=>x.device === device && x.at > Date.now() - 3600e3).length;
const readPracticePhoto = (photoId)=>events().flatMap((e)=>e.photos).find((p)=>p.id === photoId)?.bytes;
const memoryStore = {
    ...__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2f$memory$2d$food$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["memoryFood"],
    async feed (device) {
        return events().filter((e)=>e.ends >= (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["partyDay"])() && e.reports.size < 3 && !e.reports.has(device)).sort((a, b)=>a.starts.localeCompare(b.starts) || b.at - a.at).map(({ device: owner, at: _at, votes, reactions, reports: _reports, photos, ...e })=>{
            const todays = [
                ...votes.values()
            ].filter((v)=>v.day === (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["partyDay"])());
            const mine = votes.get(device);
            const r = {};
            for (const set of reactions.values())for (const k of set)r[k] = (r[k] ?? 0) + 1;
            return {
                ...e,
                mine: owner === device,
                dey: todays.filter((v)=>v.kind === "dey").length,
                don: todays.filter((v)=>v.kind === "don").length,
                my_vote: mine?.day === (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["partyDay"])() ? mine.kind : null,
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
    async add (event, device) {
        if (lastHour(events(), device) >= 5) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("You don post plenty. Try again in one hour.");
        events().push({
            ...event,
            id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
            device,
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
            day: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["partyDay"])()
        });
    },
    async react (id, device, kind) {
        const e = kind === "go" ? find(id) : mustBeOn(id);
        const set = e.reactions.get(device) ?? new Set();
        if (!set.delete(kind)) set.add(kind);
        e.reactions.set(device, set);
    },
    async report (id, device) {
        find(id).reports.add(device);
    },
    async remove (id, device) {
        holder.dropUpdate = events().filter((e)=>!(e.id === id && e.device === device));
    },
    async addPhoto (id, device, bytes) {
        const e = mustBeOn(id);
        const all = events().flatMap((x)=>x.photos);
        if (lastHour(all, device) >= 10) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("You don post plenty photos. Try again in one hour.");
        if (all.length >= 100) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Practice mode don full. Delete some photos.");
        e.photos.unshift({
            id: (0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])(),
            device,
            at: Date.now(),
            bytes,
            reports: new Set()
        });
    },
    async reportPhoto (photoId, device) {
        events().flatMap((e)=>e.photos).find((p)=>p.id === photoId)?.reports.add(device);
    },
    async removePhoto (photoId, device) {
        for (const e of events())e.photos = e.photos.filter((p)=>!(p.id === photoId && p.device === device));
    }
};
}),"[project]/lib/store/supabase.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "supabaseStore",
    ()=>supabaseStore
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/node:crypto [external] (node:crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/supabase-js/dist/index.mjs [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-route] (ecmascript)");
;
;
;
;
function supabaseStore(url, secretKey) {
    const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$supabase$2d$js$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createClient"])(url, secretKey, {
        auth: {
            persistSession: false,
            autoRefreshToken: false
        }
    });
    const bucket = db.storage.from("photos");
    async function rpc(name, args) {
        const { data, error } = await db.rpc(name, args);
        // P0001 is "raise exception" in setup.sql, written for people to read.
        if (error) throw error.code === "P0001" ? new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"](error.message) : new Error(`${name}: ${error.message}`);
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
        add: async (event, device)=>void await rpc("add_update", {
                p: event,
                p_device: device
            }),
        vote: async (id, device, kind)=>void await rpc("vote", {
                p_id: id,
                p_device: device,
                p_kind: kind
            }),
        react: async (id, device, kind)=>void await rpc("react", {
                p_id: id,
                p_device: device,
                p_kind: kind
            }),
        report: async (id, device)=>void await rpc("report", {
                p_id: id,
                p_device: device
            }),
        remove: async (id, device)=>erase(await rpc("remove_update", {
                p_id: id,
                p_device: device
            })),
        async addPhoto (id, device, bytes) {
            const file = `${(0, __TURBOPACK__imported__module__$5b$externals$5d2f$node$3a$crypto__$5b$external$5d$__$28$node$3a$crypto$2c$__cjs$29$__["randomUUID"])()}.jpg`;
            const { error } = await bucket.upload(file, bytes, {
                contentType: "image/jpeg"
            });
            if (error) throw new Error(`upload: ${error.message}`);
            try {
                await rpc("add_photo", {
                    p_id: id,
                    p_device: device,
                    p_file: file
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
            })
    };
}
}),"[project]/lib/validate.ts [app-route] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/constants.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/date.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/errors.ts [app-route] (ecmascript)");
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
        if (v.length < min || v.length > max) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"](`Check the ${key.replace("_", " ")}.`);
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
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["TYPES"].includes(e.type)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Choose the kind of event.");
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATES"].includes(e.state)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Choose a state.");
    if (!Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["FOOD"], e.food) || !Object.hasOwn(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ENTRY"], e.entry)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Choose the food and entry.");
    if (e.link && !e.link.startsWith("https://")) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("The link must start with https://");
    if (e.start_time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(e.start_time)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Check the time.");
    if (!isDate(e.starts) || !isDate(e.ends)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Check the date.");
    if (e.ends < e.starts) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("The end date is before the start date.");
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["daysBetween"])(e.starts, e.ends) > 31) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("One update can cover 31 days at most.");
    if (e.ends < (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["partyDay"])() || e.starts > (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addDays"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$date$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["partyDay"])(), 90)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Check the date.");
    return e;
}
const clean = (value)=>typeof value === "string" ? value.replace(/\s+/g, " ").trim() : "";
function parseName(value) {
    const name = clean(value);
    if (name.length < 2 || name.length > 30) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Use a name between 2 and 30 letters.");
    return name;
}
function parseNewOffer(body) {
    const o = body ?? {};
    const text = (key, label, max, min = 0)=>{
        const v = typeof o[key] === "string" ? o[key].trim() : "";
        if (v.length < min || v.length > max) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"](`Check the ${label}.`);
        return v;
    };
    const kind = text("kind", "kind", 4, 1);
    if (kind !== "have" && kind !== "need") throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Choose I get or I dey find.");
    const state = text("state", "state", 30, 1);
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$constants$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["STATES"].includes(state)) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Choose a state.");
    const hours = Number(o.hours);
    if (hours !== 1 && hours !== 3 && hours !== 6) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"]("Choose how long it will last.");
    return {
        kind,
        what: text("what", "food", 60, 2),
        note: text("note", "note", 200),
        state,
        area: text("area", "area", 80, 2),
        place: text("place", "pickup spot", 300),
        hours
    };
}
function parseMessage(value, label, max, min = 0) {
    const v = typeof value === "string" ? value.trim() : "";
    if (v.length < min || v.length > max) throw new __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$errors$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserError"](`Check the ${label}.`);
    return v;
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:crypto [external] (node:crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1pudc2qh773m9._.js.map