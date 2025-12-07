export const menuList = [
    {
        id: 0,
        name: "Dashboard",
        path: "#",
        icon: "feather-airplay",
        dropdownMenu: []
    },

    // -----------------------------
    // Media / Certifications / TPA
    // -----------------------------
    {
        id: 1,
        name: "Media & Certifications",
        path: "#",
        icon: "feather-award",
        dropdownMenu: [
            { id: 1, name: "Gallery", path: "#", subdropdownMenu: false },
            { id: 2, name: "Certifications", path: "#", subdropdownMenu: false },
            { id: 3, name: "TPA", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // Doctors
    // -----------------------------
    {
        id: 2,
        name: "Doctors Management",
        path: "#",
        icon: "feather-user",
        dropdownMenu: [
            { id: 1, name: "Add Doctor", path: "#", subdropdownMenu: false },
            { id: 2, name: "Manage Doctors", path: "#", subdropdownMenu: false },
            { id: 3, name: "Bulk Upload Doctors", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // Treatment Management
    // -----------------------------
    {
        id: 3,
        name: "Treatment Management",
        path: "#",
        icon: "feather-activity",
        dropdownMenu: [
            { id: 1, name: "Treatment Form (UI)", path: "#", subdropdownMenu: false },
            { id: 2, name: "Treatment Backend + Validation", path: "#", subdropdownMenu: false },
            { id: 3, name: "Bulk Treatment Upload", path: "#", subdropdownMenu: false },
            { id: 4, name: "Treatment Dashboard", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // Patient Website
    // -----------------------------
    {
        id: 4,
        name: "Patient Website",
        path: "#",
        icon: "feather-globe",
        dropdownMenu: [
            { id: 1, name: "Homepage", path: "#", subdropdownMenu: false },
            { id: 2, name: "Search Bar", path: "#", subdropdownMenu: false },
            { id: 3, name: "Hospital Listing + Filters", path: "#", subdropdownMenu: false },
            { id: 4, name: "Comparison Engine", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // Cost & Implants
    // -----------------------------
    {
        id: 5,
        name: "Cost & Implant System",
        path: "#",
        icon: "feather-dollar-sign",
        dropdownMenu: [
            { id: 1, name: "Dynamic Cost Calculator", path: "#", subdropdownMenu: false },
            { id: 2, name: "Implant Master", path: "#", subdropdownMenu: false },
            { id: 3, name: "Implant Comparison", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // Reviews
    // -----------------------------
    {
        id: 6,
        name: "Review System",
        path: "#",
        icon: "feather-star",
        dropdownMenu: [
            { id: 1, name: "User Reviews", path: "#", subdropdownMenu: false },
            { id: 2, name: "Like/Dislike", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // Blood Request
    // -----------------------------
    {
        id: 7,
        name: "Blood Request System",
        path: "#",
        icon: "feather-star",
        dropdownMenu: [
            { id: 1, name: "Blood Requests", path: "#", subdropdownMenu: false },
            { id: 2, name: "Donor Registration", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // Ads & Marketing
    // -----------------------------
    {
        id: 8,
        name: "Marketing & Ads",
        path: "#",
        icon: "feather-star",
        dropdownMenu: [
            { id: 1, name: "Ads Manager Wizard", path: "#", subdropdownMenu: false },
            { id: 2, name: "Razorpay Integration", path: "#", subdropdownMenu: false },
            { id: 3, name: "Campaign Analytics", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // CMS Logs / File Manager / Audit Trail
    // -----------------------------
    {
        id: 9,
        name: "System Administration",
        path: "#",
        icon: "feather-shield",
        dropdownMenu: [
            { id: 1, name: "CMS Logs", path: "#", subdropdownMenu: false },
            { id: 2, name: "Audit Trail", path: "#", subdropdownMenu: false },
            { id: 3, name: "Activity Logs", path: "#", subdropdownMenu: false },
            { id: 4, name: "Error Logs", path: "#", subdropdownMenu: false },
            { id: 5, name: "Admin Logs", path: "#", subdropdownMenu: false },
            { id: 6, name: "System Monitoring", path: "#", subdropdownMenu: false },
            { id: 7, name: "File Management", path: "#", subdropdownMenu: false },
            { id: 8, name: "Backup Manager", path: "#", subdropdownMenu: false },
            { id: 9, name: "API Keys", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // Settings
    // -----------------------------
    {
        id: 10,
        name: "Settings",
        path: "#",
        icon: "feather-settings",
        dropdownMenu: [
            { id: 1, name: "General", path: "#", subdropdownMenu: false },
            { id: 2, name: "SEO", path: "#", subdropdownMenu: false },
            { id: 3, name: "Localization", path: "#", subdropdownMenu: false },
            { id: 4, name: "Notifications", path: "#", subdropdownMenu: false },
            { id: 5, name: "Finance Settings", path: "#", subdropdownMenu: false },
            { id: 6, name: "Email Settings", path: "#", subdropdownMenu: false },
            { id: 7, name: "Payment Gateways", path: "#", subdropdownMenu: false },
            { id: 8, name: "Roles & Permissions", path: "#", subdropdownMenu: false },
        ]
    },

    // -----------------------------
    // Help Center
    // -----------------------------
    {
        id: 11,
        name: "Help Center",
        path: "#",
        icon: "feather-life-buoy",
        dropdownMenu: [
            { id: 1, name: "Support", path: "#", subdropdownMenu: false },
            { id: 2, name: "Knowledge Base", path: "#", subdropdownMenu: false },
            { id: 3, name: "Documentation", path: "#", subdropdownMenu: false },
        ]
    },
];
