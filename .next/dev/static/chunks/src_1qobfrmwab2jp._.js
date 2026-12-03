(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/application/SharpPayApp.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SharpPayApp",
    ()=>SharpPayApp
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/features/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$bills$2f$BillsFlow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/bills/BillsFlow.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$settings$2f$SettingsFlow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/settings/SettingsFlow.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$transactions$2f$TransactionsFlow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/transactions/TransactionsFlow.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/shared/ui/AssetIcon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature(), _s6 = __turbopack_context__.k.signature(), _s7 = __turbopack_context__.k.signature();
"use client";
;
;
;
const nav = [
    [
        "home",
        "Home"
    ],
    [
        "transfers",
        "Transfers"
    ],
    [
        "add",
        "Add Money"
    ],
    [
        "card",
        "Cards"
    ],
    [
        "bills",
        "Bills Payment"
    ],
    [
        "transactions",
        "Transactions"
    ],
    [
        "settings",
        "Settings"
    ],
    [
        "help",
        "Help & Support"
    ]
];
const tx = [
    [
        "↑",
        "Transfer to Amaka Eze",
        "Today, 10:24 · Transfer",
        "−₦15,000.00",
        ""
    ],
    [
        "↓",
        "Received from Tunde Bakare",
        "Today, 08:10 · Transfer",
        "+₦25,000.00",
        "credit"
    ],
    [
        "↑",
        "Ikeja Electric token",
        "Yesterday, 19:42 · Bills",
        "−₦10,000.00",
        ""
    ],
    [
        "↑",
        "MTN airtime",
        "Yesterday, 12:05 · Airtime",
        "−₦2,000.00",
        ""
    ],
    [
        "↓",
        "Wallet funding · Card",
        "9 Nov, 16:30 · Add Money",
        "+₦50,000.00",
        "credit"
    ]
];
function SidebarIcon({ name }) {
    const common = {
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.8,
        strokeLinecap: "round",
        strokeLinejoin: "round"
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "sidebar-icon",
        viewBox: "0 0 24 24",
        "aria-hidden": "true",
        ...common,
        children: [
            name === "home" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m3 10 9-7 9 7"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 10,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M5 9v11h14V9M9 20v-6h6v6"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 10,
                        columnNumber: 46
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 10,
                columnNumber: 19
            }, this),
            name === "transfers" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M7 3v16M3 7l4-4 4 4"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 11,
                        columnNumber: 26
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M17 21V5M13 17l4 4 4-4"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 11,
                        columnNumber: 57
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 11,
                columnNumber: 24
            }, this),
            name === "add" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "9"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 12,
                        columnNumber: 20
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 8v8M8 12h8"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 12,
                        columnNumber: 51
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 12,
                columnNumber: 18
            }, this),
            name === "card" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "3",
                        y: "5",
                        width: "18",
                        height: "14",
                        rx: "2"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 13,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 10h18M7 15h3"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 13,
                        columnNumber: 70
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 13,
                columnNumber: 19
            }, this),
            name === "bills" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 14,
                        columnNumber: 22
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M9 8h6M9 12h6M9 16h3"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 14,
                        columnNumber: 64
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 14,
                columnNumber: 20
            }, this),
            name === "transactions" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M4 6h16M4 12h16M4 18h16"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 15,
                        columnNumber: 29
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "7",
                        cy: "6",
                        r: "1",
                        fill: "currentColor",
                        stroke: "none"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 15,
                        columnNumber: 64
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "17",
                        cy: "12",
                        r: "1",
                        fill: "currentColor",
                        stroke: "none"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 15,
                        columnNumber: 127
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "10",
                        cy: "18",
                        r: "1",
                        fill: "currentColor",
                        stroke: "none"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 15,
                        columnNumber: 192
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 15,
                columnNumber: 27
            }, this),
            name === "settings" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "3"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 16,
                        columnNumber: 25
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 16,
                        columnNumber: 56
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 16,
                columnNumber: 23
            }, this),
            name === "help" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "9"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 17,
                        columnNumber: 21
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M9.7 9a2.4 2.4 0 1 1 3.5 2.1c-.8.4-1.2.9-1.2 1.9M12 17h.01"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 17,
                        columnNumber: 52
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 17,
                columnNumber: 19
            }, this),
            name === "logout" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M10 5H5v14h5M14 8l4 4-4 4M18 12H9"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 18,
                    columnNumber: 23
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 18,
                columnNumber: 21
            }, this),
            name === "shield" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6l-7-3Z"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 19,
                        columnNumber: 23
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m9 12 2 2 4-5"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 19,
                        columnNumber: 88
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 19,
                columnNumber: 21
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 9,
        columnNumber: 179
    }, this);
}
_c = SidebarIcon;
function Logo({ dark = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "brand " + (dark ? "dark" : ""),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: dark ? "/web/bolt-yellow.svg" : "/web/bolt.svg",
                alt: ""
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 21,
                columnNumber: 96
            }, this),
            "SharpPay"
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 21,
        columnNumber: 52
    }, this);
}
_c1 = Logo;
function Card() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bank-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Logo, {
                        dark: true
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 22,
                        columnNumber: 56
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "VIRTUAL · NGN"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 22,
                        columnNumber: 68
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 22,
                columnNumber: 51
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {}, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 22,
                columnNumber: 102
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                children: "••••  ••••  ••••  4821"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 22,
                columnNumber: 107
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "CHIDINMA OKAFOR"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 22,
                columnNumber: 151
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 22,
        columnNumber: 24
    }, this);
}
_c2 = Card;
function Art() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "art",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 23,
                        columnNumber: 53
                    }, this),
                    " WELCOME TO SHARPPAY"
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 23,
                columnNumber: 46
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: [
                    "Your money.",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 23,
                        columnNumber: 100
                    }, this),
                    "Your way."
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 23,
                columnNumber: 85
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    "A simpler way to manage payments,",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 23,
                        columnNumber: 155
                    }, this),
                    "move money and stay in control."
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 23,
                columnNumber: 119
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Card, {}, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 23,
                columnNumber: 195
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 23,
        columnNumber: 23
    }, this);
}
_c3 = Art;
function Header({ go }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "auth-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Logo, {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 24,
                        columnNumber: 84
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Personal"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 24,
                                columnNumber: 96
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                children: "Help"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 24,
                                columnNumber: 111
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>go("login"),
                                children: "Log in"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 24,
                                columnNumber: 122
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 24,
                        columnNumber: 91
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 24,
                columnNumber: 54
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "line"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 24,
                columnNumber: 186
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 24,
        columnNumber: 52
    }, this);
}
_c4 = Header;
function Foot() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "auth-foot",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "© 2026 SharpPay. All rights reserved."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 25,
                columnNumber: 54
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: "Privacy  •  Terms  •  Help Centre"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 25,
                columnNumber: 104
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 25,
        columnNumber: 24
    }, this);
}
_c5 = Foot;
function Welcome({ go }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "auth",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
                go: go
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 26,
                columnNumber: 76
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "auth-shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Art, {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 26,
                        columnNumber: 125
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "welcome",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "GET STARTED"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 26,
                                columnNumber: 156
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Welcome to SharpPay"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 26,
                                columnNumber: 182
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Send money, pay bills and manage your account from any computer."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 26,
                                columnNumber: 210
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Option, {
                                icon: "♙",
                                title: "Create a personal account",
                                text: "Open your account in minutes with your email and phone number.",
                                onClick: ()=>go("register")
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 26,
                                columnNumber: 281
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Option, {
                                icon: "♙",
                                title: "Log in to your account",
                                text: "Use your email or phone number and password.",
                                onClick: ()=>go("login")
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 26,
                                columnNumber: 432
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                className: "legal",
                                children: "By continuing, you agree to SharpPay's Terms and Privacy Policy."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 26,
                                columnNumber: 559
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 26,
                        columnNumber: 131
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 26,
                columnNumber: 93
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Foot, {}, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 26,
                columnNumber: 677
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 26,
        columnNumber: 53
    }, this);
}
_c6 = Welcome;
function Option(p) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: "option",
        onClick: p.onClick,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                children: p.icon
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 27,
                columnNumber: 130
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: p.title
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 27,
                        columnNumber: 151
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: p.text
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 27,
                        columnNumber: 167
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 27,
                columnNumber: 145
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                children: "→"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 27,
                columnNumber: 191
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 27,
        columnNumber: 83
    }, this);
}
_c7 = Option;
function Login({ go }) {
    const submit = (e)=>{
        e.preventDefault();
        go("success");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "auth",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
                go: go
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 28,
                columnNumber: 137
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "auth-shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Art, {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 28,
                        columnNumber: 186
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "login",
                        onSubmit: submit,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "WELCOME BACK"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 28,
                                columnNumber: 234
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Log in to SharpPay"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 28,
                                columnNumber: 261
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Enter your email or phone number and password."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 28,
                                columnNumber: 288
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                label: "Email or phone number",
                                value: "chidinma@email.com"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 28,
                                columnNumber: 341
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                label: "Password",
                                value: "sharppay10",
                                password: true
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 28,
                                columnNumber: 406
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "opts",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "checkbox",
                                                defaultChecked: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 28,
                                                columnNumber: 488
                                            }, this),
                                            " Remember this device"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 28,
                                        columnNumber: 481
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>go("forgot"),
                                        children: "Forgot password?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 28,
                                        columnNumber: 556
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 28,
                                columnNumber: 459
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "primary",
                                children: "Log in"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 28,
                                columnNumber: 636
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "switch",
                                children: [
                                    "New to SharpPay? ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>go("register"),
                                        children: "Create an account"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 28,
                                        columnNumber: 718
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 28,
                                columnNumber: 679
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "note",
                                children: [
                                    "♢ ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "We'll ask for a one-time code when you log in on a new device."
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 28,
                                        columnNumber: 823
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 28,
                                columnNumber: 799
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 28,
                        columnNumber: 192
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 28,
                columnNumber: 154
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Foot, {}, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 28,
                columnNumber: 926
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 28,
        columnNumber: 114
    }, this);
}
_c8 = Login;
function Field({ label, value, password = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "field",
        children: [
            label,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: password ? "password" : "text",
                defaultValue: value
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 29,
                columnNumber: 132
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 29,
        columnNumber: 100
    }, this);
}
_c9 = Field;
function Register({ go }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "auth",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
                go: go
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 30,
                columnNumber: 77
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "auth-shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Art, {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 30,
                        columnNumber: 126
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "login register",
                        onSubmit: (e)=>{
                            e.preventDefault();
                            go("verify");
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Create your account"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 213
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "It takes about 2 minutes. You'll verify your email next."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 241
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "names",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "First name",
                                        value: "Chidinma"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 30,
                                        columnNumber: 332
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Last name",
                                        value: "Okafor"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 30,
                                        columnNumber: 376
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 309
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                label: "Email address",
                                value: "chidinma@email.com"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 423
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                label: "Phone number",
                                value: "+234 801 234 5678"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 480
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                label: "Password",
                                value: "sharppay10",
                                password: true
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 535
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                className: "helper",
                                children: "At least 8 characters, with a number and a symbol."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 588
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "consent",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "checkbox",
                                        defaultChecked: true
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 30,
                                        columnNumber: 699
                                    }, this),
                                    " I agree to the Terms and Privacy Policy"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 672
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "primary",
                                children: "Create account"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 786
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "switch",
                                children: [
                                    "Already have an account? ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>go("login"),
                                        children: "Log in"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 30,
                                        columnNumber: 884
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 30,
                                columnNumber: 837
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 30,
                        columnNumber: 132
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 30,
                columnNumber: 94
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Foot, {}, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 30,
                columnNumber: 968
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 30,
        columnNumber: 54
    }, this);
}
_c10 = Register;
function AuthFlow({ go, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "auth",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Header, {
                go: go
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 31,
                columnNumber: 105
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "auth-shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Art, {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 31,
                        columnNumber: 154
                    }, this),
                    children
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 31,
                columnNumber: 122
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Foot, {}, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 31,
                columnNumber: 180
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 31,
        columnNumber: 82
    }, this);
}
_c11 = AuthFlow;
function Verify({ go }) {
    const digits = [
        "4",
        "8",
        "2",
        "9",
        "1",
        "3"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthFlow, {
        go: go,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            className: "flow verify",
            onSubmit: (e)=>{
                e.preventDefault();
                go("success");
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                    children: "STEP 2 OF 2"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 32,
                    columnNumber: 188
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Verify your email"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 32,
                    columnNumber: 214
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "We sent a 6-digit code to chidinma@email.com."
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 32,
                    columnNumber: 240
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "under",
                    onClick: ()=>go("register"),
                    children: "Change email"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 32,
                    columnNumber: 292
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "otp",
                    children: digits.map((d, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            defaultValue: d,
                            maxLength: 1,
                            "aria-label": "Digit " + (i + 1)
                        }, i, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 32,
                            columnNumber: 422
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 32,
                    columnNumber: 382
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "The code expires in 10 minutes."
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 32,
                    columnNumber: 505
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "primary",
                    children: "Verify email"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 32,
                    columnNumber: 543
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "switch",
                    children: [
                        "Didn't get it? ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            children: "Resend code in 00:42"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 32,
                            columnNumber: 634
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 32,
                    columnNumber: 592
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 32,
            columnNumber: 109
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 32,
        columnNumber: 91
    }, this);
}
_c12 = Verify;
function Forgot({ go }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthFlow, {
        go: go,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            className: "flow forgot",
            onSubmit: (e)=>{
                e.preventDefault();
                go("reset");
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                    children: "ACCOUNT RECOVERY"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 33,
                    columnNumber: 147
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Forgot your password?"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 33,
                    columnNumber: 178
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Enter the email linked to your account. We'll send you a reset code."
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 33,
                    columnNumber: 208
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                    label: "Email address",
                    value: "chidinma@email.com"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 33,
                    columnNumber: 288
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "primary",
                    children: "Send reset code"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 33,
                    columnNumber: 345
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "under back",
                    onClick: ()=>go("login"),
                    children: "Back to log in"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 33,
                    columnNumber: 397
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "note",
                    children: [
                        "ⓘ ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: "SharpPay will never ask for your password or PIN by phone or email."
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 33,
                            columnNumber: 515
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 33,
                    columnNumber: 491
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 33,
            columnNumber: 70
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 33,
        columnNumber: 52
    }, this);
}
_c13 = Forgot;
function Reset({ go }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthFlow, {
        go: go,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            className: "flow reset",
            onSubmit: (e)=>{
                e.preventDefault();
                go("success");
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                    children: "ACCOUNT RECOVERY"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 34,
                    columnNumber: 147
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Create a new password"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 34,
                    columnNumber: 178
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Enter the code we sent to ch•••••@email.com, then choose a new password."
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 34,
                    columnNumber: 208
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                    label: "Reset code",
                    value: "482913"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 34,
                    columnNumber: 287
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                    label: "New password",
                    value: "sharppay10!",
                    password: true
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 34,
                    columnNumber: 329
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                    label: "Confirm new password",
                    value: "sharppay10!",
                    password: true
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 34,
                    columnNumber: 387
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                    className: "match",
                    children: "Passwords match."
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 34,
                    columnNumber: 453
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "At least 8 characters"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 34,
                            columnNumber: 506
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Contains a number"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 34,
                            columnNumber: 536
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Contains a symbol"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 34,
                            columnNumber: 562
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 34,
                    columnNumber: 502
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "primary",
                    children: "Reset password"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 34,
                    columnNumber: 593
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 34,
            columnNumber: 69
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 34,
        columnNumber: 51
    }, this);
}
_c14 = Reset;
function Success({ go }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthFlow, {
        go: go,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "success",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                    children: "✓"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 35,
                    columnNumber: 96
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "You're logged in"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 35,
                    columnNumber: 104
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Welcome back, Chidinma. Taking you to your dashboard..."
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 35,
                    columnNumber: 134
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "progress",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 35,
                        columnNumber: 222
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 35,
                    columnNumber: 196
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "primary",
                    onClick: ()=>go("dashboard"),
                    children: "Go to dashboard"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 35,
                    columnNumber: 235
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 35,
            columnNumber: 71
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 35,
        columnNumber: 53
    }, this);
}
_c15 = Success;
function Dashboard({ go }) {
    _s();
    const [active, setActive] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Home");
    const [notifications, setNotifications] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [profile, setProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchOpen, setSearchOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const closeSearch = ()=>setSearchOpen(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "app",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "side",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Logo, {
                        dark: true
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 364
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        children: nav.map(([i, l])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: active === l ? "active" : "",
                                onClick: ()=>setActive(l),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SidebarIcon, {
                                        name: i
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 477
                                    }, this),
                                    l
                                ]
                            }, l, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 399
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 376
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "side-foot",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>go("welcome"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SidebarIcon, {
                                        name: "logout"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 583
                                    }, this),
                                    "Log Out"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 547
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SidebarIcon, {
                                            name: "shield"
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 36,
                                            columnNumber: 635
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 632
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: "Your security, our priority"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 667
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "PIN, device checks and alerts keep your account safer."
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 711
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setActive("Settings"),
                                        children: "Security settings"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 772
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 627
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 520
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 36,
                columnNumber: 340
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "top",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "search " + (searchOpen ? "active" : ""),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                        name: "search"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 964
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        value: query,
                                        placeholder: "Search transactions, people or bills",
                                        "aria-label": "Search transactions, people or bills",
                                        "aria-expanded": searchOpen,
                                        onFocus: ()=>{
                                            setNotifications(false);
                                            setProfile(false);
                                            setSearchOpen(true);
                                        },
                                        onChange: (e)=>{
                                            setQuery(e.target.value);
                                            setSearchOpen(true);
                                        },
                                        onKeyDown: (e)=>{
                                            if (e.key === "Escape") {
                                                closeSearch();
                                                e.currentTarget.blur();
                                            }
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 985
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 912
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "user",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "notification-trigger",
                                        "aria-label": "Notifications",
                                        "aria-expanded": notifications,
                                        onClick: ()=>{
                                            closeSearch();
                                            setProfile(false);
                                            setNotifications((v)=>!v);
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: "bell"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 36,
                                                columnNumber: 1548
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("sup", {
                                                children: "2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 36,
                                                columnNumber: 1567
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 1378
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "profile-trigger",
                                        "aria-label": "Open profile menu",
                                        "aria-expanded": profile,
                                        onClick: ()=>{
                                            closeSearch();
                                            setNotifications(false);
                                            setProfile((v)=>!v);
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                className: "avatar",
                                                src: "/web/avatar.png",
                                                alt: "Chidinma Okafor"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 36,
                                                columnNumber: 1751
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                        children: "Chidinma Okafor"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 36,
                                                        columnNumber: 1826
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: "Tier 2 · Personal"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 36,
                                                        columnNumber: 1848
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 36,
                                                columnNumber: 1820
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: "chevron-down"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 36,
                                                columnNumber: 1887
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 36,
                                        columnNumber: 1588
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 1356
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 888
                    }, this),
                    searchOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "notification-dismiss",
                                "aria-label": "Close search results",
                                onClick: closeSearch
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 1953
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchPanel, {
                                query: query,
                                select: setActive,
                                close: closeSearch
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 2051
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 1951
                    }, this),
                    notifications && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "notification-dismiss",
                                "aria-label": "Close notifications",
                                onClick: ()=>setNotifications(false)
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 2140
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NotificationPanel, {}, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 2253
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 2138
                    }, this),
                    profile && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "notification-dismiss",
                                "aria-label": "Close profile menu",
                                onClick: ()=>setProfile(false)
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 2289
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProfilePanel, {
                                go: go,
                                select: setActive,
                                close: ()=>setProfile(false)
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 36,
                                columnNumber: 2395
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 2287
                    }, this),
                    active === "Home" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Home, {
                        setActive: setActive
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 2488
                    }, this) : active === "Transfers" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransferFlow, {
                        backHome: ()=>setActive("Home")
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 2539
                    }, this) : active === "Add Money" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddMoneyFlow, {
                        backHome: ()=>setActive("Home")
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 2609
                    }, this) : active === "Cards" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardsFlow, {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 2675
                    }, this) : active === "Transactions" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$transactions$2f$TransactionsFlow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TransactionsFlow"], {
                        backHome: ()=>setActive("Home")
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 2712
                    }, this) : active === "Settings" || active === "Help & Support" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$settings$2f$SettingsFlow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SettingsFlow"], {
                        initial: active === "Help & Support" ? "help" : "profile"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 2812
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Feature, {
                        active: active
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 36,
                        columnNumber: 2881
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 36,
                columnNumber: 862
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 36,
        columnNumber: 318
    }, this);
}
_s(Dashboard, "bnQH5CKEM3BSMepGWqPh7Ox3wLs=");
_c16 = Dashboard;
function SearchPanel({ query, select, close }) {
    const term = query.trim() || "Ama";
    const choose = (screen)=>{
        select(screen);
        close();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "search-panel",
        "aria-label": "Search results",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "search-label",
                children: "PEOPLE"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 37,
                columnNumber: 251
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "search-result selected",
                onClick: ()=>choose("Transfers"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: "AE"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 37,
                        columnNumber: 366
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Amaka Eze"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 37,
                                columnNumber: 381
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "SharpPay user · @amakaeze"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 37,
                                columnNumber: 397
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 37,
                        columnNumber: 375
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 37,
                columnNumber: 289
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "search-result",
                onClick: ()=>choose("Transfers"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: "AN"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 37,
                        columnNumber: 521
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Amara Nwosu"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 37,
                                columnNumber: 536
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Access Bank · 0123456789"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 37,
                                columnNumber: 554
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 37,
                        columnNumber: 530
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 37,
                columnNumber: 453
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "search-label",
                children: "TRANSACTIONS"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 37,
                columnNumber: 609
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "search-result transaction",
                onClick: ()=>choose("Transactions"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                            name: "up",
                            size: 18
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 37,
                            columnNumber: 739
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 37,
                        columnNumber: 736
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Transfer to Amaka Eze"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 37,
                                columnNumber: 776
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Today, 10:24 · −₦15,000.00"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 37,
                                columnNumber: 804
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 37,
                        columnNumber: 770
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 37,
                columnNumber: 653
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "search-divider"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 37,
                columnNumber: 861
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "search-all",
                onClick: ()=>choose("Transactions"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                        name: "search",
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 37,
                        columnNumber: 962
                    }, this),
                    "See all results for “",
                    term,
                    "”"
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 37,
                columnNumber: 894
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 37,
        columnNumber: 191
    }, this);
}
_c17 = SearchPanel;
function NotificationPanel() {
    const items = [
        [
            "down",
            "₦25,000.00 received",
            "From Tunde Bakare to your wallet",
            "2 min ago",
            "new receive"
        ],
        [
            "send",
            "Transfer successful",
            "₦15,000.00 to Amaka Eze · GTBank",
            "1 hr ago",
            "new"
        ],
        [
            "notif-bolt",
            "Electricity token ready",
            "Ikeja Electric · 4521 8890 1123 6654",
            "Yesterday, 19:42",
            ""
        ],
        [
            "shield",
            "New sign-in on Chrome (Windows)",
            "If this wasn't you, review your devices.",
            "Yesterday, 08:15",
            ""
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "notification-panel",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Notifications"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 38,
                        columnNumber: 484
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: "Mark all as read"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 38,
                        columnNumber: 506
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 38,
                columnNumber: 476
            }, this),
            items.map(([icon, title, body, time, tone])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "notification-item " + tone,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                name: icon,
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 38,
                                columnNumber: 651
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 38,
                            columnNumber: 648
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 38,
                                    columnNumber: 690
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                    children: body
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 38,
                                    columnNumber: 704
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: time
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 38,
                                    columnNumber: 719
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 38,
                            columnNumber: 684
                        }, this),
                        tone.includes("new") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                            name: "unread",
                            size: 8
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 38,
                            columnNumber: 770
                        }, this)
                    ]
                }, title, true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 38,
                    columnNumber: 590
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    children: "Notification settings"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 38,
                    columnNumber: 820
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 38,
                columnNumber: 812
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 38,
        columnNumber: 438
    }, this);
}
_c18 = NotificationPanel;
function ProfilePanel({ go, select, close }) {
    const choose = (item)=>{
        select(item);
        close();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "profile-panel",
        "aria-label": "Profile menu",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "profile-account",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/web/profile-avatar.png",
                        alt: ""
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 39,
                        columnNumber: 253
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Chidinma Okafor"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 39,
                                columnNumber: 302
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "chidinma@email.com"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 39,
                                columnNumber: 324
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 39,
                        columnNumber: 296
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 39,
                columnNumber: 220
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "profile-divider"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 39,
                columnNumber: 370
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "profile-item active",
                onClick: ()=>choose("Settings"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                        name: "profile-user",
                        size: 20
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 39,
                        columnNumber: 477
                    }, this),
                    "My profile"
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 39,
                columnNumber: 404
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "profile-item",
                onClick: ()=>choose("Settings"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                        name: "profile-shield",
                        size: 20
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 39,
                        columnNumber: 599
                    }, this),
                    "Security"
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 39,
                columnNumber: 533
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "profile-item",
                onClick: ()=>choose("Settings"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                        name: "profile-bell",
                        size: 20
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 39,
                        columnNumber: 721
                    }, this),
                    "Notification settings"
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 39,
                columnNumber: 655
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "profile-item",
                onClick: ()=>choose("Help & Support"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                        name: "profile-help",
                        size: 20
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 39,
                        columnNumber: 860
                    }, this),
                    "Help & Support"
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 39,
                columnNumber: 788
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "profile-divider"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 39,
                columnNumber: 924
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "profile-item logout",
                onClick: ()=>go("welcome"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                        name: "profile-logout",
                        size: 20
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 39,
                        columnNumber: 1026
                    }, this),
                    "Log out"
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 39,
                columnNumber: 958
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 39,
        columnNumber: 161
    }, this);
}
_c19 = ProfilePanel;
function TransferFlow({ backHome }) {
    _s1();
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("landing");
    const [bank, setBank] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("GTBank");
    const [amount, setAmount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("15000");
    const [pin, setPin] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [recipient, setRecipient] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Amaka Eze");
    const isSharp = view === "sharp";
    const goBack = ()=>{
        if (view === "landing") backHome();
        else if ([
            "sharp",
            "beneficiaries"
        ].includes(view)) setView("landing");
        else if (view === "banks") setView("beneficiaries");
        else if (view === "details") setView("banks");
        else if (view === "verified") setView("details");
        else if (view === "amount") setView("verified");
        else if (view === "review") setView("amount");
        else if (view === "pin") setView("review");
        else if (view === "receipt") setView("success");
        else setView("landing");
    };
    if (view === "landing") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransferLanding, {
        setView: setView,
        setRecipient: setRecipient
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 41,
        columnNumber: 775
    }, this);
    if ([
        "pending",
        "success",
        "failed"
    ].includes(view)) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransferStatus, {
        view: view,
        setView: setView,
        backHome: backHome
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 41,
        columnNumber: 896
    }, this);
    if (view === "receipt") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransferReceipt, {
        done: ()=>setView("landing"),
        back: ()=>setView("success")
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 41,
        columnNumber: 991
    }, this);
    const titles = {
        sharp: "Send to a SharpPay user",
        beneficiaries: "Send to a bank account",
        banks: "Select bank",
        details: "Account details",
        verified: "Confirm recipient",
        amount: "Enter amount",
        review: "Review transfer",
        pin: "Confirm transfer"
    };
    const step = view === "amount" ? 2 : view === "review" ? 3 : view === "pin" ? 4 : 1;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransferTitle, {
                title: titles[view],
                back: goBack,
                bank: [
                    "beneficiaries",
                    "banks",
                    "details",
                    "verified"
                ].includes(view)
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 41,
                columnNumber: 1425
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "transfer-layout",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "transfer-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Stepper, {
                                step: step
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 41,
                                columnNumber: 1613
                            }, this),
                            isSharp && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RecipientForm, {
                                onContinue: ()=>{
                                    setRecipient("Amaka Eze");
                                    setView("amount");
                                },
                                cancel: ()=>setView("landing")
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 41,
                                columnNumber: 1645
                            }, this),
                            " ",
                            view === "beneficiaries" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Beneficiaries, {
                                choose: (name)=>{
                                    setRecipient(name);
                                    setBank(name === "Emeka Obi" ? "Zenith Bank" : "Access Bank");
                                    setView("verified");
                                },
                                newRecipient: ()=>setView("banks")
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 41,
                                columnNumber: 1783
                            }, this),
                            " ",
                            view === "banks" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BankPicker, {
                                bank: bank,
                                choose: (b)=>{
                                    setBank(b);
                                    setView("details");
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 41,
                                columnNumber: 1968
                            }, this),
                            " ",
                            view === "details" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AccountDetails, {
                                bank: bank,
                                verify: ()=>setView("verified"),
                                cancel: ()=>setView("landing")
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 41,
                                columnNumber: 2058
                            }, this),
                            " ",
                            view === "verified" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Verified, {
                                bank: bank,
                                recipient: recipient,
                                next: ()=>setView("amount"),
                                edit: ()=>setView("details")
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 41,
                                columnNumber: 2174
                            }, this),
                            " ",
                            view === "amount" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AmountForm, {
                                amount: amount,
                                setAmount: setAmount,
                                next: ()=>setView("review")
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 41,
                                columnNumber: 2298
                            }, this),
                            " ",
                            view === "review" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Review, {
                                amount: amount,
                                next: ()=>setView("pin"),
                                edit: ()=>setView("amount")
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 41,
                                columnNumber: 2398
                            }, this),
                            " ",
                            view === "pin" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PinConfirm, {
                                pin: pin,
                                setPin: setPin,
                                confirm: ()=>setView(pin === "0000" ? "failed" : "pending")
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 41,
                                columnNumber: 2495
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 41,
                        columnNumber: 1578
                    }, this),
                    view !== "review" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransferSummary, {
                        recipient: step > 1 || view === "verified" ? recipient : undefined,
                        bank: bank,
                        amount: step > 1 ? amount : undefined
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 41,
                        columnNumber: 2618
                    }, this),
                    " ",
                    view === "review" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PayingFrom, {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 41,
                        columnNumber: 2759
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 41,
                columnNumber: 1545
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 41,
        columnNumber: 1394
    }, this);
}
_s1(TransferFlow, "utBn2XcwXFEgaG/ggzVjJhEZbp4=");
_c20 = TransferFlow;
function TransferTitle({ title, back, bank = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "transfer-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: back,
                "aria-label": "Go back",
                children: "←"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 42,
                columnNumber: 134
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: bank ? "Transfers / Bank transfer" : "Transfers"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 42,
                        columnNumber: 194
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 42,
                        columnNumber: 255
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 42,
                columnNumber: 188
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 42,
        columnNumber: 99
    }, this);
}
_c21 = TransferTitle;
function Stepper({ step }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-stepper",
        children: [
            "Recipient",
            "Amount",
            "Review",
            "Confirm"
        ].map((label, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: i + 1 === step ? "current" : i + 1 < step ? "done" : "",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: i + 1 < step ? "✓" : i + 1
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 43,
                        columnNumber: 208
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 43,
                        columnNumber: 233
                    }, this),
                    i < 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 43,
                        columnNumber: 253
                    }, this)
                ]
            }, label, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 43,
                columnNumber: 139
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 43,
        columnNumber: 47
    }, this);
}
_c22 = Stepper;
function TransferLanding({ setView, setRecipient }) {
    const people = [
        [
            "AE",
            "Amaka Eze",
            "SharpPay · @amakaeze"
        ],
        [
            "AN",
            "Amara Nwosu",
            "Access Bank · 0691234567"
        ],
        [
            "TB",
            "Tunde Bakare",
            "SharpPay · @tundeb"
        ],
        [
            "EO",
            "Emeka Obi",
            "Zenith Bank · 2034417710"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-page landing",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: "Transfers"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 44,
                        columnNumber: 361
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Send money to SharpPay users or any Nigerian bank account."
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 44,
                        columnNumber: 379
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 44,
                columnNumber: 353
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "transfer-options",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setView("sharp"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                    name: "transfer-user",
                                    size: 28
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 44,
                                    columnNumber: 529
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 44,
                                columnNumber: 526
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "To a SharpPay user"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 44,
                                        columnNumber: 577
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "Send with a phone number, email or @username."
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 44,
                                        columnNumber: 602
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "Instant · Free"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 44,
                                        columnNumber: 662
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 44,
                                columnNumber: 571
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "→"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 44,
                                columnNumber: 692
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 44,
                        columnNumber: 487
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setView("beneficiaries"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                    name: "transfer-bank",
                                    size: 28
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 44,
                                    columnNumber: 769
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 44,
                                columnNumber: 766
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "To another bank"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 44,
                                        columnNumber: 817
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "Send to any account at a Nigerian bank."
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 44,
                                        columnNumber: 839
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "Usually instant · ₦10 fee"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 44,
                                        columnNumber: 893
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 44,
                                columnNumber: 811
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "→"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 44,
                                columnNumber: 934
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 44,
                        columnNumber: 719
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 44,
                columnNumber: 453
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "transfer-lower",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "recent-recipients",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Recent recipients"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 44,
                                columnNumber: 1038
                            }, this),
                            people.map(([initials, name, meta])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>{
                                        setRecipient(name);
                                        setView(meta.includes("SharpPay") ? "sharp" : "verified");
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            children: initials
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 44,
                                            columnNumber: 1208
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 44,
                                                    columnNumber: 1231
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: meta
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 44,
                                                    columnNumber: 1244
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 44,
                                            columnNumber: 1225
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: "Send  ›"
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 44,
                                            columnNumber: 1272
                                        }, this)
                                    ]
                                }, name, true, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 44,
                                    columnNumber: 1100
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 44,
                        columnNumber: 999
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransferLimits, {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 44,
                        columnNumber: 1322
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 44,
                columnNumber: 967
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 44,
        columnNumber: 314
    }, this);
}
_c23 = TransferLanding;
function TransferLimits() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "transfer-limits",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Daily transfer limit"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 45,
                columnNumber: 69
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "₦57,000 of ₦500,000 used today"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 45,
                columnNumber: 98
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 45,
                    columnNumber: 140
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 45,
                columnNumber: 135
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Remaining today"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 45,
                        columnNumber: 154
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: "₦443,000.00"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 45,
                        columnNumber: 178
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Single transfer limit"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 45,
                        columnNumber: 198
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: "₦200,000.00"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 45,
                        columnNumber: 228
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 45,
                columnNumber: 150
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                children: "Manage limits"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 45,
                columnNumber: 253
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 45,
        columnNumber: 34
    }, this);
}
_c24 = TransferLimits;
function RecipientForm({ onContinue, cancel }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-form",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Who are you sending to?"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 46,
                columnNumber: 121
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Enter their phone number, email or SharpPay @username."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 46,
                columnNumber: 153
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Phone, email or @username",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        defaultValue: "@amakaeze"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 46,
                        columnNumber: 246
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 46,
                columnNumber: 214
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "found",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: "AE"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 46,
                        columnNumber: 310
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Amaka Eze"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 46,
                                columnNumber: 325
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "@amakaeze · SharpPay user"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 46,
                                columnNumber: 341
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 46,
                        columnNumber: 319
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        children: "Verified"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 46,
                        columnNumber: 388
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 46,
                columnNumber: 287
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "contact-label",
                children: "Recent SharpPay contacts"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 46,
                columnNumber: 411
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "contact-chips",
                children: [
                    [
                        "AE",
                        "Amaka Eze"
                    ],
                    [
                        "TB",
                        "Tunde Bakare"
                    ],
                    [
                        "IO",
                        "Ife Ojo"
                    ],
                    [
                        "KA",
                        "Kemi Adeyemi"
                    ]
                ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: x[0]
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 46,
                                columnNumber: 608
                            }, this),
                            x[1]
                        ]
                    }, x[1], true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 46,
                        columnNumber: 589
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 46,
                columnNumber: 468
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Actions, {
                primary: "Continue",
                onPrimary: onContinue,
                onSecondary: cancel
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 46,
                columnNumber: 644
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 46,
        columnNumber: 90
    }, this);
}
_c25 = RecipientForm;
function Beneficiaries({ choose, newRecipient }) {
    const people = [
        [
            "AN",
            "Amara Nwosu",
            "Access Bank · 0691234567"
        ],
        [
            "EO",
            "Emeka Obi",
            "Zenith Bank · 2034417710"
        ],
        [
            "CA",
            "Chinedu Ade",
            "First Bank · 3012345678"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-form beneficiaries",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Saved beneficiaries"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 47,
                columnNumber: 303
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Choose someone you've paid before, or add a new recipient."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 47,
                columnNumber: 331
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Search beneficiaries",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        placeholder: "Name or account number"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 47,
                        columnNumber: 428
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 47,
                columnNumber: 401
            }, this),
            people.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "beneficiary",
                    onClick: ()=>choose(x[1]),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            children: x[0]
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 47,
                            columnNumber: 566
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: x[1]
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 47,
                                    columnNumber: 585
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: x[2]
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 47,
                                    columnNumber: 598
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 47,
                            columnNumber: 579
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: "Send  ›"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 47,
                            columnNumber: 626
                        }, this)
                    ]
                }, x[1], true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 47,
                    columnNumber: 496
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "dark-action",
                onClick: newRecipient,
                children: "New recipient"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 47,
                columnNumber: 666
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 47,
        columnNumber: 258
    }, this);
}
_c26 = Beneficiaries;
function BankPicker({ bank, choose }) {
    const banks = [
        [
            "AB",
            "Access Bank"
        ],
        [
            "GT",
            "GTBank"
        ],
        [
            "ZB",
            "Zenith Bank"
        ],
        [
            "FB",
            "First Bank"
        ],
        [
            "UB",
            "UBA"
        ],
        [
            "FD",
            "Fidelity Bank"
        ],
        [
            "UN",
            "Union Bank"
        ],
        [
            "SB",
            "Sterling Bank"
        ],
        [
            "WB",
            "Wema Bank"
        ],
        [
            "KD",
            "Kuda"
        ],
        [
            "OP",
            "OPay"
        ],
        [
            "MP",
            "Moniepoint"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-form bank-picker",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Which bank is the account with?"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 48,
                columnNumber: 362
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Search banks",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        placeholder: "Search 400+ banks and fintechs"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 48,
                        columnNumber: 421
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 48,
                columnNumber: 402
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Popular banks"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 48,
                columnNumber: 482
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: banks.map(([abbr, name])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: bank === name ? "selected" : "",
                        onClick: ()=>choose(name),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: abbr
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 48,
                                columnNumber: 617
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: name
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 48,
                                columnNumber: 630
                            }, this)
                        ]
                    }, name, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 48,
                        columnNumber: 533
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 48,
                columnNumber: 502
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                children: "Can't find your bank? Search by name or sort code."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 48,
                columnNumber: 666
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 48,
        columnNumber: 319
    }, this);
}
_c27 = BankPicker;
function AccountDetails({ bank, verify, cancel }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-form account-details",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Enter account details"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 49,
                columnNumber: 147
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "We'll confirm the account name before you send."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 49,
                columnNumber: 177
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "selected-bank",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: "GT"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 49,
                        columnNumber: 267
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Bank"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 49,
                                columnNumber: 282
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: bank === "GTBank" ? "Guaranty Trust Bank (GTBank)" : bank
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 49,
                                columnNumber: 301
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 49,
                        columnNumber: 276
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: "Change"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 49,
                        columnNumber: 368
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 49,
                columnNumber: 236
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Account number",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        defaultValue: "0123456789"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 49,
                        columnNumber: 418
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "10-digit NUBAN account number"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 49,
                        columnNumber: 452
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 49,
                columnNumber: 397
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Narration (optional)",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        defaultValue: "Lunch contribution"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 49,
                        columnNumber: 531
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 49,
                columnNumber: 504
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Actions, {
                primary: "Verify account",
                onPrimary: verify,
                onSecondary: cancel
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 49,
                columnNumber: 581
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 49,
        columnNumber: 100
    }, this);
}
_c28 = AccountDetails;
function Verified({ bank, recipient, next, edit }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-form verified",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Is this the right person?"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 50,
                columnNumber: 153
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Check the account name carefully. Money sent to the wrong account may not be recoverable."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 50,
                columnNumber: 187
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "verified-box",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: "✓   Account verified"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 50,
                        columnNumber: 313
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: recipient === "Amaka Eze" ? "AMAKA CHIOMA EZE" : recipient.toUpperCase()
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 50,
                        columnNumber: 345
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            bank === "GTBank" ? "Guaranty Trust Bank" : bank,
                            " · 0123456789"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 50,
                        columnNumber: 430
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 50,
                columnNumber: 283
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "save-beneficiary",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        type: "checkbox",
                        defaultChecked: true
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 50,
                        columnNumber: 542
                    }, this),
                    " Save ",
                    recipient.split(" ")[0],
                    " as a beneficiary"
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 50,
                columnNumber: 506
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Actions, {
                primary: "Continue",
                secondary: "Edit details",
                onPrimary: next,
                onSecondary: edit
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 50,
                columnNumber: 637
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 50,
        columnNumber: 113
    }, this);
}
_c29 = Verified;
function AmountForm({ amount, setAmount, next }) {
    const formatted = Number(amount || 0).toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-form amount-form",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "chosen-recipient",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: "AE"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 51,
                        columnNumber: 295
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Amaka Eze"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 51,
                                columnNumber: 310
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "GTBank · 0123456789"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 51,
                                columnNumber: 326
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 51,
                        columnNumber: 304
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: "Change"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 51,
                        columnNumber: 367
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 51,
                columnNumber: 261
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "How much are you sending?"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 51,
                columnNumber: 396
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "amount-input",
                children: [
                    "Amount",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "₦"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 51,
                                columnNumber: 474
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                inputMode: "decimal",
                                value: formatted,
                                onChange: (e)=>setAmount(e.target.value.split(".")[0].replace(/\D/g, ""))
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 51,
                                columnNumber: 482
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 51,
                        columnNumber: 468
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Available balance: ₦245,860.50"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 51,
                        columnNumber: 607
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 51,
                columnNumber: 430
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "amount-chips",
                children: [
                    1000,
                    5000,
                    10000,
                    20000,
                    50000
                ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setAmount(String(n)),
                        children: [
                            "₦",
                            n.toLocaleString()
                        ]
                    }, n, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 51,
                        columnNumber: 728
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 51,
                columnNumber: 660
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Narration (optional)",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        defaultValue: "Lunch contribution"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 51,
                        columnNumber: 844
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 51,
                columnNumber: 817
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Actions, {
                primary: "Continue",
                onPrimary: next
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 51,
                columnNumber: 894
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 51,
        columnNumber: 218
    }, this);
}
_c30 = AmountForm;
function Review({ amount, next, edit }) {
    const cash = Number(amount || 0).toLocaleString();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-form review",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Check the details"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 52,
                columnNumber: 172
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Make sure everything is correct before you confirm."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 52,
                columnNumber: 198
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "chosen-recipient",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: "AE"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 290
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Amaka Eze"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 52,
                                columnNumber: 305
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "GTBank · 0123456789"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 52,
                                columnNumber: 321
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 299
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 52,
                columnNumber: 256
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Amount"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 372
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: [
                            "₦",
                            cash,
                            ".00"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 387
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Fee"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 406
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: "₦10.00"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 418
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Narration"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 433
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: "Lunch contribution"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 451
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "From"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 478
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: "SharpPay wallet"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 491
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Total"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 515
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: [
                            "₦",
                            (Number(amount || 0) + 10).toLocaleString(),
                            ".00"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 52,
                        columnNumber: 529
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 52,
                columnNumber: 368
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Actions, {
                primary: "Confirm and send",
                secondary: "Edit",
                onPrimary: next,
                onSecondary: edit
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 52,
                columnNumber: 588
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 52,
        columnNumber: 134
    }, this);
}
_c31 = Review;
function PinConfirm({ pin, setPin, confirm }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "pin-confirm",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                children: "♙"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 53,
                columnNumber: 133
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Enter your transaction PIN"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 53,
                columnNumber: 141
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Enter your 4-digit PIN to send ₦15,000.00."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 53,
                columnNumber: 176
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pin-boxes",
                children: [
                    0,
                    1,
                    2,
                    3
                ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: pin[i] ? "●" : ""
                    }, i, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 53,
                        columnNumber: 270
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 53,
                columnNumber: 225
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                "aria-label": "Transaction PIN",
                autoFocus: true,
                inputMode: "numeric",
                maxLength: 4,
                value: pin,
                onChange: (e)=>setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 53,
                columnNumber: 314
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "pin-primary",
                disabled: pin.length < 4,
                onClick: confirm,
                children: "Confirm transfer"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 53,
                columnNumber: 473
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "biometric",
                children: "◉   Use fingerprint or passkey"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 53,
                columnNumber: 572
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "forgot-pin",
                children: "Forgot PIN?"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 53,
                columnNumber: 646
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 53,
        columnNumber: 104
    }, this);
}
_c32 = PinConfirm;
function Actions({ primary, secondary = "Cancel", onPrimary, onSecondary }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-actions",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onPrimary,
                children: primary
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 54,
                columnNumber: 187
            }, this),
            onSecondary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onSecondary,
                children: secondary
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 54,
                columnNumber: 247
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 54,
        columnNumber: 153
    }, this);
}
_c33 = Actions;
function TransferSummary({ recipient, bank, amount }) {
    const cash = Number(amount || 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "transfer-summary",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Transfer summary"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 55,
                columnNumber: 170
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "summary-wallet",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                            name: "wallet",
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 55,
                            columnNumber: 230
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 227
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "From SharpPay wallet"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 55,
                                columnNumber: 271
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "₦245,860.50 available"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 55,
                                columnNumber: 298
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 265
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 55,
                columnNumber: 195
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Recipient"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 351
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: recipient || "—"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 369
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Account"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 394
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: recipient ? `${bank} · 0123456789` : bank !== "GTBank" ? bank : "—"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 410
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Amount"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 478
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: amount ? `₦${cash.toLocaleString()}.00` : "—"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 493
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Fee"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 545
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: amount ? "₦10.00" : "—"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 557
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Total"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 587
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: amount ? `₦${(cash + 10).toLocaleString()}.00` : "—"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 55,
                        columnNumber: 601
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 55,
                columnNumber: 347
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 55,
        columnNumber: 134
    }, this);
}
_c34 = TransferSummary;
function PayingFrom() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "transfer-summary paying",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Paying from"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 56,
                columnNumber: 73
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "summary-wallet",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                            name: "wallet",
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 56,
                            columnNumber: 128
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 56,
                        columnNumber: 125
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "SharpPay wallet"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 56,
                                columnNumber: 169
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "801 234 5678 · ₦245,860.50"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 56,
                                columnNumber: 191
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 56,
                        columnNumber: 163
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 56,
                columnNumber: 93
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "♢   You'll confirm this transfer with your 4-digit PIN or device biometrics."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 56,
                columnNumber: 245
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 56,
        columnNumber: 30
    }, this);
}
_c35 = PayingFrom;
function TransferStatus({ view, setView, backHome }) {
    const pending = view === "pending", success = view === "success";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-page status-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Transfers"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 57,
                        columnNumber: 233
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: "Transfer status"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 57,
                        columnNumber: 257
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 57,
                columnNumber: 225
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "status-card " + view,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: pending ? "↻" : success ? "✓" : "×"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 57,
                        columnNumber: 331
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: pending ? "Transfer pending" : success ? "Transfer successful" : "Transfer failed"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 57,
                        columnNumber: 367
                    }, this),
                    !view.includes("failed") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "₦15,000.00"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 481
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Amaka Eze"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 508
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "GTBank · 0123456789"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 524
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 57,
                        columnNumber: 479
                    }, this),
                    pending && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "We're waiting for the recipient's bank to confirm. This usually takes less than a minute — we'll notify you when it's done."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 574
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "pending-bar",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 57,
                                    columnNumber: 753
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 724
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "status-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setView("success"),
                                        children: "Check status"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 795
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: backHome,
                                        children: "Back to dashboard"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 857
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 763
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 57,
                        columnNumber: 572
                    }, this),
                    success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: "Reference"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 936
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: "SPY-2611-8F3KQ2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 954
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: "Date"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 978
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: "11 Nov 2026, 10:24"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 991
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: "Fee"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1018
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: "₦10.00"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1030
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 932
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "status-primary",
                                onClick: ()=>setView("receipt"),
                                children: "View receipt"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 1050
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "status-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setView("landing"),
                                        children: "Send another"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1171
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: backHome,
                                        children: "Back to dashboard"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1233
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 1139
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 57,
                        columnNumber: 930
                    }, this),
                    view === "failed" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "The recipient's bank couldn't process this transfer. No money has left your wallet."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 1316
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: "Reference"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1420
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: "SPY-2611-9X2LM7"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1438
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: "Reason"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1462
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: "Recipient bank unavailable"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1477
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 1416
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "status-primary",
                                onClick: ()=>setView("pin"),
                                children: "Try again"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 1517
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "status-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        children: "Contact support"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1631
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: backHome,
                                        children: "Back to dashboard"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 57,
                                        columnNumber: 1663
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 57,
                                columnNumber: 1599
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 57,
                        columnNumber: 1314
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 57,
                columnNumber: 290
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 57,
        columnNumber: 182
    }, this);
}
_c36 = TransferStatus;
function TransferReceipt({ done, back }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transfer-page receipt-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransferTitle, {
                title: "Transfer receipt",
                back: back
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 58,
                columnNumber: 120
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "receipt-actions",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>window.print(),
                        children: "Download PDF"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 58,
                        columnNumber: 206
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>navigator.clipboard?.writeText("SharpPay receipt SPY-2611-8F3KQ2"),
                        children: "Share"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 58,
                        columnNumber: 264
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: done,
                        children: "Done"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 58,
                        columnNumber: 367
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 58,
                columnNumber: 173
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "receipt",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Logo, {}, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 446
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "Successful"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 453
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 58,
                        columnNumber: 438
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Amount sent"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 58,
                        columnNumber: 481
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "₦15,000.00"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 58,
                        columnNumber: 507
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Date"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 530
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "11 Nov 2026, 10:24"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 543
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Reference"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 570
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "SPY-2611-8F3KQ2"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 588
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "From"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 612
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "Chidinma Okafor · SharpPay"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 625
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "To"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 660
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "Amaka Eze"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 671
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Account"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 689
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "GTBank · 0123456789"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 705
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Narration"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 733
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "Lunch contribution"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 751
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Fee"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 778
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "₦10.00"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 790
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Total"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 805
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "₦15,010.00"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 819
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Session ID"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 838
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "000013261111102415238847"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 58,
                                columnNumber: 857
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 58,
                        columnNumber: 526
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                        children: "Thank you for using SharpPay. Keep this receipt for your records."
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 58,
                        columnNumber: 895
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 58,
                columnNumber: 409
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 58,
        columnNumber: 76
    }, this);
}
_c37 = TransferReceipt;
function AddMoneyFlow({ backHome }) {
    _s2();
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("landing");
    const [amount, setAmount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("50000");
    const [bank, setBank] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("GTBank");
    if (view === "landing") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddMoneyLanding, {
        setView: setView
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 60,
        columnNumber: 217
    }, this);
    if ([
        "pending",
        "success",
        "failed"
    ].includes(view)) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddMoneyStatus, {
        view: view,
        setView: setView,
        backHome: backHome
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 60,
        columnNumber: 310
    }, this);
    const titles = {
        cash: "Cash deposit",
        card: "Fund with a card",
        bank: "Bank transfer",
        ussd: "Fund with USSD",
        qr: "Receive with QR",
        "ussd-bank": "Fund with USSD",
        "ussd-code": "Fund with USSD"
    };
    const back = ()=>{
        if (view === "ussd-bank") setView("ussd");
        else if (view === "ussd-code") setView("ussd-bank");
        else setView("landing");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "add-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddMoneyTitle, {
                title: titles[view],
                back: back
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 60,
                columnNumber: 741
            }, this),
            view === "cash" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CashDeposit, {
                done: ()=>setView("pending")
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 60,
                columnNumber: 806
            }, this),
            " ",
            view === "card" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardFunding, {
                amount: amount,
                setAmount: setAmount,
                pay: ()=>setView("pending")
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 60,
                columnNumber: 868
            }, this),
            " ",
            view === "bank" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BankFunding, {
                done: ()=>setView("pending")
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 60,
                columnNumber: 967
            }, this),
            " ",
            view === "ussd" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(UssdAmount, {
                amount: amount,
                setAmount: setAmount,
                next: ()=>setView("ussd-bank")
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 60,
                columnNumber: 1029
            }, this),
            " ",
            view === "ussd-bank" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(UssdBanks, {
                bank: bank,
                choose: (b)=>{
                    setBank(b);
                    setView("ussd-code");
                }
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 60,
                columnNumber: 1135
            }, this),
            " ",
            view === "ussd-code" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(UssdCode, {
                bank: bank,
                done: ()=>setView("pending"),
                change: ()=>setView("ussd-bank")
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 60,
                columnNumber: 1228
            }, this),
            " ",
            view === "qr" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(QrFunding, {}, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 60,
                columnNumber: 1331
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 60,
        columnNumber: 715
    }, this);
}
_s2(AddMoneyFlow, "j84Iro/zuTuoNQU9bM2e7v7SjEY=");
_c38 = AddMoneyFlow;
function AddMoneyTitle({ title, back }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "add-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: back,
                "aria-label": "Go back",
                children: "←"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 61,
                columnNumber: 104
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Add Money"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 61,
                        columnNumber: 164
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 61,
                        columnNumber: 188
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 61,
                columnNumber: 158
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 61,
        columnNumber: 74
    }, this);
}
_c39 = AddMoneyTitle;
function AddMoneyLanding({ setView }) {
    const methods = [
        [
            "bank",
            "add-bank",
            "Bank transfer",
            "Send from any bank app to your SharpPay account number.",
            "Free · Recommended"
        ],
        [
            "card",
            "add-card",
            "Debit card",
            "Fund instantly with a Visa, Mastercard or Verve card.",
            "1.5% fee"
        ],
        [
            "ussd",
            "add-call",
            "USSD",
            "Dial a code from the phone linked to your bank account.",
            "Free"
        ],
        [
            "cash",
            "add-store",
            "Cash at an agent",
            "Deposit cash at any SharpPay agent near you.",
            "Free"
        ],
        [
            "qr",
            "add-scan",
            "QR code",
            "Show your QR code so someone can pay you.",
            "Free"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "add-page add-landing",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: "Add Money"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 62,
                        columnNumber: 664
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Choose how you'd like to fund your SharpPay wallet."
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 62,
                        columnNumber: 682
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 62,
                columnNumber: 656
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "add-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "fund-methods",
                        children: methods.map(([view, icon, title, copy, meta])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setView(view),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                            name: icon
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 62,
                                            columnNumber: 909
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 62,
                                        columnNumber: 906
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: title
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 62,
                                                columnNumber: 938
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: copy
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 62,
                                                columnNumber: 952
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 62,
                                        columnNumber: 932
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: meta
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 62,
                                        columnNumber: 980
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                            name: "add-chevron",
                                            size: 20
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 62,
                                            columnNumber: 1003
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 62,
                                        columnNumber: 995
                                    }, this)
                                ]
                            }, title, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 62,
                                columnNumber: 858
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 62,
                        columnNumber: 780
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "add-side",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "account-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "Your SharpPay account number"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 62,
                                        columnNumber: 1127
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: [
                                            "801 234 5678 ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: "add-copy",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 62,
                                                columnNumber: 1186
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 62,
                                        columnNumber: 1170
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "SharpPay MFB · Chidinma Okafor"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 62,
                                        columnNumber: 1223
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 62,
                                columnNumber: 1097
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "recent-topups",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "Recent top-ups"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 62,
                                        columnNumber: 1303
                                    }, this),
                                    [
                                        [
                                            "Debit card · Visa ••4821",
                                            "9 Nov, 16:30",
                                            "+₦50,000.00"
                                        ],
                                        [
                                            "Bank transfer · GTBank",
                                            "2 Nov, 09:12",
                                            "+₦120,000.00"
                                        ],
                                        [
                                            "Cash · Agent",
                                            "28 Oct, 18:05",
                                            "+₦20,000.00"
                                        ]
                                    ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                            children: x[0]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                                            lineNumber: 62,
                                                            columnNumber: 1520
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                            children: x[1]
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                                            lineNumber: 62,
                                                            columnNumber: 1533
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 62,
                                                    columnNumber: 1514
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    children: x[2]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 62,
                                                    columnNumber: 1561
                                                }, this)
                                            ]
                                        }, x[0], true, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 62,
                                            columnNumber: 1498
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 62,
                                columnNumber: 1272
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 62,
                        columnNumber: 1069
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 62,
                columnNumber: 754
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 62,
        columnNumber: 618
    }, this);
}
_c40 = AddMoneyLanding;
function AddLayout({ children, aside }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "add-layout",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "add-card",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 63,
                columnNumber: 110
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "add-aside",
                children: aside
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 63,
                columnNumber: 160
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 63,
        columnNumber: 82
    }, this);
}
_c41 = AddLayout;
function CashDeposit({ done }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddLayout, {
        aside: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Nearby agents"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 64,
                    columnNumber: 73
                }, this),
                [
                    [
                        "Mama Tee Stores",
                        "Allen Avenue, Ikeja · 0.4 km",
                        "Open until 8:00 pm"
                    ],
                    [
                        "Bayo POS Hub",
                        "Opebi Road, Ikeja · 0.9 km",
                        "Open until 9:00 pm"
                    ],
                    [
                        "Grace Mini Mart",
                        "Toyin Street, Ikeja · 1.3 km",
                        "Open 24 hours"
                    ]
                ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "agent",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                    name: "add-store"
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 64,
                                    columnNumber: 348
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 64,
                                columnNumber: 345
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: x[0]
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 64,
                                        columnNumber: 382
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: x[1]
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 64,
                                        columnNumber: 395
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: x[2]
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 64,
                                        columnNumber: 416
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 64,
                                columnNumber: 376
                            }, this)
                        ]
                    }, x[0], true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 64,
                        columnNumber: 311
                    }, this))
            ]
        }, void 0, true, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 64,
            columnNumber: 71
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Deposit cash at a SharpPay agent"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 64,
                columnNumber: 451
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Visit any SharpPay agent and show them this deposit code."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 64,
                columnNumber: 492
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "deposit-code",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Deposit code"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 64,
                        columnNumber: 586
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: "482 913"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 64,
                        columnNumber: 613
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "Valid for 30 minutes · Up to ₦100,000 per deposit"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 64,
                        columnNumber: 627
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 64,
                columnNumber: 556
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NumberedSteps, {
                items: [
                    "Give the agent your deposit code and the cash.",
                    "The agent confirms your name: Chidinma Okafor.",
                    "Your wallet is credited as soon as the agent completes the deposit."
                ]
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 64,
                columnNumber: 695
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "add-primary",
                onClick: done,
                children: "I've made the deposit"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 64,
                columnNumber: 889
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 64,
        columnNumber: 53
    }, this);
}
_c42 = CashDeposit;
function CardFunding({ amount, setAmount, pay }) {
    _s3();
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("saved");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddLayout, {
        aside: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FundingSummary, {
            amount: amount,
            method: "Debit card",
            fee: "₦750.00",
            total: "₦50,750.00",
            note: "Your bank may ask you to approve this payment (3-D Secure)."
        }, void 0, false, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 65,
            columnNumber: 188
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Fund with a debit card"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 65,
                columnNumber: 343
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Money arrives in your wallet instantly."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 65,
                columnNumber: 374
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Amount",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: `₦${Number(amount).toLocaleString()}.00`,
                        onChange: (e)=>setAmount(e.target.value.replace(/\D/g, "").slice(0, -2))
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 65,
                        columnNumber: 433
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 65,
                columnNumber: 420
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "pay-label",
                children: "Pay with"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 65,
                columnNumber: 568
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "payment-option " + (selected === "saved" ? "selected" : ""),
                onClick: ()=>setSelected("saved"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                            name: "add-card"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 65,
                            columnNumber: 716
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 65,
                        columnNumber: 713
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Visa •••• 4821"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 65,
                                columnNumber: 749
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Expires 08/28"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 65,
                                columnNumber: 770
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 65,
                        columnNumber: 743
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: "payment-radio " + (selected === "saved" ? "checked" : ""),
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 65,
                        columnNumber: 805
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 65,
                columnNumber: 605
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "payment-option " + (selected === "new" ? "selected" : ""),
                onClick: ()=>setSelected("new"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        className: "plus-icon",
                        children: "＋"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 65,
                        columnNumber: 1005
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Add a new card"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 65,
                                columnNumber: 1041
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Visa, Mastercard or Verve"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 65,
                                columnNumber: 1062
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 65,
                        columnNumber: 1035
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                        className: "payment-radio " + (selected === "new" ? "checked" : ""),
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 65,
                        columnNumber: 1109
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 65,
                columnNumber: 901
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "add-primary",
                onClick: pay,
                children: "Pay ₦50,750.00"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 65,
                columnNumber: 1203
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 65,
        columnNumber: 170
    }, this);
}
_s3(CardFunding, "DLOmm8eLoyYMIRntmrIeXiM/W4Y=");
_c43 = CardFunding;
function BankFunding({ done }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddLayout, {
        aside: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Good to know"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 66,
                    columnNumber: 73
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "good-list",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Transfers usually arrive within seconds."
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 66,
                            columnNumber: 120
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "SharpPay does not charge you to receive money."
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 66,
                            columnNumber: 169
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: "Single deposits above ₦1,000,000 need a Tier 3 account."
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 66,
                            columnNumber: 224
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 66,
                    columnNumber: 94
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 66,
            columnNumber: 71
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Fund with a bank transfer"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 66,
                columnNumber: 298
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Send money from any Nigerian bank to your SharpPay account."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 66,
                columnNumber: 332
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bank-details",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Account number"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 66,
                        columnNumber: 428
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: [
                            "801 234 5678 ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                        name: "add-copy",
                                        size: 18
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 66,
                                        columnNumber: 481
                                    }, this),
                                    "Copy"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 66,
                                columnNumber: 473
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 66,
                        columnNumber: 457
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 66,
                        columnNumber: 531
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "Bank",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "SharpPay MFB"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 66,
                                columnNumber: 546
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 66,
                        columnNumber: 536
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "Account name",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Chidinma Okafor"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 66,
                                columnNumber: 600
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 66,
                        columnNumber: 582
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 66,
                columnNumber: 398
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NumberedSteps, {
                items: [
                    "Copy your account number.",
                    "Open your bank app or internet banking and send any amount.",
                    "Your wallet updates automatically once the money arrives."
                ]
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 66,
                columnNumber: 645
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "add-actions",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: done,
                        children: "I've sent the money"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 66,
                        columnNumber: 850
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: "Share details"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 66,
                        columnNumber: 906
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 66,
                columnNumber: 821
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 66,
        columnNumber: 53
    }, this);
}
_c44 = BankFunding;
function AddStepper({ step }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "add-stepper",
        children: [
            "Amount",
            "Bank",
            "Dial code",
            "Done"
        ].map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: i + 1 === step ? "current" : i + 1 < step ? "done" : "",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: i + 1 < step ? "✓" : i + 1
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 67,
                        columnNumber: 193
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: x
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 67,
                        columnNumber: 218
                    }, this),
                    i < 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {}, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 67,
                        columnNumber: 234
                    }, this)
                ]
            }, x, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 67,
                columnNumber: 128
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 67,
        columnNumber: 50
    }, this);
}
_c45 = AddStepper;
function UssdAmount({ amount, setAmount, next }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddLayout, {
        aside: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FundingSummary, {
            amount: amount,
            method: "USSD",
            fee: "Free",
            total: "₦50,000.00"
        }, void 0, false, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 68,
            columnNumber: 128
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddStepper, {
                step: 1
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 68,
                columnNumber: 207
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "How much do you want to add?"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 68,
                columnNumber: 229
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "You will dial a code from the phone number linked to your bank account."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 68,
                columnNumber: 266
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: [
                    "Amount",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: `₦${Number(amount).toLocaleString()}.00`,
                        onChange: (e)=>setAmount(e.target.value.replace(/\D/g, "").slice(0, -2))
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 68,
                        columnNumber: 357
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Minimum ₦100 · Maximum ₦200,000 per USSD payment"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 68,
                        columnNumber: 484
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 68,
                columnNumber: 344
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "add-amounts",
                children: [
                    5000,
                    10000,
                    20000,
                    50000
                ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: amount === String(n) ? "selected" : "",
                        onClick: ()=>setAmount(String(n)),
                        children: [
                            "₦",
                            n.toLocaleString()
                        ]
                    }, n, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 68,
                        columnNumber: 617
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 68,
                columnNumber: 555
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "add-primary",
                onClick: next,
                children: "Continue"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 68,
                columnNumber: 751
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 68,
        columnNumber: 110
    }, this);
}
_c46 = UssdAmount;
function UssdBanks({ bank, choose }) {
    const banks = [
        [
            "GT",
            "GTBank",
            "*737#"
        ],
        [
            "AB",
            "Access Bank",
            "*901#"
        ],
        [
            "ZB",
            "Zenith Bank",
            "*966#"
        ],
        [
            "FB",
            "First Bank",
            "*894#"
        ],
        [
            "UB",
            "UBA",
            "*919#"
        ],
        [
            "FD",
            "Fidelity Bank",
            "*770#"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddLayout, {
        aside: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FundingSummary, {
            amount: "50000",
            method: `USSD · ${bank}`,
            fee: "Free",
            total: "₦50,000.00"
        }, void 0, false, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 69,
            columnNumber: 274
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddStepper, {
                step: 2
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 69,
                columnNumber: 364
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Choose your bank"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 69,
                columnNumber: 386
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Pick the bank linked to the phone number you will dial from."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 69,
                columnNumber: 411
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ussd-banks",
                children: banks.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: bank === x[1] ? "selected" : "",
                        onClick: ()=>choose(x[1]),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: x[0]
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 69,
                                columnNumber: 604
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: x[1]
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 69,
                                        columnNumber: 623
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: x[2]
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 69,
                                        columnNumber: 636
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 69,
                                columnNumber: 617
                            }, this)
                        ]
                    }, x[1], true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 69,
                        columnNumber: 520
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 69,
                columnNumber: 478
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                className: "bank-help",
                children: "Don't see your bank? Use a bank transfer or card instead."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 69,
                columnNumber: 681
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 69,
        columnNumber: 256
    }, this);
}
_c47 = UssdBanks;
function UssdCode({ bank, done, change }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddLayout, {
        aside: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FundingSummary, {
            amount: "50000",
            method: `USSD · ${bank}`,
            fee: "Free",
            total: "₦50,000.00"
        }, void 0, false, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 70,
            columnNumber: 108
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddStepper, {
                step: 3
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 70,
                columnNumber: 198
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Dial this code"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 70,
                columnNumber: 220
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Use the phone number registered with your bank."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 70,
                columnNumber: 243
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "bank-name",
                children: [
                    "Bank: ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: bank
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 70,
                        columnNumber: 328
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 70,
                columnNumber: 297
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "ussd-code",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: "*737*000*4829#"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 70,
                        columnNumber: 372
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                        name: "add-copy",
                        size: 20
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 70,
                        columnNumber: 393
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Code expires in 04:59"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 70,
                        columnNumber: 426
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 70,
                columnNumber: 345
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NumberedSteps, {
                items: [
                    "Dial the code on your phone.",
                    "Confirm the amount and enter your bank PIN when asked.",
                    "Come back here — we'll confirm the payment automatically."
                ]
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 70,
                columnNumber: 468
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "add-actions",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: done,
                        children: "I've completed the payment"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 70,
                        columnNumber: 671
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: change,
                        children: "Choose another bank"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 70,
                        columnNumber: 734
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 70,
                columnNumber: 642
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 70,
        columnNumber: 90
    }, this);
}
_c48 = UssdCode;
function QrFunding() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AddLayout, {
        aside: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "How it works"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 71,
                    columnNumber: 49
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NumberedSteps, {
                    items: [
                        "Show or share your QR code.",
                        "The payer scans it with SharpPay or a supported bank app.",
                        "The money lands in your wallet instantly."
                    ]
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 71,
                    columnNumber: 70
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 71,
            columnNumber: 47
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "qr-content",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "qr-box",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/web/add-money-qr.svg",
                            alt: "SharpPay payment QR code"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 71,
                            columnNumber: 287
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/web/add-qr-bolt.svg",
                                alt: ""
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 71,
                                columnNumber: 355
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 71,
                            columnNumber: 352
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 71,
                    columnNumber: 263
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Scan to pay Chidinma Okafor"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 71,
                    columnNumber: 405
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "SharpPay · 801 234 5678"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 71,
                    columnNumber: 441
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    children: [
                        "Amount (optional)",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            placeholder: "Any amount"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 71,
                            columnNumber: 495
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 71,
                    columnNumber: 471
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "qr-actions",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>window.print(),
                            children: "Download QR"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 71,
                            columnNumber: 564
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>navigator.clipboard?.writeText("SharpPay · 801 234 5678"),
                            children: "Share"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 71,
                            columnNumber: 621
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 71,
                    columnNumber: 536
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 71,
            columnNumber: 235
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 71,
        columnNumber: 29
    }, this);
}
_c49 = QrFunding;
function FundingSummary({ amount, method, fee, total, note }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Funding summary"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 72,
                columnNumber: 133
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                className: "funding-summary",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Amount"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 72,
                        columnNumber: 189
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: [
                            "₦",
                            Number(amount).toLocaleString(),
                            ".00"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 72,
                        columnNumber: 204
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Method"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 72,
                        columnNumber: 250
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: method
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 72,
                        columnNumber: 265
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Fee"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 72,
                        columnNumber: 282
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: fee
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 72,
                        columnNumber: 294
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: method === "Debit card" ? "Total charged" : "You'll receive"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 72,
                        columnNumber: 308
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: total
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 72,
                        columnNumber: 373
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 72,
                columnNumber: 157
            }, this),
            note && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "summary-note",
                children: [
                    "ⓘ   ",
                    note
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 72,
                columnNumber: 401
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 72,
        columnNumber: 131
    }, this);
}
_c50 = FundingSummary;
function NumberedSteps({ items }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
        className: "numbered-steps",
        children: items.map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: i + 1
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 73,
                        columnNumber: 118
                    }, this),
                    x
                ]
            }, x, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 73,
                columnNumber: 106
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 73,
        columnNumber: 57
    }, this);
}
_c51 = NumberedSteps;
function AddMoneyStatus({ view, setView, backHome }) {
    const success = view === "success", pending = view === "pending";
    const statusIcon = success ? "add-status-success" : pending ? "add-status-pending" : "add-status-failed";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "add-page add-status",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Add Money"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 74,
                        columnNumber: 322
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: "Add Money"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 74,
                        columnNumber: 346
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 74,
                columnNumber: 314
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "add-status-card " + view,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                            name: statusIcon,
                            size: 36
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 74,
                            columnNumber: 421
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 74,
                        columnNumber: 418
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: success ? "Money added" : pending ? "Waiting for your payment" : "Payment not completed"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 74,
                        columnNumber: 460
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: "₦50,000.00"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 74,
                        columnNumber: 551
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "USSD · GTBank"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 74,
                        columnNumber: 578
                    }, this),
                    pending ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "We'll credit your wallet as soon as the payment is confirmed. This usually takes less than a minute."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 74,
                                columnNumber: 617
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "add-progress",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 74,
                                    columnNumber: 759
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 74,
                                columnNumber: 729
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "add-status-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setView("success"),
                                        children: "Check status"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 74,
                                        columnNumber: 805
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: backHome,
                                        children: "Back to dashboard"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 74,
                                        columnNumber: 867
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 74,
                                columnNumber: 769
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 74,
                        columnNumber: 615
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: "Reference"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 74,
                                        columnNumber: 936
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: success ? "SPF-2611-4LQ8ZP" : "SPF-2611-7HD2QX"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 74,
                                        columnNumber: 954
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: success ? "Method" : "Reason"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 74,
                                        columnNumber: 1008
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: success ? "USSD · GTBank" : "USSD session expired"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 74,
                                        columnNumber: 1044
                                    }, this),
                                    success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                children: "New balance"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 74,
                                                columnNumber: 1113
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                children: "₦295,860.50"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 74,
                                                columnNumber: 1133
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 74,
                                        columnNumber: 1111
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 74,
                                columnNumber: 932
                            }, this),
                            !success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Your bank didn't confirm the payment before the USSD session expired. You have not been charged."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 74,
                                columnNumber: 1173
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "add-status-primary",
                                onClick: ()=>setView(success ? "landing" : "ussd"),
                                children: success ? "View details" : "Try again"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 74,
                                columnNumber: 1282
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "add-status-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setView("landing"),
                                        children: success ? "Add more money" : "Contact support"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 74,
                                        columnNumber: 1450
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: backHome,
                                        children: "Back to dashboard"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 74,
                                        columnNumber: 1544
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 74,
                                columnNumber: 1414
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 74,
                        columnNumber: 930
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 74,
                columnNumber: 373
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 74,
        columnNumber: 277
    }, this);
}
_c52 = AddMoneyStatus;
const cardActivity = [
    [
        "card-tv",
        "Netflix",
        "10 Nov · Subscription",
        "−₦4,400.00",
        "Successful"
    ],
    [
        "card-store",
        "Jumia",
        "8 Nov · Shopping",
        "−₦18,650.00",
        "Successful"
    ],
    [
        "card-gift",
        "Spotify",
        "5 Nov · Subscription",
        "−₦1,300.00",
        "Successful"
    ],
    [
        "card-clock",
        "Bolt",
        "4 Nov · Transport",
        "−₦3,200.00",
        "Successful"
    ]
];
function CardsFlow() {
    _s4();
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("overview");
    const [frozen, setFrozen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (view === "details") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardDetails, {
        back: ()=>setView("overview")
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 77,
        columnNumber: 140
    }, this);
    if (view === "transactions") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardTransactions, {
        back: ()=>setView("overview")
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 77,
        columnNumber: 218
    }, this);
    if (view === "settings") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardSettings, {
        back: ()=>setView("overview")
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 77,
        columnNumber: 297
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardsOverview, {
        frozen: frozen,
        toggleFrozen: ()=>setFrozen((v)=>!v),
        setView: setView
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 77,
        columnNumber: 351
    }, this);
}
_s4(CardsFlow, "kH3Qi1MsCvL8lSmErHOTdwQ/Ths=");
_c53 = CardsFlow;
function CardsOverview({ frozen, toggleFrozen, setView }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cards-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "cards-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                children: "Cards"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 78,
                                columnNumber: 195
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Your virtual card for safe online payments."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 78,
                                columnNumber: 209
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 78,
                        columnNumber: 190
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setView("settings"),
                        children: "Card settings"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 78,
                        columnNumber: 265
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 78,
                columnNumber: 156
            }, this),
            frozen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "frozen-banner",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                            name: "card-freeze"
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 78,
                            columnNumber: 381
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 78,
                        columnNumber: 378
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Your card is frozen"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 78,
                                columnNumber: 417
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Online payments and subscriptions will be declined until you unfreeze it."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 78,
                                columnNumber: 443
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 78,
                        columnNumber: 411
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: toggleFrozen,
                        children: "Unfreeze card"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 78,
                        columnNumber: 538
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 78,
                columnNumber: 347
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "cards-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "virtual-card-panel",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card-overview-top",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PaymentCard, {
                                        frozen: frozen
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 78,
                                        columnNumber: 701
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "card-info",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                children: "Virtual card"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 78,
                                                columnNumber: 758
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                className: frozen ? "frozen" : "",
                                                children: frozen ? "Frozen" : "Active"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 78,
                                                columnNumber: 779
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Card type"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 849
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: "Virtual · NGN"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 867
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Funding source"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 889
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: "SharpPay wallet"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 912
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                        children: "Monthly limit"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 936
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                        children: "₦32,450 of ₦100,000 used"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 958
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 78,
                                                columnNumber: 845
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "card-limit",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 78,
                                                    columnNumber: 1024
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 78,
                                                columnNumber: 996
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 78,
                                        columnNumber: 731
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 78,
                                columnNumber: 666
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setView("details"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                    name: "card-eye"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 78,
                                                    columnNumber: 1120
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 78,
                                                columnNumber: 1117
                                            }, this),
                                            "Show details"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 78,
                                        columnNumber: 1076
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: toggleFrozen,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                    name: "card-freeze"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 78,
                                                    columnNumber: 1202
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 78,
                                                columnNumber: 1199
                                            }, this),
                                            frozen ? "Unfreeze" : "Freeze",
                                            " card"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 78,
                                        columnNumber: 1168
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setView("transactions"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                    name: "card-activity"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 78,
                                                    columnNumber: 1323
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 78,
                                                columnNumber: 1320
                                            }, this),
                                            "Transactions"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 78,
                                        columnNumber: 1274
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setView("settings"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                    name: "card-settings"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 78,
                                                    columnNumber: 1421
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 78,
                                                columnNumber: 1418
                                            }, this),
                                            "Settings"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 78,
                                        columnNumber: 1376
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 78,
                                columnNumber: 1046
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card-note",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                        name: "card-shield",
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 78,
                                        columnNumber: 1503
                                    }, this),
                                    "Use this card for online shopping and subscriptions. It spends directly from your SharpPay wallet."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 78,
                                columnNumber: 1476
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 78,
                        columnNumber: 626
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RecentCardActivity, {
                        viewAll: ()=>setView("transactions")
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 78,
                        columnNumber: 1653
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 78,
                columnNumber: 598
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 78,
        columnNumber: 128
    }, this);
}
_c54 = CardsOverview;
function PaymentCard({ frozen = false, details = false, small = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "payment-card " + (frozen ? "is-frozen " : "") + (small ? "small" : ""),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Logo, {
                        dark: true
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 79,
                        columnNumber: 206
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: "VIRTUAL · NGN"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 79,
                        columnNumber: 218
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 79,
                columnNumber: 198
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 79,
                columnNumber: 253
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                children: details ? "5399 4128 7730 4821" : "••••  ••••  ••••  4821"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 79,
                columnNumber: 257
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "CARD HOLDER"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 79,
                                columnNumber: 334
                            }, this),
                            "CHIDINMA OKAFOR"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 79,
                        columnNumber: 328
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "EXPIRES"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 79,
                                columnNumber: 388
                            }, this),
                            "08/28"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 79,
                        columnNumber: 382
                    }, this),
                    details && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "CVV"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 79,
                                columnNumber: 438
                            }, this),
                            "123"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 79,
                        columnNumber: 432
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 79,
                columnNumber: 320
            }, this),
            frozen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                        name: "card-freeze",
                        size: 18
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 79,
                        columnNumber: 489
                    }, this),
                    "Card frozen"
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 79,
                columnNumber: 485
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 79,
        columnNumber: 121
    }, this);
}
_c55 = PaymentCard;
function RecentCardActivity({ viewAll }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "recent-card-activity",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Recent activity"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 80,
                        columnNumber: 114
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: viewAll,
                        children: [
                            "View all ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                name: "card-chevron-right",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 80,
                                columnNumber: 173
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 80,
                        columnNumber: 138
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 80,
                columnNumber: 106
            }, this),
            cardActivity.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                name: x[0],
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 80,
                                columnNumber: 274
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 80,
                            columnNumber: 271
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: x[1]
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 80,
                                    columnNumber: 313
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: x[2]
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 80,
                                    columnNumber: 326
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 80,
                            columnNumber: 307
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: x[3]
                        }, void 0, false, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 80,
                            columnNumber: 354
                        }, this)
                    ]
                }, x[1], true, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 80,
                    columnNumber: 255
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 80,
        columnNumber: 66
    }, this);
}
_c56 = RecentCardActivity;
function CardsTitle({ title, back, action }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "cards-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: back,
                children: "←"
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 81,
                columnNumber: 128
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Cards"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 81,
                        columnNumber: 167
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 81,
                        columnNumber: 187
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 81,
                columnNumber: 161
            }, this),
            action
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 81,
        columnNumber: 96
    }, this);
}
_c57 = CardsTitle;
function CardDetails({ back }) {
    const rows = [
        [
            "Card number",
            "5399 4128 7730 4821"
        ],
        [
            "Expiry date",
            "08/28"
        ],
        [
            "CVV",
            "123"
        ],
        [
            "Name on card",
            "CHIDINMA OKAFOR"
        ],
        [
            "Billing address",
            "12 Allen Avenue, Ikeja, Lagos 100271"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cards-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardsTitle, {
                title: "Card details",
                back: back,
                action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "cards-header-action",
                    children: "Hide details"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 82,
                    columnNumber: 317
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 82,
                columnNumber: 264
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "details-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PaymentCard, {
                                details: true
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 82,
                                columnNumber: 416
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "card-warning",
                                children: [
                                    "ⓘ   Only enter your card details on websites you trust.",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 82,
                                        columnNumber: 526
                                    }, this),
                                    "      SharpPay will never ask for your CVV."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 82,
                                columnNumber: 438
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 82,
                        columnNumber: 411
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "card-information",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Card information"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 82,
                                columnNumber: 642
                            }, this),
                            rows.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: x[0]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 82,
                                                    columnNumber: 702
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: x[1]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 82,
                                                    columnNumber: 723
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 82,
                                            columnNumber: 696
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>navigator.clipboard?.writeText(x[1]),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                    name: "add-copy",
                                                    size: 18
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 82,
                                                    columnNumber: 802
                                                }, this),
                                                "Copy"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 82,
                                            columnNumber: 743
                                        }, this)
                                    ]
                                }, x[0], true, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 82,
                                    columnNumber: 680
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 82,
                        columnNumber: 604
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 82,
                columnNumber: 381
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 82,
        columnNumber: 236
    }, this);
}
_c58 = CardDetails;
function CardTransactions({ back }) {
    _s5();
    const rows = [
        [
            "card-tv",
            "Netflix",
            "10 Nov 2026, 06:00",
            "−₦4,400.00",
            "Successful",
            "Subscription"
        ],
        [
            "card-store",
            "Jumia",
            "8 Nov 2026, 06:00",
            "−₦18,650.00",
            "Successful",
            "Shopping"
        ],
        [
            "card-gift",
            "Spotify",
            "5 Nov 2026, 06:00",
            "−₦1,300.00",
            "Successful",
            "Subscription"
        ],
        [
            "card-clock",
            "Bolt",
            "4 Nov 2026, 06:00",
            "−₦3,200.00",
            "Successful",
            "Transport"
        ],
        [
            "card-store",
            "AliExpress",
            "3 Nov 2026, 22:10",
            "−₦25,000.00",
            "Declined",
            "Shopping"
        ],
        [
            "phone",
            "Apple",
            "1 Nov 2026, 11:30",
            "+₦1,900.00",
            "Refunded",
            "Shopping"
        ],
        [
            "card-store",
            "Chowdeck",
            "31 Oct 2026, 20:15",
            "−₦5,900.00",
            "Successful",
            "Shopping"
        ]
    ];
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cards-page card-transactions-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardsTitle, {
                title: "Card transactions",
                back: back,
                action: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "cards-header-action",
                    children: "Download statement"
                }, void 0, false, {
                    fileName: "[project]/src/application/SharpPayApp.tsx",
                    lineNumber: 83,
                    columnNumber: 791
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 83,
                columnNumber: 733
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "cards-subtitle",
                children: "Payments made with your virtual card ••4821."
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 83,
                columnNumber: 861
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "transaction-tools",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            "All",
                            "Successful",
                            "Declined",
                            "Refunded"
                        ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: filter === x ? "active" : "",
                                onClick: ()=>setFilter(x),
                                children: x
                            }, x, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 83,
                                columnNumber: 1030
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 83,
                        columnNumber: 974
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "month-filter",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                name: "calendar",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 83,
                                columnNumber: 1161
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "November 2026"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 83,
                                columnNumber: 1194
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                name: "chevron-down",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 83,
                                columnNumber: 1220
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 83,
                        columnNumber: 1128
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 83,
                columnNumber: 939
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "card-table",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Merchant"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 83,
                                columnNumber: 1312
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Date"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 83,
                                columnNumber: 1333
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Status"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 83,
                                columnNumber: 1350
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Amount"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 83,
                                columnNumber: 1369
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 83,
                        columnNumber: 1304
                    }, this),
                    rows.filter((x)=>filter === "All" || x[4] === filter).map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "merchant",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: x[0],
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 83,
                                                columnNumber: 1497
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 83,
                                            columnNumber: 1494
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: [
                                                x[1],
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: x[5]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 83,
                                                    columnNumber: 1539
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 83,
                                            columnNumber: 1530
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 83,
                                    columnNumber: 1467
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: x[2]
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 83,
                                    columnNumber: 1571
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                    className: x[4].toLowerCase(),
                                    children: x[4]
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 83,
                                    columnNumber: 1590
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    className: x[4] === "Refunded" ? "credit" : "",
                                    children: x[3]
                                }, void 0, false, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 83,
                                    columnNumber: 1636
                                }, this)
                            ]
                        }, x[1], true, {
                            fileName: "[project]/src/application/SharpPayApp.tsx",
                            lineNumber: 83,
                            columnNumber: 1451
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 83,
                columnNumber: 1272
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 83,
        columnNumber: 682
    }, this);
}
_s5(CardTransactions, "XW3BZCYItYjS17iuPOMFFxus15Y=");
_c59 = CardTransactions;
function Toggle({ on, set }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        className: "card-toggle " + (on ? "on" : ""),
        onClick: set,
        "aria-pressed": on,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
            fileName: "[project]/src/application/SharpPayApp.tsx",
            lineNumber: 84,
            columnNumber: 140
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 84,
        columnNumber: 60
    }, this);
}
_c60 = Toggle;
function CardSettings({ back }) {
    _s6();
    const [online, setOnline] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [international, setInternational] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [subscriptions, setSubscriptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "cards-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CardsTitle, {
                title: "Card settings",
                back: back
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 85,
                columnNumber: 228
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "settings-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "card-settings-panel",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Payment controls"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 347
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "setting-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: "Online payments"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 85,
                                                columnNumber: 407
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: "Allow payments on websites and apps."
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 85,
                                                columnNumber: 429
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 401
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                        on: online,
                                        set: ()=>setOnline((v)=>!v)
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 487
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 372
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "setting-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: "International payments"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 85,
                                                columnNumber: 576
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: "Allow payments in foreign currencies."
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 85,
                                                columnNumber: 605
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 570
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                        on: international,
                                        set: ()=>setInternational((v)=>!v)
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 664
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 541
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "setting-row",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: "Subscriptions"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 85,
                                                columnNumber: 767
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: "Allow recurring charges like streaming services."
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 85,
                                                columnNumber: 787
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 761
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Toggle, {
                                        on: subscriptions,
                                        set: ()=>setSubscriptions((v)=>!v)
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 857
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 732
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "limit-heading",
                                children: "Spending limit"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 925
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                children: [
                                    "Monthly limit",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        defaultValue: "₦100,000.00"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 994
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: "You've spent ₦32,450.00 this month."
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 1029
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 974
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "delete-card",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: "Delete card"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 85,
                                                columnNumber: 1127
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: "This is permanent. Active subscriptions on this card will fail."
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 85,
                                                columnNumber: 1145
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 1121
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        children: "Delete card"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 1230
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 1092
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "settings-actions",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        children: "Save changes"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 1298
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: back,
                                        children: "Cancel"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 1327
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 1264
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 85,
                        columnNumber: 306
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "settings-card-preview",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PaymentCard, {}, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 1422
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: "Virtual card ••4821"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 1444
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "Active"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 85,
                                        columnNumber: 1470
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 85,
                                columnNumber: 1436
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 85,
                        columnNumber: 1381
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 85,
                columnNumber: 275
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 85,
        columnNumber: 200
    }, this);
}
_s6(CardSettings, "+L2+5XVGdv1jZSSZRHT0G4HG+Fk=");
_c61 = CardSettings;
function Home({ setActive }) {
    const qa = [
        [
            "user",
            "To SharpPay",
            "Transfers"
        ],
        [
            "bank",
            "To bank",
            "Transfers"
        ],
        [
            "phone",
            "Airtime",
            "Bills Payment"
        ],
        [
            "wifi",
            "Data",
            "Bills Payment"
        ],
        [
            "electricity",
            "Electricity",
            "Bills Payment"
        ],
        [
            "tv",
            "Cable TV",
            "Bills Payment"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "dash",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "dash-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                children: "Good morning, Chidinma"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 343
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Here's what's happening with your money today."
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 374
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 86,
                        columnNumber: 338
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                name: "calendar",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 449
                            }, this),
                            "Wed, 11 Nov 2026"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 86,
                        columnNumber: 443
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 86,
                columnNumber: 311
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overview",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "balance",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "balance-top",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "balance-label",
                                        children: [
                                            "Available balance ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: "eye",
                                                size: 20
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 641
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 591
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: "wallet",
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 683
                                            }, this),
                                            "NGN wallet"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 676
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 562
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "balance-main",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "₦245,860.50"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 768
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "Account no. ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: "801 234 5678"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 803
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: "copy",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 822
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 788
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 738
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setActive("Add Money"),
                                                children: "Add Money"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 875
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setActive("Transfers"),
                                                children: "Transfer"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 938
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 870
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "Money in · Nov",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                        children: "+₦75,000.00"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 86,
                                                        columnNumber: 1029
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 1009
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    "Money out · Nov",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                        children: "−₦42,300.00"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                                        lineNumber: 86,
                                                        columnNumber: 1075
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 1054
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1006
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 861
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 86,
                        columnNumber: 537
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "quick",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Quick actions"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 1143
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: qa.map(([i, l, a])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setActive(a),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                    name: i
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 86,
                                                    columnNumber: 1235
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 1232
                                            }, this),
                                            l
                                        ]
                                    }, l, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1189
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 1165
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 86,
                        columnNumber: 1120
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 86,
                columnNumber: 511
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "activity",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "transactions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Recent transactions"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1351
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setActive("Transactions"),
                                        children: "View all  ›"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1379
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 1343
                            }, this),
                            tx.map(([i, t, m, a, c])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "tx",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: c,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: i === "↓" ? "down" : "up"
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 86,
                                                columnNumber: 1529
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 86,
                                            columnNumber: 1512
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: t
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 86,
                                                    columnNumber: 1573
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: m
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 86,
                                                    columnNumber: 1583
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 86,
                                            columnNumber: 1567
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            className: c,
                                            children: a
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 86,
                                            columnNumber: 1608
                                        }, this)
                                    ]
                                }, t, true, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 86,
                                    columnNumber: 1484
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 86,
                        columnNumber: 1313
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "promos",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Fund your wallet in seconds"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1689
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Bank transfer, card, USSD or cash at a SharpPay agent."
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1725
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setActive("Add Money"),
                                        children: "Add money"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1786
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 1680
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        children: "Shop online with a virtual card"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1868
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Create a card in minutes. Freeze or unfreeze it anytime."
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1908
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setActive("Cards"),
                                        children: "View cards"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 86,
                                        columnNumber: 1971
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 86,
                                columnNumber: 1859
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 86,
                        columnNumber: 1656
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 86,
                columnNumber: 1287
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 86,
        columnNumber: 289
    }, this);
}
_c62 = Home;
function BillsPayment() {
    const categories = [
        [
            "phone",
            "Airtime",
            "All networks"
        ],
        [
            "wifi",
            "Data",
            "Daily to monthly plans"
        ],
        [
            "electricity",
            "Electricity",
            "Prepaid and postpaid"
        ],
        [
            "tv",
            "Cable TV",
            "DStv, GOtv and more"
        ],
        [
            "bills-grid",
            "More",
            "Internet, water, tolls"
        ]
    ];
    const saved = [
        [
            "IE",
            "Ikeja Electric · Prepaid",
            "Meter 4501 2236 789"
        ],
        [
            "MT",
            "MTN Airtime",
            "0801 234 5678"
        ],
        [
            "DS",
            "DStv Compact",
            "Smartcard 7023 4556 891"
        ]
    ];
    const recent = [
        [
            "electricity",
            "Ikeja Electric",
            "Yesterday, 19:42",
            "−₦10,100.00"
        ],
        [
            "phone",
            "MTN airtime",
            "Yesterday, 12:05",
            "−₦2,000.00"
        ],
        [
            "tv",
            "DStv Compact",
            "1 Nov, 08:30",
            "−₦15,800.00"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bills-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "bills-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: "Bills Payment"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 87,
                        columnNumber: 672
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Pay for airtime, data, electricity, TV and more."
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 87,
                        columnNumber: 694
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 87,
                columnNumber: 638
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bill-categories",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Categories"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 87,
                        columnNumber: 795
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: categories.map(([icon, title, copy])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                            name: icon
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 87,
                                            columnNumber: 879
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 87,
                                        columnNumber: 876
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: title
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 87,
                                                columnNumber: 908
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: copy
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 87,
                                                columnNumber: 922
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 87,
                                        columnNumber: 902
                                    }, this)
                                ]
                            }, title, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 87,
                                columnNumber: 856
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 87,
                        columnNumber: 814
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 87,
                columnNumber: 758
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bills-lower",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "saved-billers",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Saved billers"
                            }, void 0, false, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 87,
                                columnNumber: 1041
                            }, this),
                            saved.map(([initials, title, meta])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            children: initials
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 87,
                                            columnNumber: 1119
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 1142
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: meta
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 1156
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 87,
                                            columnNumber: 1136
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: [
                                                "Pay ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                    name: "card-chevron-right",
                                                    size: 18
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 1196
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 87,
                                            columnNumber: 1184
                                        }, this)
                                    ]
                                }, title, true, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 87,
                                    columnNumber: 1099
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 87,
                        columnNumber: 1006
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "recent-bill-payments",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "Recent payments"
                                    }, void 0, false, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 87,
                                        columnNumber: 1317
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        children: [
                                            "View all ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: "card-chevron-right",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 87,
                                                columnNumber: 1358
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/application/SharpPayApp.tsx",
                                        lineNumber: 87,
                                        columnNumber: 1341
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                lineNumber: 87,
                                columnNumber: 1309
                            }, this),
                            recent.map(([icon, title, date, amount])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: icon,
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/application/SharpPayApp.tsx",
                                                lineNumber: 87,
                                                columnNumber: 1479
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 87,
                                            columnNumber: 1476
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 1518
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: date
                                                }, void 0, false, {
                                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                                    lineNumber: 87,
                                                    columnNumber: 1532
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 87,
                                            columnNumber: 1512
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: amount
                                        }, void 0, false, {
                                            fileName: "[project]/src/application/SharpPayApp.tsx",
                                            lineNumber: 87,
                                            columnNumber: 1560
                                        }, this)
                                    ]
                                }, title, true, {
                                    fileName: "[project]/src/application/SharpPayApp.tsx",
                                    lineNumber: 87,
                                    columnNumber: 1459
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 87,
                        columnNumber: 1269
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 87,
                columnNumber: 977
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 87,
        columnNumber: 610
    }, this);
}
_c63 = BillsPayment;
function Feature({ active }) {
    if (active === "Bills Payment") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$bills$2f$BillsFlow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BillsFlow"], {}, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 88,
        columnNumber: 79
    }, this);
    const copy = {
        Transfers: [
            "Send money",
            "Transfer to a SharpPay user or any Nigerian bank."
        ],
        "Add Money": [
            "Add money",
            "Fund your wallet using bank transfer, card or USSD."
        ],
        Cards: [
            "Your cards",
            "Create and manage virtual and physical cards."
        ],
        Settings: [
            "Settings & account",
            "Manage your profile, security and notification preferences."
        ],
        "Help & Support": [
            "Help & support",
            "Find answers or raise a complaint with our support team."
        ]
    };
    const [t, b] = copy[active] || [
        active,
        "Manage your account."
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "feature",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: t
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 88,
                columnNumber: 640
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: b
            }, void 0, false, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 88,
                columnNumber: 652
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: "ϟ"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 88,
                        columnNumber: 671
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: t
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 88,
                        columnNumber: 679
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: b
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 88,
                        columnNumber: 691
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: "Get started"
                    }, void 0, false, {
                        fileName: "[project]/src/application/SharpPayApp.tsx",
                        lineNumber: 88,
                        columnNumber: 701
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/application/SharpPayApp.tsx",
                lineNumber: 88,
                columnNumber: 662
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 88,
        columnNumber: 615
    }, this);
}
_c64 = Feature;
function SharpPayApp() {
    _s7();
    const [screen, setScreen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("welcome");
    if (screen === "login") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Login, {
        go: setScreen
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 89,
        columnNumber: 110
    }, this);
    if (screen === "register") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Register, {
        go: setScreen
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 89,
        columnNumber: 164
    }, this);
    if (screen === "verify") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Verify, {
        go: setScreen
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 89,
        columnNumber: 219
    }, this);
    if (screen === "forgot") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Forgot, {
        go: setScreen
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 89,
        columnNumber: 272
    }, this);
    if (screen === "reset") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Reset, {
        go: setScreen
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 89,
        columnNumber: 324
    }, this);
    if (screen === "success") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Success, {
        go: setScreen
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 89,
        columnNumber: 377
    }, this);
    if (screen === "dashboard") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Dashboard, {
        go: setScreen
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 89,
        columnNumber: 434
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Welcome, {
        go: setScreen
    }, void 0, false, {
        fileName: "[project]/src/application/SharpPayApp.tsx",
        lineNumber: 89,
        columnNumber: 469
    }, this);
}
_s7(SharpPayApp, "Zaky0JmYltpOsSOzcdTcjynCWJI=");
_c65 = SharpPayApp;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15, _c16, _c17, _c18, _c19, _c20, _c21, _c22, _c23, _c24, _c25, _c26, _c27, _c28, _c29, _c30, _c31, _c32, _c33, _c34, _c35, _c36, _c37, _c38, _c39, _c40, _c41, _c42, _c43, _c44, _c45, _c46, _c47, _c48, _c49, _c50, _c51, _c52, _c53, _c54, _c55, _c56, _c57, _c58, _c59, _c60, _c61, _c62, _c63, _c64, _c65;
__turbopack_context__.k.register(_c, "SidebarIcon");
__turbopack_context__.k.register(_c1, "Logo");
__turbopack_context__.k.register(_c2, "Card");
__turbopack_context__.k.register(_c3, "Art");
__turbopack_context__.k.register(_c4, "Header");
__turbopack_context__.k.register(_c5, "Foot");
__turbopack_context__.k.register(_c6, "Welcome");
__turbopack_context__.k.register(_c7, "Option");
__turbopack_context__.k.register(_c8, "Login");
__turbopack_context__.k.register(_c9, "Field");
__turbopack_context__.k.register(_c10, "Register");
__turbopack_context__.k.register(_c11, "AuthFlow");
__turbopack_context__.k.register(_c12, "Verify");
__turbopack_context__.k.register(_c13, "Forgot");
__turbopack_context__.k.register(_c14, "Reset");
__turbopack_context__.k.register(_c15, "Success");
__turbopack_context__.k.register(_c16, "Dashboard");
__turbopack_context__.k.register(_c17, "SearchPanel");
__turbopack_context__.k.register(_c18, "NotificationPanel");
__turbopack_context__.k.register(_c19, "ProfilePanel");
__turbopack_context__.k.register(_c20, "TransferFlow");
__turbopack_context__.k.register(_c21, "TransferTitle");
__turbopack_context__.k.register(_c22, "Stepper");
__turbopack_context__.k.register(_c23, "TransferLanding");
__turbopack_context__.k.register(_c24, "TransferLimits");
__turbopack_context__.k.register(_c25, "RecipientForm");
__turbopack_context__.k.register(_c26, "Beneficiaries");
__turbopack_context__.k.register(_c27, "BankPicker");
__turbopack_context__.k.register(_c28, "AccountDetails");
__turbopack_context__.k.register(_c29, "Verified");
__turbopack_context__.k.register(_c30, "AmountForm");
__turbopack_context__.k.register(_c31, "Review");
__turbopack_context__.k.register(_c32, "PinConfirm");
__turbopack_context__.k.register(_c33, "Actions");
__turbopack_context__.k.register(_c34, "TransferSummary");
__turbopack_context__.k.register(_c35, "PayingFrom");
__turbopack_context__.k.register(_c36, "TransferStatus");
__turbopack_context__.k.register(_c37, "TransferReceipt");
__turbopack_context__.k.register(_c38, "AddMoneyFlow");
__turbopack_context__.k.register(_c39, "AddMoneyTitle");
__turbopack_context__.k.register(_c40, "AddMoneyLanding");
__turbopack_context__.k.register(_c41, "AddLayout");
__turbopack_context__.k.register(_c42, "CashDeposit");
__turbopack_context__.k.register(_c43, "CardFunding");
__turbopack_context__.k.register(_c44, "BankFunding");
__turbopack_context__.k.register(_c45, "AddStepper");
__turbopack_context__.k.register(_c46, "UssdAmount");
__turbopack_context__.k.register(_c47, "UssdBanks");
__turbopack_context__.k.register(_c48, "UssdCode");
__turbopack_context__.k.register(_c49, "QrFunding");
__turbopack_context__.k.register(_c50, "FundingSummary");
__turbopack_context__.k.register(_c51, "NumberedSteps");
__turbopack_context__.k.register(_c52, "AddMoneyStatus");
__turbopack_context__.k.register(_c53, "CardsFlow");
__turbopack_context__.k.register(_c54, "CardsOverview");
__turbopack_context__.k.register(_c55, "PaymentCard");
__turbopack_context__.k.register(_c56, "RecentCardActivity");
__turbopack_context__.k.register(_c57, "CardsTitle");
__turbopack_context__.k.register(_c58, "CardDetails");
__turbopack_context__.k.register(_c59, "CardTransactions");
__turbopack_context__.k.register(_c60, "Toggle");
__turbopack_context__.k.register(_c61, "CardSettings");
__turbopack_context__.k.register(_c62, "Home");
__turbopack_context__.k.register(_c63, "BillsPayment");
__turbopack_context__.k.register(_c64, "Feature");
__turbopack_context__.k.register(_c65, "SharpPayApp");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/bills/BillsFlow.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BillsFlow",
    ()=>BillsFlow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/shared/ui/AssetIcon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
