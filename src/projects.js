import inspectionsHome from './media/inspections-home.webp'
import inspectionsQueue from './media/inspections-queue.webp'
import mobilityLanding from './media/mobility-landing.webp'
import mobilityDashboard from './media/mobility-dashboard.webp'
import sip from './media/sip-of-silk.webp'
import okonani from './media/okonani.webp'
import atlas from './media/atlas.webp'
import meadow from './media/windswept-meadow.webp'
import ruins from './media/windswept-ruins.webp'
import skills from './media/windswept-skills.webp'
import footage from './media/windswept.mp4'
import poster from './media/windswept-poster.webp'

export const projects = [
  {
    slug: 'partner-apis',
    floor: 'systems',
    title: 'SAP integration APIs',
    name: 'SAP integration APIs',
    where: 'Premier LogiTech',
    years: '2025 to 2026',
    role: 'Primary developer',
    stack: ['ASP.NET Core', '.NET services', 'SQL Server', 'mTLS', 'OAuth', 'NuGet', 'Azure'],
    intro:
      "ASP.NET Core APIs and .NET services that exchange purchase orders, advance ship notices, deliveries, and inventory movements with a Fortune 500 client's SAP system.",
    diagram: {
      label: 'Message flow',
      steps: [
        ['Authentication', 'Mutual TLS certificates and OAuth tokens.'],
        ['Validation', 'Each message is checked against the agreed JSON schema.'],
        ['Storage', 'Valid messages are saved to SQL Server. Invalid ones are rejected with an error.'],
        ['Processing', 'Stored procedures and scheduled jobs load the orders into the WMS.'],
        ['Outbound', '.NET services send inventory movements back to the client.'],
      ],
    },
    sections: [
      ['Background', [
        'The client runs SAP and the warehouse runs Mantis WMS. Orders, shipments, and stock levels had to match in both systems.',
      ]],
      ['Inbound APIs', [
        'I built five of the inbound APIs: item master, purchase orders, purchase order changes, shipping orders, and kitting orders. I also extended the bill of materials API so that every update and deletion keeps a history of the earlier version.',
      ]],
      ['Outbound service', [
        'I built the .NET service that sends inventory movements to SAP. It signs in with OAuth over mutual TLS, records the result of every message, and has a test mode that writes the message to a file instead of sending it.',
      ]],
      ['Shared validation', [
        'The APIs share a validation library I wrote. It checks the JSON schema, unknown fields, required fields, and field lengths, and returns the problems it finds to the sender. The length and required rules are read from the data models, so each rule is defined once.',
      ]],
      ['Order changes', [
        'The client can add, change, or remove lines on a purchase order after sending it. The change process applies each update by line and in timestamp order, and archives the previous version of the order first.',
      ]],
    ],
  },
  {
    slug: 'reports',
    floor: 'systems',
    title: 'Production reporting optimization',
    name: 'Production reporting',
    where: 'Premier LogiTech',
    years: '2025 to 2026',
    role: 'Developer',
    stack: ['T-SQL', 'SQL Server', 'SSRS', 'VisualCron', 'PowerShell', 'Power Automate'],
    intro:
      'Performance tuning for the SQL Server and SSRS reports used in inventory, billing, kitting, and repair operations. In some cases the rewritten queries ran more than 100 times faster.',
    diagram: { label: 'Example: restructuring an invoicing report' },
    sections: [
      ['Background', [
        'Many production reports were built on wide views that joined several databases. They had become slow as the data grew.',
      ]],
      ['Optimization', [
        'I used execution plans and I/O statistics to find the expensive steps. Common fixes were querying base tables instead of wide views, removing unused joins, correcting data type mismatches that caused table scans, and loading intermediate results into indexed temp tables.',
      ]],
      ['Scheduling and delivery', [
        'I also built new reports and automated their delivery. VisualCron jobs, PowerShell scripts, and Power Automate flows generate the files and send them on a schedule.',
      ]],
    ],
  },
  {
    slug: 'deployment-pipeline',
    floor: 'systems',
    title: 'Deployment pipeline',
    name: 'Deployment pipeline',
    where: 'Premier LogiTech',
    years: '2026',
    role: 'Lead developer',
    stack: ['GitHub Actions', 'IIS', 'Scheduled jobs'],
    intro:
      "An automated pipeline that replaced folder deploys for the company's internal apps.",
    sections: [
      ['Background', [
        'Apps were deployed by publishing files straight to folders on the servers. I pushed for a change and led it.',
      ]],
      ['How it works', [
        'The pipeline starts in GitHub Actions. Scheduled jobs, rather than GitHub runners, move the files to network shares on the test and production servers. The IIS app pools are then stopped and restarted.',
      ]],
    ],
  },
  {
    slug: 'data-pipelines',
    floor: 'systems',
    title: 'Freight and device data pipelines',
    name: 'Freight and device data pipelines',
    where: 'Premier LogiTech',
    years: '2025 to 2026',
    role: 'Developer',
    stack: ['T-SQL', 'SQL Server', 'PowerShell', 'VisualCron', 'JSON', 'XML'],
    intro:
      'Scheduled SQL Server and PowerShell jobs that send freight requests to an outside API and import device test results and firmware data.',
    diagram: {
      label: 'Device test result import',
      steps: [
        ['Collect', 'A scheduled job lists new XML files on a network share.'],
        ['Filter', 'SQL Server removes files that were already imported.'],
        ['Parse', 'PowerShell reads the device ID, model, time, and result.'],
        ['Load', 'Each result is saved to SQL Server.'],
      ],
    },
    sections: [
      ['Freight requests', [
        'Stored procedures collect shipment data into a set of related tables, build the JSON request, and log each API response with its status code.',
      ]],
      ['Device test results', [
        'Radio frequency (RF) test stations write one XML file per device. The import reads each file and loads the result into SQL Server.',
      ]],
      ['Firmware data', [
        'A similar job imports firmware flashing results from CSV files.',
      ]],
    ],
  },
  {
    slug: 'kitting',
    floor: 'warehouse',
    title: 'Kitting web app',
    name: 'Kitting web app',
    where: 'Premier LogiTech',
    years: '2025 to 2026',
    role: 'Primary developer',
    stack: ['Blazor', 'ASP.NET Core', 'EF Core', 'SQL Server', 'VisualCron', 'PowerShell'],
    intro:
      "A Blazor web app that ran kitting, dekitting, and goods movements for the company's biggest client, a Fortune 500 company. Six production lines used it.",
    diagram: {
      label: 'Kitting process',
      steps: [
        ['Scan', 'The operator scans the device and its components.'],
        ['Validate', 'The app checks the serial numbers and links them as one kit.'],
        ['Stage', 'The order is held in SQL Server until all of its kits are complete.'],
        ['Post', 'Scheduled jobs and .NET services create the goods movement.'],
        ['Update', 'The WMS and SAP inventory are updated.'],
      ],
    },
    sections: [
      ['Background', [
        'A kit combines a device, its components, and its packaging into one new inventory item. Both the WMS and the client\'s SAP system need a record of that change, down to the serial number.',
      ]],
      ['Work', [
        'I started the project and was its primary developer, working with another developer who handled label printing. My work covers the kitting and dekitting workflow, kit packing, the database, the SQL Server procedures that turn completed kits into SAP goods movements, and the .NET services and VisualCron jobs that send them.',
      ]],
      ['Order processing', [
        'An order is only sent once every kit on it is staged. Orders are locked during processing so that two jobs cannot pick up the same one.',
      ]],
      ['Scanning', [
        'Operators scan the device and SIM card IDs at the line. The app checks the format of both before it saves the kit.',
      ]],
      ['Inventory adjustments', [
        'Other screens handle manual goods movements and inventory adjustments by pallet, carton, or serial number.',
      ]],
    ],
  },
  {
    slug: 'warehouse-tools',
    floor: 'warehouse',
    title: 'Warehouse operations tools',
    name: 'Warehouse operations tools',
    where: 'Premier LogiTech',
    years: '2025 to 2026',
    role: 'Developer',
    stack: ['React', 'Blazor', 'ASP.NET Core', 'SQL Server', 'ZPL', 'Claude skills'],
    intro:
      'Internal applications for client setup, inventory, cartonization, and label printing, integrated with the warehouse management system.',
    diagram: {
      label: 'Where each tool is used (illustrative layout)',
      steps: [
        ['Setup', 'React app for new clients, items, and orders.'],
        ['Moves', 'Pallet and stock movements with RF guns.'],
        ['Counts', 'Physical inventory counting by location.'],
        ['Quality', 'Blazor app for sampling and inspecting units.'],
        ['Packing', 'Cartonization and ZPL label printing.'],
      ],
    },
    sections: [
      ['Client setup', [
        'A React app integrated with the WMS for setting up new clients and items, creating orders, and recording inventory movements.',
      ]],
      ['Pallet and carton tools', [
        'Scanner-based tools for building pallets and master cartons, staging orders, splitting ranges of SIM cards, and moving a pallet with everything on it to a new location.',
      ]],
      ['Planning', [
        'A dashboard for kitting and outbound orders, and a carrier appointment report with Excel export.',
      ]],
      ['Configuration', [
        'Blazor pages for maintaining device firmware settings and client order mappings, with access limited by user.',
      ]],
      ['Shipping', [
        'Cartonization and ZPL label printing, with label printer and RF gun integrations.',
      ]],
      ['Documentation', [
        'Company documents were scattered across SharePoint and GitHub. I set up an Obsidian vault in SharePoint, migrated a large share of the older documents into it, and wrote Claude skills that let employees search it through the Microsoft 365 connector.',
      ]],
    ],
  },
  {
    slug: 'production-tracking',
    floor: 'warehouse',
    title: 'Production floor app',
    name: 'Production floor app',
    where: 'Premier LogiTech',
    years: '2026',
    role: 'Primary developer',
    stack: ['React', 'TypeScript', 'ASP.NET Core', 'SQL Server', 'Mantine', 'NuGet', 'IIS'],
    intro:
      'A React and ASP.NET Core app for asset tagging and kitting computers. Operators scan devices at their stations while supervisors follow progress live and review the work before it updates the WMS.',
    diagram: {
      label: 'How a work order moves through the app',
      steps: [
        ['Setup', 'A supervisor adds the work order and its picked devices are loaded.'],
        ['Tagging', 'Operators scan each device and its asset tag.'],
        ['Kitting', 'Units are packed into master cartons, then onto pallets.'],
        ['Review', 'The supervisor sets the result for each device and submits.'],
        ['WMS update', 'Good devices are updated in the WMS, one at a time.'],
      ],
    },
    sections: [
      ['Line stops', [
        'When a line is frozen, the operator screen is blocked until a supervisor signs in and clears it. The app records who cleared it and when.',
      ]],
      ['Production metrics', [
        'Supervisors see units per hour and units per labor hour. Headcount changes are saved with a time, so labor hours stay accurate when people join or leave a line.',
      ]],
      ['WMS updates', [
        'A database check stops two supervisors from submitting at the same time. If some devices fail to update, they are grouped by reason and can be retried.',
      ]],
      ['Access', [
        'Users sign in with their Windows accounts, with separate operator, supervisor, and administrator roles. The back end has more than 250 automated tests.',
      ]],
      ['Shared package', [
        'Stock lookups, pallet and carton moves, and label printing are kept in an internal NuGet package published to Azure Artifacts. I wrote most of it, and the inventory counting app uses it too.',
      ]],
    ],
  },
  {
    slug: 'inventory-count',
    floor: 'warehouse',
    title: 'Inventory counting app',
    name: 'Inventory counting app',
    where: 'Premier LogiTech',
    years: '2026',
    role: 'Sole developer',
    stack: ['React', 'TypeScript', 'ASP.NET Core', 'SQL Server', 'Mantine', 'IIS'],
    intro:
      'A React and ASP.NET Core app for physical inventory counts. Counters work by location without seeing the system quantity, and supervisors resolve the differences.',
    diagram: {
      label: 'Example: locations during a count',
      steps: [
        ['Snapshot', 'A supervisor loads the WMS inventory file.'],
        ['Blind count', 'The counter enters a quantity for the location.'],
        ['Scan', 'If it does not match, the counter scans what is there.'],
        ['Recount', 'A different person counts the location again.'],
        ['Review', 'A supervisor resolves and closes the location.'],
      ],
    },
    sections: [
      ['Background', [
        'I rebuilt an older browser-based counting tool as a full application with a database, user roles, and central reporting.',
      ]],
      ['Blind counts', [
        'The inventory file is loaded and kept on the server. System quantities are never sent to a counter\'s device.',
      ]],
      ['Live updates', [
        'Every laptop checks for changes every few seconds. One shared database read answers all of them, and only the locations that changed are sent, so adding laptops adds little load.',
      ]],
      ['Reporting', [
        'The count is reconciled in SQL Server and exported to Excel as a final report and an SAP update file.',
      ]],
    ],
  },
  {
    slug: 'quality-inspection',
    floor: 'warehouse',
    title: 'Quality inspection app',
    name: 'Quality inspection app',
    where: 'Premier LogiTech',
    years: '2026',
    role: 'Primary developer',
    stack: ['Blazor', '.NET 10', 'EF Core', 'SQL Server', 'Windows authentication', 'IIS'],
    intro:
      'A Blazor app that selects which units on a work order need inspection, records the results, and locks the work order when a unit fails. Built for a second Fortune 500 client.',
    diagram: {
      label: 'Example: a 50-unit order at a 40% inspection rate',
      steps: [
        ['Load', 'The app loads the devices picked for the work order.'],
        ['Selection', 'Units are selected at random from every order.'],
        ['Inspection', 'Every unit is scanned. Selected units get a pass or a failure code.'],
        ['Lock', 'A failure stops all scanning on the work order.'],
        ['Release', 'A quality lead unlocks it, and the unit is inspected again.'],
      ],
    },
    sections: [
      ['Sampling', [
        'Quality leads set the inspection rate. The app selects units at random within each order and rounds up, so every order has at least one inspection. The rate is saved with the work order, so later changes do not affect work already started.',
      ]],
      ['Failures', [
        'A failure on any unit locks the work order at every station. Mismatched labels fail automatically, and operators can report a problem on a unit that was not selected.',
      ]],
      ['Progress', [
        'An order is complete only when every unit has been scanned and any failed unit has passed a new inspection. Quality leads can see progress, locked work orders, and units not yet scanned.',
      ]],
    ],
  },
  {
    slug: 'inspections',
    floor: 'vehicles',
    title: 'Vehicle inspection app',
    name: 'Vehicle inspection app',
    where: 'Upstream Inspections',
    years: '2023 to 2025',
    role: 'Sole developer',
    stack: ['React Native', 'Expo', '.NET MAUI', 'SQLite', 'Azure Functions', 'Azure Blob Storage', 'SQL Server', 'Power BI'],
    intro:
      'An iOS and Android app for vehicle inspectors, with full offline support. Daily inspections increased by 25% after it was introduced.',
    phones: [
      [inspectionsHome, 'Home screen of the inspections app, showing one incomplete and five pending inspections'],
      [inspectionsQueue, 'Queue of pending vehicle inspections with a search box'],
    ],
    note: 'VINs and customer names are covered.',
    diagram: {
      label: 'Offline inspection and sync',
      steps: [
        ['VIN lookup', 'Fills in the year, make, model, and trim.'],
        ['Inspection', 'Damage, tires, keys, paint, and OBD2 codes.'],
        ['Photos', 'Guided photos and a walkaround video.'],
        ['Local storage', 'The inspection is saved on the phone.'],
        ['Sync', 'Data and compressed photos upload once the phone is online.'],
      ],
    },
    sections: [
      ['Background', [
        'Inspectors often work in lots with poor reception, so the app could not depend on a connection.',
      ]],
      ['Work', [
        'I built the mobile app, the database, and the Azure services that receive each inspection. The app includes biometric login, VIN lookup, GPS tracking, guided photo and video capture, and OBD2 diagnostics.',
      ]],
      ['Offline sync', [
        'Inspections are stored on the phone in SQLite and marked as in progress, waiting to sync, or sent. Local data is kept until the server confirms the upload.',
      ]],
      ['Reporting and deployment', [
        'I also optimized the SQL Server procedures behind the company\'s reports, built Power BI dashboards, added role-based access control, and set up CI/CD pipelines in Azure DevOps.',
      ]],
    ],
  },
  {
    slug: 'mobility',
    floor: 'vehicles',
    title: 'Dealer diagnostics platform',
    name: 'Dealer diagnostics platform',
    where: 'Upstream Inspections',
    years: '2025',
    role: 'Sole developer',
    stack: ['React', 'Tailwind CSS', 'Node.js', 'Vercel'],
    intro:
      'A web platform where car dealers run vehicle diagnostics from an OBD2 scanner and produce battery health certificates and condition reports.',
    screens: [
      [mobilityLanding, 'Landing page of Upstream Mobility with a hand holding an OBD2 scanner'],
      [mobilityDashboard, 'Admin dashboard with report counts, top users, and recent vehicle reports'],
    ],
    sections: [
      ['Features', [
        'Diagnostic scans, mileage checks against the VIN, battery health tests for electric vehicles, and removal of personal data stored in the car.',
      ]],
      ['Work', [
        'I built the public site, the dealer dashboards, invoicing, and PDF certificates, with separate access for dealers, managers, and admins.',
      ]],
    ],
  },
  {
    slug: 'okonani',
    short: 'Online store with an admin panel and Stripe checkout.',
    title: 'Okonani online store',
    name: 'Okonani',
    where: 'Client work',
    years: '2026',
    role: 'Developer',
    stack: ['TypeScript', 'React', 'Firebase', 'Cloud Functions', 'Stripe'],
    intro: 'An online store for stickers and charms, built for a client, with an admin panel and Stripe checkout.',
    screens: [[okonani, 'Okonani home page with a hand-drawn character and the words welcome to my shop']],
    links: [['Visit the store', 'https://okonani.com'], ['Source on GitHub', 'https://github.com/alisid-0/okonani']],
    sections: [
      ['Work', [
        'I built the storefront, cart, checkout, and admin panel. Product and price changes made in the admin panel sync to Stripe automatically.',
      ]],
    ],
  },
  {
    slug: 'sip-of-silk',
    short: 'Website and menu management for a coffee brand.',
    title: 'Sip of Silk website and admin',
    name: 'Sip of Silk',
    where: 'Contract work',
    years: '2025',
    role: 'Developer',
    stack: ['React', 'Firebase Functions', 'Firestore'],
    intro: 'A website and admin system for a coffee brand.',
    screens: [[sip, 'Sip of Silk home page over a photo of coffee, candles, and red embroidered fabric']],
    sections: [
      ['Work', [
        'I built the public site, menu management, user authentication, and order analytics on Firebase.',
      ]],
    ],
  },
  {
    slug: 'atlas',
    short: 'Voice assistant for Windows, with desktop and mobile apps.',
    title: 'Atlas voice assistant',
    name: 'Atlas',
    where: 'Personal project',
    years: '2025',
    role: 'Developer',
    stack: ['Electron', 'React Native', 'Node.js', 'Gemini', 'Azure Speech'],
    intro: 'A voice assistant that controls a Windows PC from a desktop or mobile app.',
    screens: [[atlas, 'Atlas desktop app with quick actions and an empty conversation']],
    links: [['Source on GitHub', 'https://github.com/alisid-0/ATLAS-WIN']],
    sections: [
      ['How it works', [
        'Common commands are matched directly. Other requests go to Gemini, which selects the command to run. A local Node.js server carries out the action on the PC.',
      ]],
    ],
  },
  {
    slug: 'windswept',
    short: 'Action-adventure game in Unreal Engine 5.',
    title: 'Windswept',
    name: 'Windswept',
    where: 'Personal project',
    years: 'In development',
    role: 'Developer',
    stack: ['Unreal Engine 5', 'C++', 'Blueprints', 'HLSL'],
    intro: 'An action-adventure game in Unreal Engine 5 with a custom painterly shader.',
    video: [footage, poster],
    screens: [
      [ruins, 'Stone ruins with an arch against tall cliffs, in a painted style'],
      [skills, 'Skill tree menu with combat, mobility, and attribute branches'],
      [meadow, 'A meadow with purple flowers, pines, and misty mountains'],
    ],
    sections: [
      ['Rendering', [
        'The painted look is a post-process Kuwahara filter written in HLSL. It smooths small areas of color and keeps edges sharp.',
      ]],
      ['Gameplay', [
        'Sword combat with combos, an unlockable dodge roll, and a skill tree.',
      ]],
    ],
  },
]

export const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]))
