const Groupreports = [
    {
        month: "2026-01",
        projects: [
            {
                projectId: { _id: "p1", name: "Website Redesign" },
                employeeId: { _id: "e1", name: "Alice" },
                reviewerId: { _id: "r1", name: "Ajay" },
                reviewMonth: "2026-01-01T00:00:00.000Z",
                milestones: [
                    { content: "UI improvements", value: 8 },
                    { content: "Backend integration", value: 4 }
                ],
                patternsToAddress: [
                    { content: "Fix login bugs", value: -3 },
                    { content: "Optimize images", value: -3 },
                    { content: "Improve caching", value: -3 }
                ],
                memos: [
                    { content: "Team collaboration note", value: -3 },
                    { content: "Pending documentation", value: -3 },
                    { content: "Testing issues", value: -3 }
                ]
            },
            {
                projectId: { _id: "p2", name: "Landing Page Update" },
                employeeId: { _id: "e2", name: "Bob" },
                reviewerId: { _id: "r1", name: "Ajay" },
                reviewMonth: "2026-01-01T00:00:00.000Z",
                milestones: [
                    { content: "Header redesign", value: 5 },
                    { content: "CTA optimization", value: 6 }
                ],
                patternsToAddress: [
                    { content: "Reduce CSS bloat", value: -2 },
                    { content: "Fix mobile responsiveness", value: -1 }
                ],
                memos: [
                    { content: "Client feedback incorporated", value: -1 },
                    { content: "QA pending", value: -2 }
                ]
            },
            {
                projectId: { _id: "p2", name: "Landing Page Update" },
                employeeId: { _id: "e2", name: "Bob" },
                reviewerId: { _id: "r1", name: "Ajay" },
                reviewMonth: "2026-01-01T00:00:00.000Z",
                milestones: [
                    { content: "Header redesign", value: 5 },
                    { content: "CTA optimization", value: 6 }
                ],
                patternsToAddress: [
                    { content: "Reduce CSS bloat", value: -2 },
                    { content: "Fix mobile responsiveness", value: -1 }
                ],
                memos: [
                    { content: "Client feedback incorporated", value: -1 },
                    { content: "QA pending", value: -2 }
                ]
            }
        ]
    },
    {
        month: "2026-02",
        projects: [
            {
                projectId: { _id: "p3", name: "Mobile App Launch" },
                employeeId: { _id: "e1", name: "Alice" },
                reviewerId: { _id: "r1", name: "Ajay" },
                reviewMonth: "2026-02-01T00:00:00.000Z",
                milestones: [
                    { content: "User registration flow", value: 7 },
                    { content: "Push notifications", value: 2 }
                ],
                patternsToAddress: [
                    { content: "Crash on login", value: -5 },
                    { content: "Slow loading screens", value: -4 }
                ],
                memos: [
                    { content: "App store requirements", value: -5 },
                    { content: "Pending marketing assets", value: -4 }
                ]
            },
            {
                projectId: { _id: "p4", name: "Marketing Website Update" },
                employeeId: { _id: "e3", name: "Charlie" },
                reviewerId: { _id: "r1", name: "Ajay" },
                reviewMonth: "2026-02-01T00:00:00.000Z",
                milestones: [
                    { content: "SEO optimization", value: 6 },
                    { content: "Landing page A/B test", value: 4 }
                ],
                patternsToAddress: [
                    { content: "Slow page load", value: -3 },
                    { content: "Broken links", value: -2 }
                ],
                memos: [
                    { content: "Marketing notes", value: -1 },
                    { content: "Client approval pending", value: -2 }
                ]
            }
        ]
    },
    {
        month: "2026-03",
        projects: [
            {
                projectId: { _id: "p5", name: "CRM Integration" },
                employeeId: { _id: "e1", name: "Alice" },
                reviewerId: { _id: "r1", name: "Ajay" },
                reviewMonth: "2026-03-01T00:00:00.000Z",
                milestones: [
                    { content: "Data sync setup", value: 5 },
                    { content: "Workflow automation", value: 8 }
                ],
                patternsToAddress: [
                    { content: "Duplicate contacts", value: -4 },
                    { content: "Slow reports", value: -4 },
                    { content: "Integration errors", value: -4 }
                ],
                memos: [
                    { content: "Team feedback", value: -4 },
                    { content: "Pending client sign-off", value: -4 },
                    { content: "Documentation incomplete", value: -4 }
                ]
            }
        ]
    }
];

module.exports = { Groupreports };
