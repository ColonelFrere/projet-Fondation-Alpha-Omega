(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/components/countdown.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Countdown",
    ()=>Countdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/lib/data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function calcTimeLeft() {
    const diff = new Date(__TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$lib$2f$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EVENT_DATE"]).getTime() - Date.now();
    if (diff <= 0) return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
    };
    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor(diff / (1000 * 60 * 60) % 24),
        minutes: Math.floor(diff / (1000 * 60) % 60),
        seconds: Math.floor(diff / 1000 % 60)
    };
}
function Countdown() {
    _s();
    const [time, setTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Countdown.useEffect": ()=>{
            setTime(calcTimeLeft());
            const interval = setInterval({
                "Countdown.useEffect.interval": ()=>setTime(calcTimeLeft())
            }["Countdown.useEffect.interval"], 1000);
            return ({
                "Countdown.useEffect": ()=>clearInterval(interval)
            })["Countdown.useEffect"];
        }
    }["Countdown.useEffect"], []);
    if (!time) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-2 text-muted-foreground",
            "aria-label": "Compte à rebours en chargement",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                    className: "h-5 w-5",
                    "aria-hidden": "true"
                }, void 0, false, {
                    fileName: "[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/components/countdown.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "Chargement…"
                }, void 0, false, {
                    fileName: "[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/components/countdown.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/components/countdown.tsx",
            lineNumber: 36,
            columnNumber: 7
        }, this);
    }
    const blocks = [
        {
            value: time.days,
            label: 'jours'
        },
        {
            value: time.hours,
            label: 'heures'
        },
        {
            value: time.minutes,
            label: 'min'
        },
        {
            value: time.seconds,
            label: 'sec'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-3 sm:gap-4",
        role: "timer",
        "aria-live": "polite",
        "aria-atomic": "true",
        "aria-label": `Compte à rebours : ${time.days} jours, ${time.hours} heures, ${time.minutes} minutes, ${time.seconds} secondes avant le forum`,
        children: blocks.map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-2xl sm:text-3xl font-display font-bold text-primary tabular-nums",
                        children: String(b.value).padStart(2, '0')
                    }, void 0, false, {
                        fileName: "[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/components/countdown.tsx",
                        lineNumber: 60,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs text-muted-foreground",
                        children: b.label
                    }, void 0, false, {
                        fileName: "[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/components/countdown.tsx",
                        lineNumber: 63,
                        columnNumber: 11
                    }, this)
                ]
            }, b.label, true, {
                fileName: "[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/components/countdown.tsx",
                lineNumber: 59,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/components/countdown.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
_s(Countdown, "t5SmOhh13g3g0U8h9STA+7f4x44=");
_c = Countdown;
var _c;
__turbopack_context__.k.register(_c, "Countdown");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/lib/data.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// === DONNÉES D'EXEMPLE — Programme, Intervenants, FAQ ===
// Toutes ces données sont facilement modifiables ici.
__turbopack_context__.s([
    "AUDIENCE_LABELS",
    ()=>AUDIENCE_LABELS,
    "EVENT_ADDRESS",
    ()=>EVENT_ADDRESS,
    "EVENT_DATE",
    ()=>EVENT_DATE,
    "EVENT_VENUE",
    ()=>EVENT_VENUE,
    "FAQ_ITEMS",
    ()=>FAQ_ITEMS,
    "PROFILE_OPTIONS",
    ()=>PROFILE_OPTIONS,
    "REMINDER_TEMPLATES",
    ()=>REMINDER_TEMPLATES,
    "SESSIONS",
    ()=>SESSIONS,
    "SPEAKERS",
    ()=>SPEAKERS,
    "THEME_LABELS",
    ()=>THEME_LABELS
]);
const EVENT_DATE = '2027-10-13T08:30:00+02:00';
const EVENT_VENUE = 'Maison de la Radio et de la Musique';
const EVENT_ADDRESS = '116 avenue du Président Kennedy, 75016 Paris';
const PROFILE_OPTIONS = [
    {
        value: 'etudiant',
        label: 'Étudiant·e'
    },
    {
        value: 'parent',
        label: 'Parent d\'élève'
    },
    {
        value: 'citoyen',
        label: 'Citoyen·ne'
    },
    {
        value: 'enseignant',
        label: 'Enseignant·e'
    },
    {
        value: 'journaliste',
        label: 'Journaliste'
    },
    {
        value: 'association',
        label: 'Association / Fondation'
    },
    {
        value: 'entreprise',
        label: 'Entreprise / Mécène'
    },
    {
        value: 'autre',
        label: 'Autre'
    }
];
const SPEAKERS = [
    {
        id: 's1',
        name: 'À confirmer — Intervenant·e 1',
        role: 'Parrain / Marraine de l\'édition 2027',
        organization: '',
        bio: 'Le parrain ou la marraine de cette 2e édition sera annoncé prochainement.'
    },
    {
        id: 's2',
        name: 'À confirmer — Intervenant·e 2',
        role: 'Expert·e en éducation',
        organization: '',
        bio: 'Spécialiste reconnu·e des politiques éducatives et de l\'innovation pédagogique.'
    },
    {
        id: 's3',
        name: 'À confirmer — Intervenant·e 3',
        role: 'Responsable associatif',
        organization: '',
        bio: 'Acteur ou actrice de terrain engagé·e dans la lutte contre le décrochage scolaire.'
    },
    {
        id: 's4',
        name: 'À confirmer — Intervenant·e 4',
        role: 'Chercheur / Chercheuse',
        organization: '',
        bio: 'Chercheur ou chercheuse en sciences de l\'éducation ou en neurosciences.'
    }
];
const SESSIONS = [
    {
        id: 'sess-1',
        title: 'Ouverture — L\'éducation, un défi collectif',
        description: 'Discours d\'ouverture et présentation des enjeux de cette 2e édition.',
        startTime: '09:00',
        endTime: '09:30',
        room: 'Grand Auditorium',
        theme: 'citoyennete',
        audiences: [
            'etudiants',
            'parents',
            'citoyens',
            'enseignants',
            'journalistes',
            'associations'
        ],
        speakers: [
            's1'
        ]
    },
    {
        id: 'sess-2',
        title: 'Table ronde — L\'IA au service de la réussite scolaire',
        description: 'Comment l\'intelligence artificielle peut aider les enseignants et personnaliser l\'apprentissage ?',
        startTime: '09:45',
        endTime: '10:45',
        room: 'Grand Auditorium',
        theme: 'ia-education',
        audiences: [
            'enseignants',
            'etudiants',
            'citoyens'
        ],
        speakers: [
            's2',
            's4'
        ]
    },
    {
        id: 'sess-3',
        title: 'Atelier — Parents, premiers éducateurs',
        description: 'Comment accompagner son enfant dans sa scolarité ? Outils et témoignages.',
        startTime: '11:00',
        endTime: '12:00',
        room: 'Salle 1',
        theme: 'parents',
        audiences: [
            'parents',
            'citoyens'
        ],
        speakers: [
            's3'
        ]
    },
    {
        id: 'sess-4',
        title: 'Débat — Décrochage scolaire : prévenir plutôt que guérir',
        description: 'Échanges sur les stratégies de prévention du décrochage dès la maternelle.',
        startTime: '11:00',
        endTime: '12:00',
        room: 'Grand Auditorium',
        theme: 'decrochage',
        audiences: [
            'enseignants',
            'associations',
            'citoyens'
        ],
        speakers: [
            's2',
            's3'
        ]
    },
    {
        id: 'sess-5',
        title: 'Pause déjeuner & networking',
        description: 'Moment d\'échange libre entre les participants, intervenants et associations.',
        startTime: '12:30',
        endTime: '14:00',
        room: 'Espace Foyer',
        theme: 'citoyennete',
        audiences: [
            'etudiants',
            'parents',
            'citoyens',
            'enseignants',
            'journalistes',
            'associations'
        ],
        speakers: []
    },
    {
        id: 'sess-6',
        title: 'Table ronde — Enseignants : redonner du sens au métier',
        description: 'Quelles conditions pour attirer, former et retenir les enseignants ?',
        startTime: '14:00',
        endTime: '15:00',
        room: 'Grand Auditorium',
        theme: 'enseignants',
        audiences: [
            'enseignants',
            'etudiants',
            'associations'
        ],
        speakers: [
            's4'
        ]
    },
    {
        id: 'sess-7',
        title: 'Atelier — Citoyens engagés pour l\'école',
        description: 'Comment s\'engager concrètement pour l\'éducation dans son quartier ?',
        startTime: '14:00',
        endTime: '15:00',
        room: 'Salle 2',
        theme: 'citoyennete',
        audiences: [
            'citoyens',
            'parents',
            'associations'
        ],
        speakers: [
            's3'
        ]
    },
    {
        id: 'sess-8',
        title: 'Grand Oral — Les responsables politiques face à l\'éducation',
        description: 'Clôture de la journée : interventions de responsables politiques de tous bords, dans le respect de la neutralité.',
        startTime: '16:00',
        endTime: '17:30',
        room: 'Grand Auditorium',
        theme: 'grand-oral',
        audiences: [
            'etudiants',
            'parents',
            'citoyens',
            'enseignants',
            'journalistes',
            'associations'
        ],
        speakers: []
    }
];
const THEME_LABELS = {
    'ia-education': 'IA & Éducation',
    'decrochage': 'Décrochage scolaire',
    'parents': 'Parents & Famille',
    'enseignants': 'Enseignants',
    'citoyennete': 'Citoyenneté',
    'table-ronde': 'Table ronde',
    'grand-oral': 'Grand Oral'
};
const AUDIENCE_LABELS = {
    'etudiants': 'Étudiants',
    'parents': 'Parents',
    'citoyens': 'Citoyens',
    'enseignants': 'Enseignants',
    'journalistes': 'Journalistes',
    'associations': 'Associations'
};
const FAQ_ITEMS = [
    {
        question: 'Le forum est-il gratuit ?',
        answer: 'Oui, le Grand Forum de l\'Éducation est entièrement gratuit et ouvert à toutes et tous. L\'inscription est obligatoire pour des raisons d\'organisation et de sécurité.'
    },
    {
        question: 'Qui peut participer ?',
        answer: 'Tout le monde ! Étudiants, parents, enseignants, citoyens, journalistes, acteurs associatifs… Le forum est un espace de débat citoyen ouvert.'
    },
    {
        question: 'Comment se rendre à la Maison de la Radio ?',
        answer: 'Métro ligne 6 (Passy) ou ligne 9 (Ranelagh), RER C (Avenue du Président Kennedy), bus 22, 52, 72. L\'entrée est accessible aux personnes à mobilité réduite.'
    },
    {
        question: 'Y a-t-il un parking ?',
        answer: 'Il n\'y a pas de parking dédié. Nous recommandons les transports en commun ou le Vélib\' (station à proximité).'
    },
    {
        question: 'Puis-je venir pour une partie de la journée seulement ?',
        answer: 'Bien sûr. Lors de votre inscription, choisissez les sessions qui vous intéressent. Mais nous vous encourageons à arriver dès le matin pour profiter pleinement de la journée !'
    },
    {
        question: 'Le forum est-il accessible aux personnes en situation de handicap ?',
        answer: 'Oui. La Maison de la Radio est accessible PMR. Si vous avez des besoins spécifiques, contactez-nous et nous ferons le nécessaire.'
    },
    {
        question: 'Mes données personnelles sont-elles protégées ?',
        answer: 'Oui. Vos données sont traitées conformément au RGPD, uniquement pour l\'organisation du forum. Consultez notre politique de confidentialité pour plus de détails.'
    }
];
const REMINDER_TEMPLATES = [
    {
        id: 'j-30',
        label: 'J-30',
        subject: 'Plus que 30 jours avant le Grand Forum de l\'Éducation !',
        body: 'Bonjour {prénom},\n\nLe Grand Forum de l\'Éducation 2027, c\'est dans un mois ! Préparez-vous à une journée riche en échanges sur l\'avenir de l\'école.\n\nVotre inscription est confirmée. Ajoutez l\'événement à votre calendrier pour ne pas oublier.\n\nÀ très bientôt,\nL\'équipe du Grand Forum'
    },
    {
        id: 'j-7',
        label: 'J-7',
        subject: 'C\'est la semaine prochaine !',
        body: 'Bonjour {prénom},\n\nDans 7 jours, retrouvez-nous à la Maison de la Radio pour le Grand Forum de l\'Éducation. Voici les sessions que vous avez sélectionnées :\n{sessions}\n\nConseil : arrivez avant 9h pour ne rien manquer !\n\nÀ mercredi,\nL\'équipe du Grand Forum'
    },
    {
        id: 'j-1',
        label: 'J-1',
        subject: 'C\'est demain — on vous attend !',
        body: 'Bonjour {prénom},\n\nDemain, c\'est le jour J ! Le Grand Forum de l\'Éducation vous attend à la Maison de la Radio dès 8h30.\n\n📍 116 avenue du Président Kennedy, 75016 Paris\n🚇 Métro Passy (ligne 6) ou Ranelagh (ligne 9)\n\nMontrez votre billet (email de confirmation) à l\'accueil.\n\nÀ demain !'
    },
    {
        id: 'jour-j',
        label: 'Jour J (matin)',
        subject: 'On y est ! Bienvenue au Grand Forum',
        body: 'Bonjour {prénom},\n\nC\'est aujourd\'hui ! Les portes ouvrent à 8h30, la première session démarre à 9h.\n\n☀️ Bonne journée au Grand Forum de l\'Éducation 2027 !\n\n#GrandForumEducation'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Clock
]);
/**
 * @license lucide-react v0.446.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Clock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Clock", [
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ],
    [
        "polyline",
        {
            points: "12 6 12 12 16 14",
            key: "68esgv"
        }
    ]
]);
;
}),
"[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript) <export default as Clock>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Clock",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Users$2f$walid$2f$Downloads$2f$forum_alphaomega_2027_windows$2f$nextjs_space$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Users/walid/Downloads/forum_alphaomega_2027_windows/nextjs_space/node_modules/lucide-react/dist/esm/icons/clock.js [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=Users_walid_Downloads_forum_alphaomega_2027_windows_nextjs_space_01t-1yfe93qo2._.js.map