const mockBills = {
    airtime: {
        kind: "airtime",
        initials: "MT",
        biller: "MTN Airtime",
        accountLabel: "Phone number",
        accountValue: "0801 234 5678",
        amount: 2000,
        fee: 0,
        customer: "Chidinma Okafor"
    },
    data: {
        kind: "data",
        initials: "MT",
        biller: "MTN Data",
        accountLabel: "Phone number",
        accountValue: "0801 234 5678",
        amount: 3500,
        fee: 0,
        plan: "10GB · 30 days",
        customer: "Chidinma Okafor"
    },
    electricity: {
        kind: "electricity",
        initials: "IE",
        biller: "Ikeja Electric · Prepaid",
        accountLabel: "Meter number",
        accountValue: "4501 2236 789",
        amount: 10000,
        fee: 100,
        customer: "CHIDINMA OKAFOR",
        token: "4521 8890 1123 6654 2201"
    },
    cable: {
        kind: "cable",
        initials: "DS",
        biller: "DStv Compact",
        accountLabel: "Smartcard number",
        accountValue: "7023 4556 891",
        amount: 15800,
        fee: 0,
        plan: "DStv Compact",
        customer: "Chidinma Okafor"
    }
};
const money = (value)=>`₦${value.toLocaleString()}.00`;
function BillsFlow() {
    _s();
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("landing");
    const [network, setNetwork] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("MTN");
    const [amount, setAmount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("2000");
    const [pin, setPin] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [bill, setBill] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(mockBills.electricity);
    const editView = bill.kind === "cable" ? "details" : bill.kind;
    const open = (target)=>{
        if (target === "airtime" || target === "data" || target === "electricity") setBill(mockBills[target]);
        if (target === "provider") setBill(mockBills.cable);
        if (target === "details") setBill(mockBills.electricity);
        setView(target);
    };
    const back = ()=>setView(view === "landing" ? "landing" : view === "review" ? editView : view === "details" ? bill.kind === "cable" ? "provider" : "electricity" : view === "pin" ? "review" : "landing");
    if (view === "landing") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Landing, {
        open: open
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 26,
        columnNumber: 36
    }, this);
    if (view === "more") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(More, {
        back: back,
        open: setView
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 27,
        columnNumber: 33
    }, this);
    if (view === "success" || view === "failed") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Status, {
        bill: bill,
        success: view === "success",
        again: ()=>setView(view === "success" ? "landing" : "pin")
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 28,
        columnNumber: 57
    }, this);
    if (view === "review") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Review, {
        bill: bill,
        back: back,
        next: ()=>setView("pin")
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 29,
        columnNumber: 35
    }, this);
    if (view === "pin") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Pin, {
        bill: bill,
        pin: pin,
        setPin: setPin,
        back: back,
        confirm: ()=>setView(pin === "0000" ? "failed" : "success")
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 30,
        columnNumber: 32
    }, this);
    if (view === "provider") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Provider, {
        back: back,
        choose: (provider)=>{
            setBill({
                ...mockBills.cable,
                initials: provider[0],
                biller: provider[1] === "DStv" ? "DStv Compact" : provider[1],
                plan: provider[1] === "DStv" ? "DStv Compact" : `${provider[1]} subscription`
            });
            setView("details");
        }
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 31,
        columnNumber: 37
    }, this);
    if (view === "details") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Details, {
        bill: bill,
        setBill: setBill,
        back: back,
        next: ()=>setView("review")
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 32,
        columnNumber: 36
    }, this);
    if (view === "data") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Data, {
        back: back,
        network: network,
        setNetwork: setNetwork,
        next: (draft)=>{
            setBill(draft);
            setView("review");
        }
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 33,
        columnNumber: 33
    }, this);
    if (view === "electricity") return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Electricity, {
        back: back,
        next: (draft)=>{
            setBill(draft);
            setView("details");
        }
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 34,
        columnNumber: 40
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Airtime, {
        back: back,
        network: network,
        setNetwork: setNetwork,
        amount: amount,
        setAmount: setAmount,
        next: ()=>{
            setBill({
                ...mockBills.airtime,
                initials: network === "9mobile" ? "9M" : network.slice(0, 2).toUpperCase(),
                biller: `${network} Airtime`,
                amount: Number(amount)
            });
            setView("review");
        }
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 35,
        columnNumber: 12
    }, this);
}
_s(BillsFlow, "t6PlHPq9kAbkHiohUAtmpXhhazw=");
_c = BillsFlow;
function Landing({ open }) {
    const categories = [
        [
            "phone",
            "Airtime",
            "All networks",
            "airtime"
        ],
        [
            "wifi",
            "Data",
            "Daily to monthly plans",
            "data"
        ],
        [
            "electricity",
            "Electricity",
            "Prepaid and postpaid",
            "electricity"
        ],
        [
            "tv",
            "Cable TV",
            "DStv, GOtv and more",
            "provider"
        ],
        [
            "bills-grid",
            "More",
            "Internet, water, tolls",
            "more"
        ]
    ];
    const saved = [
        [
            "IE",
            "Ikeja Electric · Prepaid",
            "Meter 4501 2236 789",
            "details"
        ],
        [
            "MT",
            "MTN Airtime",
            "0801 234 5678",
            "airtime"
        ],
        [
            "DS",
            "DStv Compact",
            "Smartcard 7023 4556 891",
            "provider"
        ]
    ];
    const recent = [
        [
            "electricity",
            "Ikeja Electric",
            "Yesterday, 19:42",
            "−₦10,100.00"
        ],
        [
            "phone",
            "MTN airtime",
            "Yesterday, 12:05",
            "−₦2,000.00"
        ],
        [
            "tv",
            "DStv Compact",
            "1 Nov, 08:30",
            "−₦15,800.00"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bills-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "bills-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: "Bills Payment"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 38,
                        columnNumber: 988
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Pay for airtime, data, electricity, TV and more."
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 38,
                        columnNumber: 1010
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 38,
                columnNumber: 954
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "bill-categories",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Categories"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 38,
                        columnNumber: 1111
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: categories.map(([icon, title, copy, target])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>open(target),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                            name: icon
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 38,
                                            columnNumber: 1236
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                        lineNumber: 38,
                                        columnNumber: 1233
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                children: title
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                lineNumber: 38,
                                                columnNumber: 1263
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                children: copy
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                lineNumber: 38,
                                                columnNumber: 1277
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                        lineNumber: 38,
                                        columnNumber: 1257
                                    }, this)
                                ]
                            }, title, true, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 38,
                                columnNumber: 1184
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 38,
                        columnNumber: 1130
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 38,
                columnNumber: 1074
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bills-lower",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "saved-billers",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Saved billers"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 38,
                                columnNumber: 1396
                            }, this),
                            saved.map(([initials, title, meta, target])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>open(target),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            children: initials
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 38,
                                            columnNumber: 1515
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                    lineNumber: 38,
                                                    columnNumber: 1538
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: meta
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                    lineNumber: 38,
                                                    columnNumber: 1552
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 38,
                                            columnNumber: 1532
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: [
                                                "Pay ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                    name: "card-chevron-right",
                                                    size: 18
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                    lineNumber: 38,
                                                    columnNumber: 1592
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 38,
                                            columnNumber: 1580
                                        }, this)
                                    ]
                                }, title, true, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 38,
                                    columnNumber: 1466
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 38,
                        columnNumber: 1361
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "recent-bill-payments",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "Recent payments"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                        lineNumber: 38,
                                        columnNumber: 1711
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        children: [
                                            "View all ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: "card-chevron-right",
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                lineNumber: 38,
                                                columnNumber: 1752
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                        lineNumber: 38,
                                        columnNumber: 1735
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 38,
                                columnNumber: 1703
                            }, this),
                            recent.map(([icon, title, date, total])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                                name: icon,
                                                size: 18
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                lineNumber: 38,
                                                columnNumber: 1875
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 38,
                                            columnNumber: 1872
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                    children: title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                    lineNumber: 38,
                                                    columnNumber: 1912
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: date
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                    lineNumber: 38,
                                                    columnNumber: 1926
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 38,
                                            columnNumber: 1906
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: total
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 38,
                                            columnNumber: 1954
                                        }, this)
                                    ]
                                }, title, true, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 38,
                                    columnNumber: 1855
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 38,
                        columnNumber: 1663
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 38,
                columnNumber: 1332
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 38,
        columnNumber: 926
    }, this);
}
_c1 = Landing;
function Title({ title, back }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "bill-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: back,
                children: "←"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 40,
                columnNumber: 110
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Bills Payment"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 40,
                        columnNumber: 149
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 40,
                        columnNumber: 177
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 40,
                columnNumber: 143
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 40,
        columnNumber: 79
    }, this);
}
_c2 = Title;
function Steps({ step = 1 }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bill-steps",
        children: [
            "Details",
            "Review",
            "Confirm"
        ].map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: i + 1 === step ? "current" : i + 1 < step ? "done" : "",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: i + 1 < step ? "✓" : i + 1
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 41,
                        columnNumber: 215
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: x
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 41,
                        columnNumber: 250
                    }, this),
                    i < 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {}, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 41,
                        columnNumber: 270
                    }, this)
                ]
            }, x, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 41,
                columnNumber: 134
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 41,
        columnNumber: 58
    }, this);
}
_c3 = Steps;
function Layout({ title, back, children, summary, variant }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `bill-flow${variant ? ` ${variant}` : ""}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Title, {
                title: title,
                back: back
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 42,
                columnNumber: 227
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bill-flow-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bill-form",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 42,
                        columnNumber: 294
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "bill-summary",
                        children: summary
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 42,
                        columnNumber: 345
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 42,
                columnNumber: 262
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 42,
        columnNumber: 167
    }, this);
}
_c4 = Layout;
function Summary({ biller = "—", amount = "—", fee = "Free", extra }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Payment summary"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 43,
                columnNumber: 153
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Biller"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 43,
                        columnNumber: 181
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: biller
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 43,
                        columnNumber: 196
                    }, this),
                    extra,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Fee"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 43,
                        columnNumber: 220
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: amount === "—" ? "—" : fee
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 43,
                        columnNumber: 232
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Total"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 43,
                        columnNumber: 269
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: amount
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 43,
                        columnNumber: 283
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 43,
                columnNumber: 177
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 43,
        columnNumber: 151
    }, this);
}
_c5 = Summary;
const networks = [
    "MTN",
    "Airtel",
    "Glo",
    "9mobile"
];
function Network({ value, set }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bill-network",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: "Network"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 45,
                columnNumber: 118
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: networks.map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: value === x ? "selected" : "",
                        onClick: ()=>set(x),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: [
                                    "MT",
                                    "AT",
                                    "GL",
                                    "9M"
                                ][i]
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 45,
                                columnNumber: 250
                            }, this),
                            x
                        ]
                    }, x, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 45,
                        columnNumber: 169
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 45,
                columnNumber: 140
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 45,
        columnNumber: 88
    }, this);
}
_c6 = Network;
function Airtime({ back, network, setNetwork, amount, setAmount, next }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Layout, {
        title: "Airtime",
        back: back,
        summary: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Summary, {
            biller: `${network} Airtime`,
            amount: `₦${Number(amount).toLocaleString()}.00`,
            extra: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Phone number"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 46,
                        columnNumber: 364
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: "0801 234 5678"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 46,
                        columnNumber: 385
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Amount"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 46,
                        columnNumber: 407
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: [
                            "₦",
                            Number(amount).toLocaleString(),
                            ".00"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 46,
                        columnNumber: 422
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 362
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/bills/BillsFlow.tsx",
            lineNumber: 46,
            columnNumber: 266
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Steps, {}, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 477
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Buy airtime"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 486
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Top up any Nigerian mobile number instantly."
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 506
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Network, {
                value: network,
                set: setNetwork
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 557
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-field",
                children: [
                    "Phone number",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        defaultValue: "0801 234 5678"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 46,
                        columnNumber: 643
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 601
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-label",
                children: "Choose an amount"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 689
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bill-chips",
                children: [
                    100,
                    200,
                    500,
                    1000,
                    2000,
                    5000
                ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: amount === String(n) ? "selected" : "",
                        onClick: ()=>setAmount(String(n)),
                        children: [
                            "₦",
                            n.toLocaleString()
                        ]
                    }, n, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 46,
                        columnNumber: 815
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 743
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-field amount",
                children: [
                    "Amount",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: `₦${Number(amount).toLocaleString()}.00`,
                        readOnly: true
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 46,
                        columnNumber: 1000
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 957
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "bill-primary",
                onClick: next,
                children: "Continue"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 46,
                columnNumber: 1075
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 46,
        columnNumber: 221
    }, this);
}
_c7 = Airtime;
function Data({ back, network, setNetwork, next }) {
    _s1();
    const plans = [
        [
            "1GB",
            "1 day",
            350
        ],
        [
            "2.5GB",
            "2 days",
            900
        ],
        [
            "3.5GB",
            "7 days",
            1500
        ],
        [
            "10GB",
            "30 days",
            3500
        ],
        [
            "20GB",
            "30 days",
            5500
        ],
        [
            "40GB",
            "30 days",
            11000
        ]
    ];
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(3);
    const plan = plans[selected];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Layout, {
        title: "Data",
        back: back,
        summary: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Summary, {
            biller: `${network} Data`,
            amount: money(plan[2]),
            extra: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Phone number"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 47,
                        columnNumber: 536
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: "0801 234 5678"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 47,
                        columnNumber: 557
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Plan"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 47,
                        columnNumber: 579
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: [
                            plan[0],
                            " · ",
                            plan[1]
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 47,
                        columnNumber: 592
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 47,
                columnNumber: 534
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/bills/BillsFlow.tsx",
            lineNumber: 47,
            columnNumber: 467
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Steps, {}, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 47,
                columnNumber: 631
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Buy a data plan"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 47,
                columnNumber: 640
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Choose a network, number and plan."
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 47,
                columnNumber: 664
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Network, {
                value: network,
                set: setNetwork
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 47,
                columnNumber: 705
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-field",
                children: [
                    "Phone number",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        defaultValue: "0801 234 5678"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 47,
                        columnNumber: 791
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 47,
                columnNumber: 749
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-label",
                children: "Choose a plan"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 47,
                columnNumber: 837
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "plan-grid",
                children: plans.map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: selected === i ? "selected" : "",
                        onClick: ()=>setSelected(i),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: x[0]
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 47,
                                columnNumber: 1031
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: x[1]
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 47,
                                columnNumber: 1044
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: money(x[2]).replace(".00", "")
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 47,
                                columnNumber: 1065
                            }, this)
                        ]
                    }, x[0], true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 47,
                        columnNumber: 936
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 47,
                columnNumber: 888
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "bill-primary",
                onClick: ()=>next({
                        ...mockBills.data,
                        initials: network === "9mobile" ? "9M" : network.slice(0, 2).toUpperCase(),
                        biller: `${network} Data`,
                        amount: plan[2],
                        plan: `${plan[0]} · ${plan[1]}`
                    }),
                children: "Continue"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 47,
                columnNumber: 1131
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 47,
        columnNumber: 425
    }, this);
}
_s1(Data, "gaGYCKSWyhyzc1UgWZYIHXhrM68=");
_c8 = Data;
function Electricity({ back, next }) {
    const discos = [
        [
            "IE",
            "Ikeja Electric"
        ],
        [
            "EK",
            "Eko Electric"
        ],
        [
            "AE",
            "Abuja Electric"
        ],
        [
            "IB",
            "Ibadan Electric"
        ],
        [
            "EN",
            "Enugu Electric"
        ],
        [
            "PH",
            "Port Harcourt Electric"
        ],
        [
            "KD",
            "Kaduna Electric"
        ],
        [
            "KN",
            "Kano Electric"
        ],
        [
            "BE",
            "Benin Electric"
        ]
    ];
    const choose = (x)=>next({
            ...mockBills.electricity,
            initials: x[0],
            biller: `${x[1]} · Prepaid`
        });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Layout, {
        title: "Electricity",
        back: back,
        summary: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Summary, {}, void 0, false, {
            fileName: "[project]/src/features/bills/BillsFlow.tsx",
            lineNumber: 48,
            columnNumber: 523
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Steps, {}, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 48,
                columnNumber: 536
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Pay for electricity"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 48,
                columnNumber: 545
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Choose your meter type and distribution company (DisCo)."
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 48,
                columnNumber: 573
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bill-tabs",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "selected",
                        children: "Prepaid"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 48,
                        columnNumber: 663
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: "Postpaid"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 48,
                        columnNumber: 708
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 48,
                columnNumber: 636
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-label",
                children: "Distribution company"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 48,
                columnNumber: 739
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "disco-grid",
                children: discos.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>choose(x),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: x[0]
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 48,
                                columnNumber: 887
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: x[1]
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 48,
                                columnNumber: 900
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 48,
                                columnNumber: 913
                            }, this)
                        ]
                    }, x[1], true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 48,
                        columnNumber: 842
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 48,
                columnNumber: 797
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-label saved-label",
                children: "Saved meters"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 48,
                columnNumber: 944
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "saved-meter",
                onClick: ()=>next(mockBills.electricity),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: "IE"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 48,
                        columnNumber: 1082
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Home · Ikeja Electric"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 48,
                                columnNumber: 1097
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Meter 4501 2236 789"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 48,
                                columnNumber: 1125
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 48,
                        columnNumber: 1091
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: "›"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 48,
                        columnNumber: 1166
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 48,
                columnNumber: 1006
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "saved-meter",
                onClick: ()=>next({
                        ...mockBills.electricity,
                        initials: "EK",
                        biller: "Eko Electric · Prepaid",
                        accountValue: "6200 1189 054",
                        customer: "AMARA NWOSU"
                    }),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: "EK"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 48,
                        columnNumber: 1382
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Shop · Eko Electric"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 48,
                                columnNumber: 1397
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Meter 6200 1189 054"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 48,
                                columnNumber: 1423
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 48,
                        columnNumber: 1391
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: "›"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 48,
                        columnNumber: 1464
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 48,
                columnNumber: 1193
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 48,
        columnNumber: 474
    }, this);
}
_c9 = Electricity;
function More({ back, open }) {
    const rows = [
        [
            "tv",
            "Cable TV",
            "DStv, GOtv, StarTimes, Showmax"
        ],
        [
            "wifi",
            "Internet",
            "Spectranet, Smile, ipNX"
        ],
        [
            "water",
            "Water",
            "State water corporations"
        ],
        [
            "education",
            "Education",
            "WAEC, NECO and JAMB result checkers"
        ],
        [
            "transport",
            "Transport and tolls",
            "Lekki toll, Lagos Cowry card"
        ],
        [
            "government",
            "Government payments",
            "Remita and state revenue services"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "bill-flow",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Title, {
                title: "More categories",
                back: back
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 49,
                columnNumber: 493
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "more-categories",
                children: rows.map(([icon, title, copy])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>open(title === "Cable TV" ? "provider" : "details"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                    name: icon
                                }, void 0, false, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 49,
                                    columnNumber: 701
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 49,
                                columnNumber: 698
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: title
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                        lineNumber: 49,
                                        columnNumber: 728
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: copy
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                        lineNumber: 49,
                                        columnNumber: 742
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 49,
                                columnNumber: 722
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 49,
                                columnNumber: 770
                            }, this)
                        ]
                    }, title, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 49,
                        columnNumber: 610
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 49,
                columnNumber: 538
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 49,
        columnNumber: 466
    }, this);
}
_c10 = More;
function Provider({ back, choose }) {
    const providers = [
        [
            "DS",
            "DStv",
            "Plans from ₦4,400"
        ],
        [
            "GO",
            "GOtv",
            "Plans from ₦1,575"
        ],
        [
            "ST",
            "StarTimes",
            "Plans from ₦1,700"
        ],
        [
            "SM",
            "Showmax",
            "Plans from ₦1,450"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Layout, {
        title: "Cable TV",
        back: back,
        summary: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Summary, {}, void 0, false, {
            fileName: "[project]/src/features/bills/BillsFlow.tsx",
            lineNumber: 50,
            columnNumber: 328
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Steps, {}, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 50,
                columnNumber: 341
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Choose your TV provider"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 50,
                columnNumber: 350
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "You'll enter your smartcard or IUC number next."
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 50,
                columnNumber: 382
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "provider-list",
                children: providers.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>choose(x),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: x[0]
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 50,
                                columnNumber: 537
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: x[1]
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                        lineNumber: 50,
                                        columnNumber: 556
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: x[2]
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                        lineNumber: 50,
                                        columnNumber: 569
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 50,
                                columnNumber: 550
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 50,
                                columnNumber: 597
                            }, this)
                        ]
                    }, x[1], true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 50,
                        columnNumber: 492
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 50,
                columnNumber: 441
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 50,
        columnNumber: 282
    }, this);
}
_c11 = Provider;
function Details({ bill, setBill, back, next }) {
    const isCable = bill.kind === "cable";
    const total = bill.amount + bill.fee;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Layout, {
        title: "Payment details",
        back: back,
        summary: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Summary, {
            biller: bill.biller,
            amount: money(total),
            fee: bill.fee ? money(bill.fee) : "Free",
            extra: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: bill.accountLabel
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 385
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: bill.accountValue
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 413
                    }, this),
                    bill.plan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Plan"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 51,
                                columnNumber: 457
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: bill.plan
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 51,
                                columnNumber: 470
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 455
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Amount"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 494
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: money(bill.amount)
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 509
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 383
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/bills/BillsFlow.tsx",
            lineNumber: 51,
            columnNumber: 282
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Steps, {}, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 547
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Enter your details"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 556
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "We'll confirm the customer name before you pay."
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 583
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "chosen-biller",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: bill.initials
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 673
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Biller"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 51,
                                columnNumber: 701
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: bill.biller
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 51,
                                columnNumber: 722
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 695
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: back,
                        children: "Change"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 749
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 642
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-field",
                children: [
                    bill.accountLabel,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: bill.accountValue,
                        onChange: (e)=>setBill({
                                ...bill,
                                accountValue: e.target.value
                            })
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 842
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 793
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "verified-customer",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: bill.customer
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 987
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: [
                            "Customer verified · ",
                            isCable ? "Active subscription account" : "12 Allen Avenue, Ikeja, Lagos"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 1009
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 952
            }, this),
            isCable && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-field",
                children: [
                    "Package",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: bill.plan,
                        readOnly: true
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 1174
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 1137
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "bill-field amount",
                children: [
                    "Amount",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: money(bill.amount),
                        readOnly: true
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 51,
                        columnNumber: 1262
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 1219
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "bill-primary",
                onClick: next,
                children: "Continue"
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 51,
                columnNumber: 1315
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 51,
        columnNumber: 229
    }, this);
}
_c12 = Details;
function Review({ bill, back, next }) {
    const total = bill.amount + bill.fee;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Layout, {
        variant: "review-payment",
        title: "Review payment",
        back: back,
        summary: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "paying-from",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: "Paying from"
                }, void 0, false, {
                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                    lineNumber: 52,
                    columnNumber: 249
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wallet-source",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                                name: "wallet",
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 52,
                                columnNumber: 303
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 52,
                            columnNumber: 300
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    children: "SharpPay wallet"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 52,
                                    columnNumber: 342
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: "801 234 5678 · ₦245,860.50"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 52,
                                    columnNumber: 364
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 52,
                            columnNumber: 336
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                    lineNumber: 52,
                    columnNumber: 269
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
                            name: "shield",
                            size: 20
                        }, void 0, false, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 52,
                            columnNumber: 421
                        }, this),
                        "You'll confirm this payment with your 4-digit PIN or device biometrics."
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                    lineNumber: 52,
                    columnNumber: 418
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/features/bills/BillsFlow.tsx",
            lineNumber: 52,
            columnNumber: 220
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Steps, {
                step: 2
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 52,
                columnNumber: 538
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "review-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Check the details"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 588
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Make sure everything is correct before you pay."
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 614
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 52,
                columnNumber: 556
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "review-biller",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: bill.initials
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 705
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: bill.biller
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 52,
                                columnNumber: 733
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: [
                                    bill.accountLabel,
                                    " · ",
                                    bill.accountValue
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 52,
                                columnNumber: 753
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 727
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 52,
                columnNumber: 674
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                className: "review-list",
                children: [
                    bill.plan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Plan"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 52,
                                columnNumber: 866
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: bill.plan
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 52,
                                columnNumber: 879
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 864
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Amount"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 903
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: money(bill.amount)
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 918
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Fee"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 947
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: bill.fee ? money(bill.fee) : "Free"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 959
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "From"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 1005
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: "SharpPay wallet"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 1018
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Total"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 1042
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: money(total)
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 1056
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 52,
                columnNumber: 822
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "review-actions",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "bill-primary",
                        onClick: next,
                        children: "Confirm and pay"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 1116
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "bill-secondary",
                        onClick: back,
                        children: "Edit"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 52,
                        columnNumber: 1188
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 52,
                columnNumber: 1084
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 52,
        columnNumber: 143
    }, this);
}
_c13 = Review;
function Pin({ bill, pin, setPin, back, confirm }) {
    const total = bill.amount + bill.fee;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Layout, {
        title: "Confirm payment",
        back: back,
        summary: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Summary, {
            biller: bill.biller,
            amount: money(total),
            fee: bill.fee ? money(bill.fee) : "Free",
            extra: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: bill.accountLabel
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 357
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: bill.accountValue
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 385
                    }, this),
                    bill.plan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Plan"
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 53,
                                columnNumber: 429
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: bill.plan
                            }, void 0, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 53,
                                columnNumber: 442
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 427
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: "Amount"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 466
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: money(bill.amount)
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 481
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 53,
                columnNumber: 355
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/features/bills/BillsFlow.tsx",
            lineNumber: 53,
            columnNumber: 254
        }, this),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Steps, {
                step: 3
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 53,
                columnNumber: 519
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pin-content",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: "Enter your transaction PIN"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 566
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Enter your 4-digit PIN to complete this payment."
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 601
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pin-boxes",
                        children: [
                            0,
                            1,
                            2,
                            3
                        ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: pin[i] || "",
                                onChange: (e)=>{
                                    const a = pin.split("");
                                    a[i] = e.target.value.replace(/\D/g, "").slice(-1);
                                    setPin(a.join(""));
                                },
                                maxLength: 1,
                                "aria-label": `PIN digit ${i + 1}`
                            }, i, false, {
                                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                lineNumber: 53,
                                columnNumber: 706
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 656
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "bill-primary",
                        onClick: confirm,
                        children: "Confirm payment"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 916
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "bill-secondary",
                        children: "Use fingerprint or passkey"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 991
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "bill-link",
                        children: "Forgot PIN?"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 53,
                        columnNumber: 1061
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 53,
                columnNumber: 537
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 53,
        columnNumber: 201
    }, this);
}
_c14 = Pin;
function Status({ bill, success, again }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `bill-flow bill-status ${success ? "successful" : "failed"}`,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "bill-status-title",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: "Bills Payment"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 54,
                        columnNumber: 226
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: "Bills Payment"
                    }, void 0, false, {
                        fileName: "[project]/src/features/bills/BillsFlow.tsx",
                        lineNumber: 54,
                        columnNumber: 254
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 54,
                columnNumber: 188
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bill-status-body",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                            className: success ? "ok" : "bad",
                            children: success ? "✓" : "×"
                        }, void 0, false, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 54,
                            columnNumber: 328
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: success ? "Payment successful" : "Payment failed"
                        }, void 0, false, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 54,
                            columnNumber: 391
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: money(bill.amount)
                        }, void 0, false, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 54,
                            columnNumber: 451
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: bill.biller
                        }, void 0, false, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 54,
                            columnNumber: 488
                        }, this),
                        !success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "failure-note",
                            children: "The provider is temporarily unavailable. You have not been charged."
                        }, void 0, false, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 54,
                            columnNumber: 521
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                            className: "result-details",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                    children: "Reference"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 54,
                                    columnNumber: 656
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                    children: success ? "SPB-2611-3TQ9WE" : "SPB-2611-6KZ1RD"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 54,
                                    columnNumber: 674
                                }, this),
                                success ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            children: bill.accountLabel
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 54,
                                            columnNumber: 745
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            children: bill.accountValue
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 54,
                                            columnNumber: 773
                                        }, this),
                                        bill.token && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                    className: "token-label",
                                                    children: "Token"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 818
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                    className: "token-value",
                                                    children: bill.token
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                                    lineNumber: 54,
                                                    columnNumber: 856
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 54,
                                            columnNumber: 816
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            children: "Fee"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 54,
                                            columnNumber: 905
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            children: bill.fee ? money(bill.fee) : "Free"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 54,
                                            columnNumber: 917
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 54,
                                    columnNumber: 743
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            children: "Reason"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 54,
                                            columnNumber: 971
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            children: "Provider unavailable"
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                            lineNumber: 54,
                                            columnNumber: 986
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 54,
                                    columnNumber: 969
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 54,
                            columnNumber: 625
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "result-primary",
                            onClick: again,
                            children: success ? "View receipt" : "Try again"
                        }, void 0, false, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 54,
                            columnNumber: 1024
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "status-actions",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "secondary",
                                    children: success ? "Pay another bill" : "Contact support"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 54,
                                    columnNumber: 1156
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    className: "ghost",
                                    children: "Back to dashboard"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                                    lineNumber: 54,
                                    columnNumber: 1245
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/features/bills/BillsFlow.tsx",
                            lineNumber: 54,
                            columnNumber: 1124
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/features/bills/BillsFlow.tsx",
                    lineNumber: 54,
                    columnNumber: 319
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/features/bills/BillsFlow.tsx",
                lineNumber: 54,
                columnNumber: 285
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/bills/BillsFlow.tsx",
        lineNumber: 54,
        columnNumber: 110
    }, this);
}
_c15 = Status;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15;
__turbopack_context__.k.register(_c, "BillsFlow");
__turbopack_context__.k.register(_c1, "Landing");
__turbopack_context__.k.register(_c2, "Title");
__turbopack_context__.k.register(_c3, "Steps");
__turbopack_context__.k.register(_c4, "Layout");
__turbopack_context__.k.register(_c5, "Summary");
__turbopack_context__.k.register(_c6, "Network");
__turbopack_context__.k.register(_c7, "Airtime");
__turbopack_context__.k.register(_c8, "Data");
__turbopack_context__.k.register(_c9, "Electricity");
__turbopack_context__.k.register(_c10, "More");
__turbopack_context__.k.register(_c11, "Provider");
__turbopack_context__.k.register(_c12, "Details");
__turbopack_context__.k.register(_c13, "Review");
__turbopack_context__.k.register(_c14, "Pin");
__turbopack_context__.k.register(_c15, "Status");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/bills/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$bills$2f$BillsFlow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/bills/BillsFlow.tsx [app-client] (ecmascript)");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$bills$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/features/bills/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$settings$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/features/settings/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$transactions$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/src/features/transactions/index.ts [app-client] (ecmascript) <locals>");
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/settings/SettingsFlow.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SettingsFlow",
    ()=>SettingsFlow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/shared/ui/AssetIcon.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature(), _s5 = __turbopack_context__.k.signature();
"use client";
;
;
const I = ({ name, size = 20 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$shared$2f$ui$2f$AssetIcon$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AssetIcon"], {
        name: name,
        size: size,
        className: ""
    }, void 0, false, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 5,
        columnNumber: 54
    }, ("TURBOPACK compile-time value", void 0));
_c = I;
function SettingsFlow({ initial = "profile" }) {
    _s();
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initial);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "settings-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingsHeader, {
                view: view,
                back: ()=>setView(view === "edit" ? "profile" : "security")
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 6,
                columnNumber: 149
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "settings-layout",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingsNav, {
                        view: view,
                        setView: setView
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 6,
                        columnNumber: 266
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                        className: "settings-content",
                        children: [
                            view === "profile" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Profile, {
                                edit: ()=>setView("edit")
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 6,
                                columnNumber: 364
                            }, this),
                            " ",
                            view === "edit" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(EditProfile, {
                                cancel: ()=>setView("profile")
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 6,
                                columnNumber: 419
                            }, this),
                            " ",
                            view === "security" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Security, {
                                open: setView
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 6,
                                columnNumber: 487
                            }, this),
                            " ",
                            view === "password" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Password, {
                                cancel: ()=>setView("security")
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 6,
                                columnNumber: 535
                            }, this),
                            " ",
                            view === "pin" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Pin, {
                                cancel: ()=>setView("security")
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 6,
                                columnNumber: 596
                            }, this),
                            " ",
                            view === "devices" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Devices, {}, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 6,
                                columnNumber: 656
                            }, this),
                            " ",
                            view === "notifications" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Notifications, {}, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 6,
                                columnNumber: 693
                            }, this),
                            " ",
                            view === "help" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Help, {}, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 6,
                                columnNumber: 727
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 6,
                        columnNumber: 310
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 6,
                columnNumber: 233
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 6,
        columnNumber: 118
    }, this);
}
_s(SettingsFlow, "5apXiB4nBThnkSum0qUnb8fOULQ=");
_c1 = SettingsFlow;
function SettingsHeader({ view, back }) {
    const sub = [
        "edit",
        "password",
        "pin"
    ].includes(view);
    const help = view === "help";
    const title = help ? "Help & Support" : view === "edit" ? "Edit profile" : view === "password" ? "Change password" : view === "pin" ? "Change transaction PIN" : "Settings";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: `settings-heading ${sub ? "sub-heading" : ""} ${help ? "help-page-heading" : ""}`,
        children: [
            sub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "settings-back",
                onClick: back,
                children: "←"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 7,
                columnNumber: 395
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    sub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: [
                            "Settings / ",
                            view === "edit" ? "Profile" : "Security"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 7,
                        columnNumber: 466
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 7,
                        columnNumber: 529
                    }, this),
                    !sub && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: help ? "We're here to help, every day." : "Manage your profile, security and preferences."
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 7,
                        columnNumber: 552
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 7,
                columnNumber: 455
            }, this),
            help && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "report-problem",
                children: "Report a problem"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 7,
                columnNumber: 661
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 7,
        columnNumber: 295
    }, this);
}
_c2 = SettingsHeader;
function SettingsNav({ view, setView }) {
    const items = [
        [
            "profile",
            "settings-user",
            "Profile"
        ],
        [
            "security",
            "settings-shield",
            "Security"
        ],
        [
            "devices",
            "settings-phone",
            "Devices"
        ],
        [
            "notifications",
            "settings-bell",
            "Notifications"
        ],
        [
            "help",
            "settings-help",
            "Help & Support"
        ]
    ];
    const active = view === "edit" ? "profile" : [
        "password",
        "pin"
    ].includes(view) ? "security" : view;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "settings-nav",
        children: items.map(([v, i, l])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: active === v ? "active" : "",
                onClick: ()=>setView(v),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(I, {
                        name: i
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 8,
                        columnNumber: 574
                    }, this),
                    l
                ]
            }, v, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 8,
                columnNumber: 498
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 8,
        columnNumber: 446
    }, this);
}
_c3 = SettingsNav;
function Rows({ items }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
        className: "settings-rows",
        children: items.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        children: x[0]
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 9,
                        columnNumber: 110
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        children: x[1]
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 9,
                        columnNumber: 125
                    }, this)
                ]
            }, x[0], true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 9,
                columnNumber: 94
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 9,
        columnNumber: 50
    }, this);
}
_c4 = Rows;
function Profile({ edit }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "settings-profile-head",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/web/settings-avatar.png",
                        alt: "Chidinma Okafor"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 10,
                        columnNumber: 90
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Chidinma Okafor"
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 10,
                                columnNumber: 155
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "chidinma@email.com ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        children: "Tier 2"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                        lineNumber: 10,
                                        columnNumber: 201
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 10,
                                columnNumber: 179
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 10,
                        columnNumber: 149
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: edit,
                        children: "Edit profile"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 10,
                        columnNumber: 227
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 10,
                columnNumber: 51
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 10,
                columnNumber: 277
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: "Personal information"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 10,
                columnNumber: 282
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rows, {
                items: [
                    [
                        "Full name",
                        "Chidinma Okafor"
                    ],
                    [
                        "Email address",
                        "chidinma@email.com"
                    ],
                    [
                        "Phone number",
                        "+234 801 234 5678"
                    ],
                    [
                        "Date of birth",
                        "14 March 1994"
                    ],
                    [
                        "Home address",
                        "12 Allen Avenue, Ikeja, Lagos"
                    ],
                    [
                        "Identity (BVN)",
                        "Verified"
                    ]
                ]
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 10,
                columnNumber: 311
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: "Account"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 10,
                columnNumber: 549
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Rows, {
                items: [
                    [
                        "Account number",
                        "801 234 5678 · SharpPay MFB"
                    ],
                    [
                        "Account tier",
                        "Tier 2 · ₦500,000 daily limit"
                    ]
                ]
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 10,
                columnNumber: 565
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 10,
        columnNumber: 49
    }, this);
}
_c5 = Profile;
function Field({ label, value, help, type = "text" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "settings-field",
        children: [
            label,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: type,
                defaultValue: value
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 11,
                columnNumber: 150
            }, this),
            help && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                children: help
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 11,
                columnNumber: 198
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 11,
        columnNumber: 109
    }, this);
}
_c6 = Field;
function FormActions({ save, cancel }) {
    _s1();
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "settings-form-actions",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setSaved(true),
                children: saved ? "Saved" : save
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 12,
                columnNumber: 151
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: cancel,
                children: "Cancel"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 12,
                columnNumber: 217
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 12,
        columnNumber: 112
    }, this);
}
_s1(FormActions, "0vgVBJjGgeZRji8JKkAyIHLrONk=");
_c7 = FormActions;
function EditProfile({ cancel }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "photo-row",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/web/settings-avatar.png",
                        alt: ""
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 13,
                        columnNumber: 86
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Profile photo"
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 13,
                                columnNumber: 136
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: "Change photo"
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 13,
                                columnNumber: 156
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 13,
                        columnNumber: 130
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 13,
                columnNumber: 59
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "settings-form two",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                        label: "First name",
                        value: "Chidinma"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 13,
                        columnNumber: 233
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                        label: "Last name",
                        value: "Okafor"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 13,
                        columnNumber: 277
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                        label: "Email address",
                        value: "chidinma@email.com",
                        help: "We'll send a code to confirm a new email address."
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 13,
                        columnNumber: 318
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                        label: "Phone number",
                        value: "+234 801 234 5678"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 13,
                        columnNumber: 432
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                        label: "Date of birth",
                        value: "14 March 1994"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 13,
                        columnNumber: 487
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                        label: "Home address",
                        value: "12 Allen Avenue, Ikeja, Lagos"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 13,
                        columnNumber: 539
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 13,
                columnNumber: 198
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FormActions, {
                save: "Save changes",
                cancel: cancel
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 13,
                columnNumber: 612
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 13,
        columnNumber: 57
    }, this);
}
_c8 = EditProfile;
function Security({ open }) {
    _s2();
    const [two, setTwo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [bio, setBio] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Security"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 14,
                columnNumber: 124
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "settings-list security-list",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingRow, {
                        icon: "settings-lock",
                        title: "Password",
                        copy: "Last changed 3 months ago",
                        action: "Change",
                        onClick: ()=>open("password")
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 14,
                        columnNumber: 186
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingRow, {
                        icon: "settings-key",
                        title: "Transaction PIN",
                        copy: "Used to approve transfers and payments",
                        action: "Change",
                        onClick: ()=>open("pin")
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 14,
                        columnNumber: 317
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingRow, {
                        icon: "settings-shield-check",
                        title: "Two-step verification",
                        copy: "Ask for a one-time code when you log in on a new device",
                        toggle: two,
                        onClick: ()=>setTwo(!two)
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 14,
                        columnNumber: 462
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingRow, {
                        icon: "settings-fingerprint",
                        title: "Fingerprint or passkey",
                        copy: "Approve payments with your device biometrics",
                        toggle: bio,
                        onClick: ()=>setBio(!bio)
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 14,
                        columnNumber: 637
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingRow, {
                        icon: "settings-phone",
                        title: "Devices",
                        copy: "Chrome on Windows and 2 other devices",
                        action: "Manage",
                        onClick: ()=>open("devices")
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 14,
                        columnNumber: 801
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingRow, {
                        icon: "settings-sliders",
                        title: "Transfer limits",
                        copy: "Tier 2 · ₦500,000 per day · ₦200,000 per transfer",
                        action: "Manage"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 14,
                        columnNumber: 943
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 14,
                columnNumber: 141
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 14,
        columnNumber: 122
    }, this);
}
_s2(Security, "Z7I9XINsSyTU3aqwROnDJIkDBqk=");
_c9 = Security;
function SettingRow({ title, copy, icon, action, toggle, onClick, disabled }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "setting-list-row",
        children: [
            icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                className: "setting-row-icon",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(I, {
                    name: icon
                }, void 0, false, {
                    fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                    lineNumber: 15,
                    columnNumber: 258
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 15,
                columnNumber: 226
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 15,
                        columnNumber: 285
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                        children: copy
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 15,
                        columnNumber: 299
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 15,
                columnNumber: 279
            }, this),
            action ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: onClick,
                children: [
                    action,
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: "›"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 15,
                        columnNumber: 370
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 15,
                columnNumber: 335
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                "aria-label": `Toggle ${title}`,
                disabled: disabled,
                className: `settings-toggle ${toggle ? "on" : ""}`,
                onClick: onClick,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {}, void 0, false, {
                    fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                    lineNumber: 15,
                    columnNumber: 523
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 15,
                columnNumber: 398
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 15,
        columnNumber: 185
    }, this);
}
_c10 = SettingRow;
function Password({ cancel }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Create a new password"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 16,
                columnNumber: 56
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "settings-intro",
                children: "You'll stay logged in on this device. Other devices will be logged out."
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 16,
                columnNumber: 86
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "settings-form single",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                        label: "Current password",
                        value: "sharppay10",
                        type: "password"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 16,
                        columnNumber: 234
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                        label: "New password",
                        value: "sharppay10!",
                        type: "password"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 16,
                        columnNumber: 302
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                        label: "Confirm new password",
                        value: "sharppay10!",
                        type: "password"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 16,
                        columnNumber: 367
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 16,
                columnNumber: 196
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "match-text",
                children: "Passwords match."
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 16,
                columnNumber: 446
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "password-rules",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: "At least 8 characters"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 16,
                        columnNumber: 523
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: "Contains a number"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 16,
                        columnNumber: 553
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: "Contains a symbol"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 16,
                        columnNumber: 579
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 16,
                columnNumber: 492
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FormActions, {
                save: "Update password",
                cancel: cancel
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 16,
                columnNumber: 610
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 16,
        columnNumber: 54
    }, this);
}
_c11 = Password;
function Pin({ cancel }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Update your 4-digit PIN"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 17,
                columnNumber: 51
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "settings-intro",
                children: "You use this PIN to approve transfers and payments."
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 17,
                columnNumber: 83
            }, this),
            [
                "Current PIN",
                "New PIN",
                "Confirm new PIN"
            ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "pin-setting",
                    children: [
                        x,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: [
                                0,
                                1,
                                2,
                                3
                            ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    maxLength: 1,
                                    inputMode: "numeric"
                                }, i, false, {
                                    fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                    lineNumber: 17,
                                    columnNumber: 286
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                            lineNumber: 17,
                            columnNumber: 262
                        }, this)
                    ]
                }, x, true, {
                    fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                    lineNumber: 17,
                    columnNumber: 220
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "pin-note",
                children: "Avoid your birth year or repeated numbers like 1111. Forgot your current PIN? We will verify you with a code sent to your email."
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 17,
                columnNumber: 355
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FormActions, {
                save: "Update PIN",
                cancel: cancel
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 17,
                columnNumber: 511
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 17,
        columnNumber: 49
    }, this);
}
_c12 = Pin;
function Devices() {
    _s3();
    const [devices, setDevices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        [
            "Chrome on Windows",
            "Lagos, Nigeria · Active now",
            "This device",
            "settings-globe"
        ],
        [
            "SharpPay app · iPhone 13",
            "Lagos, Nigeria · Active 2 hours ago",
            "Sign out",
            "settings-phone"
        ],
        [
            "Safari on MacBook Air",
            "Abuja, Nigeria · Active 3 days ago",
            "Sign out",
            "settings-globe"
        ]
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Devices"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 18,
                columnNumber: 336
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "settings-intro device-intro",
                children: "Devices that are signed in to your SharpPay account."
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 18,
                columnNumber: 352
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "device-list",
                children: devices.map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(I, {
                                    name: x[3]
                                }, void 0, false, {
                                    fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                    lineNumber: 18,
                                    columnNumber: 519
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 18,
                                columnNumber: 516
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        children: x[0]
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                        lineNumber: 18,
                                        columnNumber: 545
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: x[1]
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                        lineNumber: 18,
                                        columnNumber: 558
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 18,
                                columnNumber: 539
                            }, this),
                            i === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: x[2]
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 18,
                                columnNumber: 593
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setDevices(devices.filter((_, n)=>n !== i)),
                                children: x[2]
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 18,
                                columnNumber: 609
                            }, this)
                        ]
                    }, x[0], true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 18,
                        columnNumber: 500
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 18,
                columnNumber: 451
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "signout-all",
                onClick: ()=>setDevices(devices.slice(0, 1)),
                children: "Sign out of all other devices"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 18,
                columnNumber: 702
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 18,
        columnNumber: 334
    }, this);
}
_s3(Devices, "OXzdqZef4mQ4SHvRGVjMdbx2iTs=");
_c13 = Devices;
function Notifications() {
    _s4();
    const [values, setValues] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([
        true,
        true,
        true,
        true,
        false,
        true,
        true,
        false
    ]);
    const rows = [
        "Money received|When someone sends money to your wallet",
        "Transfers and payments|Status updates for transfers, bills and card payments",
        "Bill reminders|A reminder before a saved bill is due",
        "Security alerts|Always on to protect your account",
        "Offers and news|Product updates and promotions from SharpPay"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Notifications"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 19,
                columnNumber: 432
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "settings-intro device-intro",
                children: "Choose what we tell you about and how."
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 19,
                columnNumber: 454
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "settings-list notification-list",
                children: rows.map((r, i)=>{
                    const [t, c] = r.split("|");
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SettingRow, {
                        title: t,
                        copy: c,
                        toggle: values[i],
                        disabled: i === 3,
                        onClick: i === 3 ? undefined : ()=>{
                            const n = [
                                ...values
                            ];
                            n[i] = !n[i];
                            setValues(n);
                        }
                    }, t, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 19,
                        columnNumber: 637
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 19,
                columnNumber: 539
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "channels-title",
                children: "Channels"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 19,
                columnNumber: 798
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "channels",
                children: [
                    "Push notifications",
                    "Email",
                    "SMS (₦4 per alert)"
                ].map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "channel-option",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "checkbox",
                                checked: values[i + 5],
                                onChange: ()=>{
                                    const n = [
                                        ...values
                                    ];
                                    n[i + 5] = !n[i + 5];
                                    setValues(n);
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 19,
                                columnNumber: 974
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: x
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 19,
                                columnNumber: 1085
                            }, this)
                        ]
                    }, x, true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 19,
                        columnNumber: 932
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 19,
                columnNumber: 842
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "settings-save",
                children: "Save preferences"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 19,
                columnNumber: 1117
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 19,
        columnNumber: 430
    }, this);
}
_s4(Notifications, "t+FjKoxSTbx4U/K0DwjQnRUOMoY=");
_c14 = Notifications;
function Help() {
    _s5();
    const [q, setQ] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const faqs = [
        "How long do bank transfers take?",
        "Why is my transfer pending?",
        "How do I reset my transaction PIN?",
        "How do I freeze my virtual card?",
        "What are my account limits?"
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "help-search",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(I, {
                        name: "settings-search"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 20,
                        columnNumber: 264
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        value: q,
                        onChange: (e)=>setQ(e.target.value),
                        placeholder: "Search help articles"
                    }, void 0, false, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 20,
                        columnNumber: 291
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 20,
                columnNumber: 233
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "support-options",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(I, {
                                    name: "settings-chat"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                    lineNumber: 20,
                                    columnNumber: 431
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 428
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Live chat"
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 460
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Average reply in about 2 minutes"
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 476
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 20,
                        columnNumber: 420
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(I, {
                                    name: "settings-mail"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                    lineNumber: 20,
                                    columnNumber: 543
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 540
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Email us"
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 572
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "We reply within 24 hours"
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 587
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 20,
                        columnNumber: 532
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(I, {
                                    name: "settings-call"
                                }, void 0, false, {
                                    fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                    lineNumber: 20,
                                    columnNumber: 646
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 643
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: "Call us"
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 675
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Monday to Saturday, 8am – 8pm"
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 689
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 20,
                        columnNumber: 635
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 20,
                columnNumber: 387
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: "Popular questions"
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 20,
                columnNumber: 748
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "faq-list",
                children: faqs.filter((x)=>x.toLowerCase().includes(q.toLowerCase())).map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                children: [
                                    x,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "›"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                        lineNumber: 20,
                                        columnNumber: 895
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 883
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Find the answer and step-by-step guidance in the SharpPay Help Centre."
                            }, void 0, false, {
                                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                                lineNumber: 20,
                                columnNumber: 919
                            }, this)
                        ]
                    }, x, true, {
                        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                        lineNumber: 20,
                        columnNumber: 866
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/settings/SettingsFlow.tsx",
                lineNumber: 20,
                columnNumber: 774
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/settings/SettingsFlow.tsx",
        lineNumber: 20,
        columnNumber: 231
    }, this);
}
_s5(Help, "xnqptO6ZXf1kwihFH/1CysWbiz0=");
_c15 = Help;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14, _c15;
__turbopack_context__.k.register(_c, "I");
__turbopack_context__.k.register(_c1, "SettingsFlow");
__turbopack_context__.k.register(_c2, "SettingsHeader");
__turbopack_context__.k.register(_c3, "SettingsNav");
__turbopack_context__.k.register(_c4, "Rows");
__turbopack_context__.k.register(_c5, "Profile");
__turbopack_context__.k.register(_c6, "Field");
__turbopack_context__.k.register(_c7, "FormActions");
__turbopack_context__.k.register(_c8, "EditProfile");
__turbopack_context__.k.register(_c9, "Security");
__turbopack_context__.k.register(_c10, "SettingRow");
__turbopack_context__.k.register(_c11, "Password");
__turbopack_context__.k.register(_c12, "Pin");
__turbopack_context__.k.register(_c13, "Devices");
__turbopack_context__.k.register(_c14, "Notifications");
__turbopack_context__.k.register(_c15, "Help");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/settings/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$settings$2f$SettingsFlow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/settings/SettingsFlow.tsx [app-client] (ecmascript)");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/transactions/TransactionsFlow.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "TransactionsFlow",
    ()=>TransactionsFlow
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
"use client";
;
const rows = [
    {
        id: 1,
        icon: "up",
        title: "Transfer to Amaka Eze",
        meta: "GTBank · 0123456789",
        type: "Bank transfer",
        date: "11 Nov, 10:24",
        fullDate: "11 Nov 2026, 10:24",
        status: "Successful",
        amount: "−₦15,000.00",
        reference: "SPY-2611-8F3KQ2",
        direction: "debit",
        fee: "₦10.00"
    },
    {
        id: 2,
        icon: "down",
        title: "Received from Tunde Bakare",
        meta: "SharpPay · @tundeb",
        type: "Transfer",
        date: "11 Nov, 08:10",
        fullDate: "11 Nov 2026, 08:10",
        status: "Successful",
        amount: "+₦25,000.00",
        reference: "SPY-2611-2TB7QA",
        direction: "credit",
        fee: "Free"
    },
    {
        id: 3,
        icon: "up",
        title: "Transfer to Kunle Ade",
        meta: "UBA · 2109876543",
        type: "Bank transfer",
        date: "10 Nov, 21:40",
        fullDate: "10 Nov 2026, 21:40",
        status: "Pending",
        amount: "−₦8,000.00",
        reference: "SPY-2611-5KA3PD",
        direction: "debit",
        fee: "₦10.00"
    },
    {
        id: 4,
        icon: "electricity",
        title: "Ikeja Electric token",
        meta: "Meter 4501 2236 789",
        type: "Bill payment",
        date: "10 Nov, 19:42",
        fullDate: "10 Nov 2026, 19:42",
        status: "Successful",
        amount: "−₦10,000.00",
        reference: "SPB-2611-3TQ9WE",
        direction: "debit",
        fee: "₦100.00"
    },
    {
        id: 5,
        icon: "phone",
        title: "MTN airtime",
        meta: "0801 234 5678",
        type: "Airtime",
        date: "10 Nov, 12:05",
        fullDate: "10 Nov 2026, 12:05",
        status: "Successful",
        amount: "−₦2,000.00",
        reference: "SPB-2611-7JM2NX",
        direction: "debit",
        fee: "Free"
    },
    {
        id: 6,
        icon: "up",
        title: "Transfer to Emeka Obi",
        meta: "Zenith Bank · 2034417710",
        type: "Bank transfer",
        date: "10 Nov, 09:30",
        fullDate: "10 Nov 2026, 09:30",
        status: "Failed",
        amount: "−₦15,000.00",
        reference: "SPY-2611-9X2LM7",
        direction: "debit",
        fee: "₦10.00"
    },
    {
        id: 7,
        icon: "card-store",
        title: "Netflix",
        meta: "Virtual card ••4821",
        type: "Card payment",
        date: "10 Nov, 06:00",
        fullDate: "10 Nov 2026, 06:00",
        status: "Successful",
        amount: "−₦4,400.00",
        reference: "SPC-2611-5NF8RT",
        direction: "debit",
        fee: "Free"
    },
    {
        id: 8,
        icon: "down",
        title: "Wallet funding · Card",
        meta: "Visa ••4821",
        type: "Add Money",
        date: "9 Nov, 16:30",
        fullDate: "9 Nov 2026, 16:30",
        status: "Successful",
        amount: "+₦50,000.00",
        reference: "SPF-2611-4LQ8ZP",
        direction: "credit",
        fee: "₦750.00"
    }
];
const Icon = ({ name, size = 18 })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        src: `/web/${name}.svg`,
        alt: "",
        width: size,
        height: size
    }, void 0, false, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 18,
        columnNumber: 57
    }, ("TURBOPACK compile-time value", void 0));
_c = Icon;
const shareTransaction = async (tx)=>{
    const text = `${tx.title}\n${tx.amount}\n${tx.fullDate}\nReference: ${tx.reference}`;
    if (navigator.share) await navigator.share({
        title: "SharpPay transaction",
        text
    });
    else await navigator.clipboard?.writeText(text);
};
const exportCsv = (items)=>{
    const csv = [
        "Transaction,Details,Type,Date,Status,Amount,Reference",
        ...items.map((x)=>[
                x.title,
                x.meta,
                x.type,
                x.fullDate,
                x.status,
                x.amount,
                x.reference
            ].map((v)=>`"${v.replaceAll('"', '""')}"`).join(","))
    ].join("\n");
    const url = URL.createObjectURL(new Blob([
        csv
    ], {
        type: "text/csv;charset=utf-8"
    }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "sharppay-transactions-november-2026.csv";
    a.click();
    URL.revokeObjectURL(url);
};
function TransactionsFlow({ backHome }) {
    _s();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [filterOpen, setFilterOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [type, setType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("All");
    const [selected, setSelected] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [receipt, setReceipt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const shown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "TransactionsFlow.useMemo[shown]": ()=>rows.filter({
                "TransactionsFlow.useMemo[shown]": (x)=>(type === "All" || type === "Bills" && x.type === "Bill payment" || type === "Card payments" && x.type === "Card payment" || type === "Transfers" && x.type.toLowerCase().includes("transfer")) && `${x.title} ${x.meta} ${x.reference} ${x.amount}`.toLowerCase().includes(query.toLowerCase())
            }["TransactionsFlow.useMemo[shown]"])
    }["TransactionsFlow.useMemo[shown]"], [
        query,
        type
    ]);
    if (selected && receipt) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Receipt, {
        tx: selected,
        back: ()=>setReceipt(false),
        done: ()=>{
            setSelected(null);
            setReceipt(false);
        }
    }, void 0, false, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 22,
        columnNumber: 624
    }, this);
    if (selected) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransactionDetails, {
        tx: selected,
        back: ()=>setSelected(null),
        receipt: ()=>setReceipt(true),
        backHome: backHome
    }, void 0, false, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 22,
        columnNumber: 746
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TransactionsList, {
        query: query,
        setQuery: setQuery,
        rows: shown,
        filterOpen: filterOpen,
        setFilterOpen: setFilterOpen,
        type: type,
        setType: setType,
        select: setSelected
    }, void 0, false, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 22,
        columnNumber: 869
    }, this);
}
_s(TransactionsFlow, "FuCyPrs33OlNHy3I4lzamTFB0iE=");
_c1 = TransactionsFlow;
function TransactionsList({ query, setQuery, rows, filterOpen, setFilterOpen, type, setType, select }) {
    _s1();
    const [month, setMonth] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("November 2026");
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transactions-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "transactions-heading",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                children: "Transactions"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 423
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "All your SharpPay activity in one place."
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 444
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 24,
                        columnNumber: 418
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "export-button",
                        onClick: ()=>exportCsv(rows),
                        children: "Export"
                    }, void 0, false, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 24,
                        columnNumber: 497
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 24,
                columnNumber: 377
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "transactions-toolbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                name: "search",
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 630
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: query,
                                onChange: (e)=>setQuery(e.target.value),
                                placeholder: "Search by name, reference or amount"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 661
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 24,
                        columnNumber: 623
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "filter-anchor",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setFilterOpen(!filterOpen),
                                "aria-expanded": filterOpen,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterIcon, {}, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 24,
                                        columnNumber: 887
                                    }, this),
                                    "Filters"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 811
                            }, this),
                            filterOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FilterPanel, {
                                type: type,
                                setType: setType,
                                close: ()=>setFilterOpen(false)
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 929
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 24,
                        columnNumber: 780
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "month-select",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                name: "calendar",
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1045
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: month,
                                onChange: (e)=>setMonth(e.target.value),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        children: "November 2026"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 24,
                                        columnNumber: 1139
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        children: "October 2026"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 24,
                                        columnNumber: 1169
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        children: "September 2026"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 24,
                                        columnNumber: 1198
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1078
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                name: "chevron-down",
                                size: 18
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1238
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 24,
                        columnNumber: 1013
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 24,
                columnNumber: 585
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "transactions-table",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Transaction"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1337
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Type"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1361
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Date"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1378
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Status"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1395
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "Amount"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1414
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 24,
                        columnNumber: 1329
                    }, this),
                    rows.map((tx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            className: "transaction-row",
                            onClick: ()=>select(tx),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "transaction-name",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: tx.direction,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                name: tx.icon
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                                lineNumber: 24,
                                                columnNumber: 1592
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                            lineNumber: 24,
                                            columnNumber: 1564
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            children: [
                                                tx.title,
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                    children: tx.meta
                                                }, void 0, false, {
                                                    fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                                    lineNumber: 24,
                                                    columnNumber: 1631
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                            lineNumber: 24,
                                            columnNumber: 1618
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                    lineNumber: 24,
                                    columnNumber: 1529
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: tx.type
                                }, void 0, false, {
                                    fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                    lineNumber: 24,
                                    columnNumber: 1666
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: tx.date
                                }, void 0, false, {
                                    fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                    lineNumber: 24,
                                    columnNumber: 1688
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                        className: tx.status.toLowerCase(),
                                        children: tx.status
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 24,
                                        columnNumber: 1716
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                    lineNumber: 24,
                                    columnNumber: 1710
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    className: tx.direction,
                                    children: tx.amount
                                }, void 0, false, {
                                    fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                    lineNumber: 24,
                                    columnNumber: 1779
                                }, this)
                            ]
                        }, tx.id, true, {
                            fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                            lineNumber: 24,
                            columnNumber: 1456
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "Showing ",
                                    rows.length,
                                    " of 126 transactions"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1851
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setPage(Math.max(1, page - 1)),
                                        children: "‹"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 24,
                                        columnNumber: 1910
                                    }, this),
                                    [
                                        1,
                                        2,
                                        3
                                    ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: page === n ? "active" : "",
                                            onClick: ()=>setPage(n),
                                            children: n
                                        }, n, false, {
                                            fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                            lineNumber: 24,
                                            columnNumber: 1986
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: true,
                                        children: "…"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 24,
                                        columnNumber: 2074
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: page === 16 ? "active" : "",
                                        onClick: ()=>setPage(16),
                                        children: "16"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 24,
                                        columnNumber: 2101
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setPage(Math.min(16, page + 1)),
                                        children: "›"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 24,
                                        columnNumber: 2180
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 24,
                                columnNumber: 1905
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 24,
                        columnNumber: 1843
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 24,
                columnNumber: 1289
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 24,
        columnNumber: 342
    }, this);
}
_s1(TransactionsList, "Xth0l9BnQrTYMyE0IUGOAVF3UfI=");
_c2 = TransactionsList;
function FilterIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 20 20",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 5h14M6 10h8M8.5 15h3",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round"
        }, void 0, false, {
            fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
            lineNumber: 26,
            columnNumber: 74
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 26,
        columnNumber: 30
    }, this);
}
_c3 = FilterIcon;
function FilterPanel({ type, setType, close }) {
    _s2();
    const [range, setRange] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("This month");
    const [min, setMin] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("₦0");
    const [max, setMax] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("Any");
    const reset = ()=>{
        setType("All");
        setRange("This month");
        setMin("₦0");
        setMax("Any");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
        className: "transaction-filters",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Filters"
            }, void 0, false, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 27,
                columnNumber: 339
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: "Transaction type"
            }, void 0, false, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 27,
                columnNumber: 355
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "type-chips",
                children: [
                    "All",
                    "Transfers",
                    "Bills",
                    "Card payments"
                ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: type === x ? "selected" : "",
                        onClick: ()=>setType(x),
                        children: x
                    }, x, false, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 27,
                        columnNumber: 466
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 27,
                columnNumber: 386
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                children: "Date range"
            }, void 0, false, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 27,
                columnNumber: 562
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "type-chips dates",
                children: [
                    "Last 7 days",
                    "This month",
                    "Last 3 months",
                    "Custom"
                ].map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: range === x ? "selected" : "",
                        onClick: ()=>setRange(x),
                        children: x
                    }, x, false, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 27,
                        columnNumber: 683
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 27,
                columnNumber: 587
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "date-fields",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "From",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "date",
                                defaultValue: "2026-11-01"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 27,
                                columnNumber: 821
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 27,
                        columnNumber: 810
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "To",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "date",
                                defaultValue: "2026-11-11"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 27,
                                columnNumber: 884
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 27,
                        columnNumber: 875
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 27,
                columnNumber: 781
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "date-fields",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Min amount",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: min,
                                onChange: (e)=>setMin(e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 27,
                                columnNumber: 990
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 27,
                        columnNumber: 973
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Max amount",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                value: max,
                                onChange: (e)=>setMax(e.target.value)
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 27,
                                columnNumber: 1072
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 27,
                        columnNumber: 1055
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 27,
                columnNumber: 944
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: reset,
                        children: "Reset"
                    }, void 0, false, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 27,
                        columnNumber: 1151
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: close,
                        children: "Apply filters"
                    }, void 0, false, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 27,
                        columnNumber: 1189
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 27,
                columnNumber: 1143
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 27,
        columnNumber: 300
    }, this);
}
_s2(FilterPanel, "zN7cmcaQqEBsZlTy+1qG0TIUsdE=");
_c4 = FilterPanel;
function TransactionDetails({ tx, back, receipt, backHome: _backHome }) {
    _s3();
    const incoming = tx.direction === "credit";
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(tx.status);
    const [reported, setReported] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transaction-detail-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: back,
                        children: "←"
                    }, void 0, false, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 29,
                        columnNumber: 307
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Transactions"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 345
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                children: "Transaction details"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 372
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 29,
                        columnNumber: 340
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "detail-header-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "share-action",
                                onClick: ()=>shareTransaction(tx),
                                children: "Share"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 445
                            }, this),
                            status === "Successful" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "receipt-action",
                                onClick: receipt,
                                children: "View receipt"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 551
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 29,
                        columnNumber: 406
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 29,
                columnNumber: 299
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "transaction-detail-grid",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "transaction-detail-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                className: incoming ? "credit" : "",
                                children: tx.amount
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 727
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: tx.title
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 788
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                className: status.toLowerCase(),
                                children: status
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 807
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: "Type"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 861
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: incoming ? "Transfer received" : tx.type
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 874
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: incoming ? "From" : "To"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 921
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: tx.meta
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 952
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: "Date"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 970
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: tx.fullDate
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 983
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: "Reference"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1005
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: tx.reference
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1023
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        children: status === "Failed" ? "Reason" : "Fee"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1046
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        children: status === "Failed" ? "Recipient bank unavailable" : tx.fee
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1089
                                    }, this),
                                    status === "Successful" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                children: incoming ? "Credited to" : "Paid from"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                                lineNumber: 29,
                                                columnNumber: 1179
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                children: "SharpPay wallet"
                                            }, void 0, false, {
                                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                                lineNumber: 29,
                                                columnNumber: 1224
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1177
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 857
                            }, this),
                            status === "Pending" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "transaction-note",
                                children: "UBA hasn't confirmed this transfer yet. Most pending transfers complete within 24 hours. If it fails, the money returns to your wallet automatically."
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 1278
                            }, this),
                            status === "Failed" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "transaction-note error",
                                        children: "No money left your wallet. You can try this transfer again now."
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1491
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "retry-button",
                                        onClick: ()=>setStatus("Pending"),
                                        children: "Try again"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1596
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 1489
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 29,
                        columnNumber: 682
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "timeline",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "Status timeline"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1733
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Timeline, {
                                        status: status
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1757
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 1703
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                className: "transaction-help",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "Something wrong?"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1832
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: reported ? "Your report has been submitted. Our support team will review it." : "If you do not recognise this transaction, report it and our team will look into it."
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 1857
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setReported(true),
                                        disabled: reported,
                                        children: reported ? "Issue reported" : "Report an issue"
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 29,
                                        columnNumber: 2027
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 29,
                                columnNumber: 1794
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 29,
                        columnNumber: 1696
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 29,
                columnNumber: 641
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 29,
        columnNumber: 258
    }, this);
}
_s3(TransactionDetails, "Jbm0w5RRFmGFq/vgfFpEavJZq4I=");
_c5 = TransactionDetails;
function Timeline({ status }) {
    const items = status === "Successful" ? [
        [
            "Payment initiated",
            "Confirmed with PIN"
        ],
        [
            "Processed",
            "Sent to the recipient"
        ],
        [
            "Completed",
            "Recipient credited"
        ]
    ] : status === "Pending" ? [
        [
            "Payment initiated",
            "Confirmed with PIN · 21:40"
        ],
        [
            "Processing",
            "Waiting for UBA to confirm"
        ],
        [
            "Completed",
            "Recipient credited"
        ]
    ] : [
        [
            "Payment initiated",
            "Confirmed with PIN · 09:30"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: `timeline-list ${status.toLowerCase()}`,
        children: items.map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: status === "Pending" && i === 1 ? "current" : status === "Pending" && i === 2 ? "future" : "",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                        children: status === "Successful" || i === 0 ? "✓" : i + 1
                    }, void 0, false, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 30,
                        columnNumber: 587
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                children: x[0]
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 30,
                                columnNumber: 638
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: x[1]
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 30,
                                columnNumber: 651
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 30,
                        columnNumber: 632
                    }, this)
                ]
            }, x[0], true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 30,
                columnNumber: 485
            }, this))
    }, void 0, false, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 30,
        columnNumber: 410
    }, this);
}
_c6 = Timeline;
function Receipt({ tx, back, done }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "transaction-receipt-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: back,
                        children: "←"
                    }, void 0, false, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 31,
                        columnNumber: 127
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Transactions"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 165
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                children: "Receipt"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 192
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 31,
                        columnNumber: 160
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>window.print(),
                                children: "Download PDF"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 219
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>shareTransaction(tx),
                                children: "Share"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 277
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: done,
                                children: "Done"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 334
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 31,
                        columnNumber: 214
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 31,
                columnNumber: 119
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "receipt-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "receipt-brand",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/web/bolt-yellow.svg",
                                        alt: ""
                                    }, void 0, false, {
                                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                        lineNumber: 31,
                                        columnNumber: 456
                                    }, this),
                                    "SharpPay"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 450
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                children: "Successful"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 511
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 31,
                        columnNumber: 419
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "receipt-amount",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                children: "Amount"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 568
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: tx.amount
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 589
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 31,
                        columnNumber: 536
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Transaction"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 627
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: tx.title
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 647
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Details"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 666
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: tx.meta
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 682
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Type"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 700
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: tx.type
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 713
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Date"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 731
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: tx.fullDate
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 744
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Reference"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 766
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: tx.reference
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 784
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Fee"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 807
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: tx.fee
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 819
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                children: "Account holder"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 836
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                children: "Chidinma Okafor · SharpPay"
                            }, void 0, false, {
                                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                                lineNumber: 31,
                                columnNumber: 859
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 31,
                        columnNumber: 623
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                        children: "Thank you for using SharpPay. Keep this receipt for your records."
                    }, void 0, false, {
                        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                        lineNumber: 31,
                        columnNumber: 899
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
                lineNumber: 31,
                columnNumber: 385
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/features/transactions/TransactionsFlow.tsx",
        lineNumber: 31,
        columnNumber: 77
    }, this);
}
_c7 = Receipt;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7;
__turbopack_context__.k.register(_c, "Icon");
__turbopack_context__.k.register(_c1, "TransactionsFlow");
__turbopack_context__.k.register(_c2, "TransactionsList");
__turbopack_context__.k.register(_c3, "FilterIcon");
__turbopack_context__.k.register(_c4, "FilterPanel");
__turbopack_context__.k.register(_c5, "TransactionDetails");
__turbopack_context__.k.register(_c6, "Timeline");
__turbopack_context__.k.register(_c7, "Receipt");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/features/transactions/index.ts [app-client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$features$2f$transactions$2f$TransactionsFlow$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/features/transactions/TransactionsFlow.tsx [app-client] (ecmascript)");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/shared/ui/AssetIcon.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AssetIcon",
    ()=>AssetIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
function AssetIcon({ name, size = 24, className = "figma-icon" }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
        className: className,
        src: `/web/${name}.svg`,
        alt: "",
        width: size,
        height: size,
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/src/shared/ui/AssetIcon.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = AssetIcon;
var _c;
__turbopack_context__.k.register(_c, "AssetIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_1qobfrmwab2jp._.js.map