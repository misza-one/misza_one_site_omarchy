// Site content — edit this file to change what the terminal shows.
(function () {
    'use strict';

    const DATA = {
        about: {
            name: 'Misza',
            tagline: 'Developer. Linux person. Omarchy enthusiast.',
            lines: [
                { text: 'I build things for the command line and the desktop.' },
                { text: 'These days mostly around Omarchy — Hyprland, the omarchy-shell, and plugins for it.' },
                { text: 'If it has a terminal, I probably live in it.' }
            ]
        },

        // Projects shown by `projects`. Edit freely.
        projects: [
            {
                name: 'homeassistant_addons',
                description: 'Home Assistant add-ons',
                url: 'https://github.com/misza-one/homeassistant_addons'
            },
            {
                name: 'logicgraph',
                description: 'TypeScript project',
                url: 'https://github.com/misza-one/logicgraph'
            },
            {
                name: 'miszacopter-mods',
                description: 'Sights, radar and cockpit screens for helicopters in Arma Reforger',
                url: 'https://github.com/misza-one/miszacopter-mods'
            },
            {
                name: 'misza_one',
                description: 'This site (and its predecessors)',
                url: 'https://github.com/misza-one/misza_one'
            },
            {
                name: 'pfandabholen.de',
                description: 'Bottle-deposit collectors and givers platform',
                url: 'https://pfandabholen.de'
            },
            {
                name: 'polacynaswiecie.pl',
                description: 'Map-based super-app for the Polish diaspora',
                url: 'https://polacynaswiecie.pl'
            }
        ],

        // Mods for Arma Reforger, shown by `mods`; the page is mods/index.html.
        mods: {
            url: '/mods/',
            items: [
                { name: 'Miszacopter Mods', id: 'sight', description: 'sights, radar and cockpit screens for the WCS helicopters', workshop: 'https://reforger.armaplatform.com/workshop/6469A303B9334678' },
                { name: "Misza's Air Defence: Posts", id: 'air-defence', description: 'a radar and four soldiers with Igla or Stinger', workshop: 'https://reforger.armaplatform.com/workshop/6469A303B934D800', listed: "Miszas Air Defence - Posts" },
                { name: "Misza's Air Defence: Batteries", id: 'air-defence', description: 'S-125 and HAWK, without soldiers', workshop: 'https://reforger.armaplatform.com/workshop/6469A303B934DE00', listed: "Miszas Air Defence - Batteries" },
                { name: "Misza's Garage", id: 'garage', description: 'ground vehicles: heavy trailers, their trucks, and a ZIL-131 with a powered semi-trailer', workshop: 'https://reforger.armaplatform.com/workshop/6469A303B9360000', listed: "Miszas Garage" },
                { name: 'Vehicle Deck', id: 'deck', description: 'Stream Deck that follows the vehicle and the seat', workshop: 'https://reforger.armaplatform.com/workshop/6469A303B934F000' },
                { name: "Misza's Server Rules", id: 'server-rules', description: 'prices, limits and supplies for Conflict servers', workshop: 'https://reforger.armaplatform.com/workshop/6469A303B9370000', listed: "Miszas Server Rules" }
            ]
        },

        // Omarchy plugins section — `omarchy plugin` data.
        // Add your own plugins here; the terminal renders this list.
        plugins: [
            {
                id: 'akitaonrails.ai-usagebar',
                name: 'AI Usage',
                description: 'Multi-provider AI plan usage and balances in a native Omarchy Quattro panel.',
                author: 'akitaonrails'
            },
            {
                id: 'akshar.radio-atlas',
                name: 'Radio Atlas',
                description: 'Explore live radio on a rotatable globe and play stations through Omarchy media controls.',
                author: 'akshar'
            },
            {
                id: 'azambekdev.gitpulse',
                name: 'GitPulse',
                description: 'Real-time GitHub pulse, PR review requests, CI/CD status, and notification center.',
                author: 'azambekdev'
            },
            {
                id: 'b.okomart',
                name: 'Okomart',
                description: 'Browse, install, enable, disable, update, and remove Omarchy plugins from a storefront interface.',
                author: 'b.okomart'
            },
            {
                id: 'crmne.hyprmoncfg',
                name: 'hyprmoncfg',
                description: 'Multi-monitor manager: per-setup profiles applied on hotplug, lid events and suspend.',
                author: 'crmne'
            },
            {
                id: 'hass',
                name: 'Home Assistant',
                description: 'View and control Home Assistant devices from the Omarchy bar.',
                author: 'omarchy'
            },
            {
                id: 'io.github.amitcpatel.elgato-control',
                name: 'Elgato Control',
                description: 'Adaptive controls for Elgato Stream Deck, Pedal, Wave microphones, and Key Lights.',
                author: 'amitcpatel'
            },
            {
                id: 'io.github.salemsayed.omaherd',
                name: 'Omaherd',
                description: 'A local and remote HerdR attention inbox for the Omarchy bar.',
                author: 'salemsayed'
            },
            {
                id: 'oled.guard',
                name: 'OLED Guard',
                description: 'Attenuates the always-on status bar so it stops out-wearing the rest of your OLED panel.',
                author: 'oled.guard'
            },
            {
                id: 'shavanced.notification-center',
                name: 'Notification Center',
                description: 'Native notification center: live notifications, history, search, Do Not Disturb.',
                author: 'shavanced'
            },
            {
                id: 'stappmus.activity-monitor',
                name: 'Activity Monitor',
                description: 'A calm, low-overhead glance at CPU, memory, GPU, storage, and processes.',
                author: 'stappmus'
            }
        ],

        social: [
            { platform: 'GitHub',  handle: 'misza-one',  url: 'https://github.com/misza-one' },
            { platform: 'X',       handle: '@MiszaOne',  url: 'https://x.com/MiszaOne' },
            { platform: 'YouTube', handle: '@misza_one', url: 'https://youtube.com/@misza_one' },
            { platform: 'Twitch',  handle: 'misza_one',  url: 'https://twitch.tv/misza_one' }
        ],

        links: {
            omarchy: 'https://omarchy.org',
            hyprland: 'https://hyprland.org'
        }
    };

    window.SITE_DATA = DATA;
})();
