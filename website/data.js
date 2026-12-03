/* All the editable content for the site lives here.
   Dashboards and automations are sample content: change names, numbers and steps freely. */
window.SITE = {
  email: "hello@orbitnw.com",
  phone: "(541) 555-0142",
  area: "Bend, Central Oregon and the Pacific Northwest",
  nav: [
    { href: "index.html", label: "Home" },
    { href: "dashboards.html", label: "Dashboards" },
    { href: "automations.html", label: "Automations" },
    { href: "workshops.html", label: "Workshops" },
    { href: "about.html", label: "About" }
  ]
};

window.DASHBOARDS = [
  {
    id: "gouda-grounds-hq", name: "Gouda Grounds HQ", icon: "layers", tint: "gold",
    who: "Landscaping and field crews",
    live: "gouda-grounds-hq.html", image: "assets/gouda-grounds-hq.jpg",
    summary: "A full office hub for a landscaping company: today's jobs, crew schedule, quotes from email, reminders and unpaid invoices.",
    headline: "Everything the office checks each morning, on one screen",
    kpis: [["Jobs today", "4", "4 crew booked"], ["Out today", "2", "Tony, Marcus"], ["Quote requests", "5", "from email"], ["Unpaid", "$8,290", "5 invoices"]],
    pages: [
      ["Today", "home", "Today's jobs, who's out, new quote requests and what needs your attention.", "home"],
      ["Schedule", "calendar", "Who's working where this week. Move a job to another day or crew.", "schedule"],
      ["Calendar", "calendar", "The whole month, with holidays and who's out each day.", "calendar"],
      ["Time off", "users", "Crew call in sick or ask for days off, and you approve them.", "timeoff"],
      ["Running over", "clock", "Jobs in progress compared against the time planned, so you can warn customers early.", "overrun"],
      ["Quotes", "mail", "Builds quotes from customer emails. Big jobs get an in-person estimate instead.", "quotes"],
      ["Reminders", "refresh", "Past customers due for seasonal work, with reminder emails drafted for you to check.", "reminders"],
      ["Office", "dollar", "Unpaid invoices, messages to answer and equipment that needs fixing.", "office"]
    ]
  },
  {
    id: "shop-sales", name: "Shop sales", icon: "chart", tint: "",
    who: "Retail shops and cafés",
    summary: "Daily sales, best sellers and busy hours in one place, pulled from your point of sale.",
    headline: "Sales are up 12% on last month, led by weekend mornings",
    kpis: [["Sales this month", "$48,260", "+12% vs last month"], ["Orders", "3,914", "+8%"], ["Average order", "$12.33", "+4%"], ["Repeat customers", "41%", "+3 pts"]],
    series: { label: "Weekly sales", unit: "$", points: [7900, 8400, 8100, 9300, 9800, 9400, 10600, 11200, 10900, 11800, 12400, 13100] },
    barsTitle: "Best sellers this month", bars: [["Drip coffee", 1180], ["Breakfast burrito", 860], ["Oat latte", 742], ["Huckleberry scone", 515], ["Cold brew", 430]],
    table: { title: "By day of week", cols: ["Day", "Orders", "Sales", "Avg order"], rows: [["Monday", "412", "$4,980", "$12.09"], ["Wednesday", "468", "$5,690", "$12.16"], ["Friday", "602", "$7,480", "$12.43"], ["Saturday", "811", "$10,230", "$12.61"], ["Sunday", "744", "$9,320", "$12.53"]] }
  },
  {
    id: "bookings", name: "Bookings and no-shows", icon: "calendar", tint: "plum",
    who: "Salons, studios and clinics",
    summary: "See how full the week is, who is booked out and where no-shows are costing you.",
    headline: "No-shows dropped from 9% to 4% after text reminders started",
    kpis: [["Appointments this week", "186", "+14 vs last week"], ["Chairs filled", "87%", "+6 pts"], ["No-show rate", "4%", "-5 pts"], ["Rebooked at checkout", "58%", "+11 pts"]],
    series: { label: "No-show rate by week", unit: "%", points: [9.2, 8.8, 9.4, 8.1, 7.0, 5.9, 5.1, 4.6, 4.4, 4.1, 4.3, 3.9] },
    barsTitle: "Chair time booked", bars: [["Jess", 96], ["Marco", 91], ["Dani", 88], ["Priya", 79], ["Sam", 72]], barUnit: "%",
    table: { title: "Busiest services", cols: ["Service", "Booked", "Length", "No-shows"], rows: [["Cut and style", "64", "60 min", "2"], ["Color", "38", "120 min", "1"], ["Beard trim", "31", "30 min", "3"], ["Blowout", "29", "45 min", "1"], ["Brow wax", "24", "15 min", "0"]] }
  },
  {
    id: "inbox", name: "Customer inbox", icon: "mail", tint: "",
    who: "Anyone answering lots of email",
    summary: "How fast customers hear back, which questions come up most and how many replies were drafted for you.",
    headline: "Customers now hear back in about 2 hours instead of a day",
    kpis: [["Emails this week", "214", "+9%"], ["Average reply time", "1h 52m", "-20h"], ["Replies drafted for you", "71%", "+18 pts"], ["Waiting now", "6", "-11"]],
    series: { label: "Average reply time (hours)", unit: "h", points: [22, 24, 19, 21, 12, 8, 5.5, 4, 3.2, 2.6, 2.1, 1.9] },
    barsTitle: "Top questions", bars: [["Hours and holidays", 58], ["Order status", 44], ["Pricing", 37], ["Booking changes", 29], ["Gift cards", 18]],
    table: { title: "This week by day", cols: ["Day", "Received", "Answered", "Avg reply"], rows: [["Monday", "52", "52", "2h 10m"], ["Tuesday", "41", "40", "1h 48m"], ["Wednesday", "38", "38", "1h 35m"], ["Thursday", "44", "43", "1h 59m"], ["Friday", "39", "35", "1h 50m"]] }
  },
  {
    id: "reviews", name: "Reviews and reputation", icon: "star", tint: "gold",
    who: "Local businesses that live on word of mouth",
    summary: "Every new review from every site in one feed, with your rating over time.",
    headline: "Your rating climbed to 4.8 with 37 new reviews this quarter",
    kpis: [["Average rating", "4.8", "+0.2"], ["New reviews", "37", "+15 vs last quarter"], ["Replied to", "100%", "+40 pts"], ["Asked after visit", "312", "new"]],
    series: { label: "Average rating", unit: "★", points: [4.5, 4.5, 4.6, 4.5, 4.6, 4.6, 4.7, 4.7, 4.7, 4.8, 4.8, 4.8], min: 4 },
    barsTitle: "Where reviews come from", bars: [["Google", 22], ["Yelp", 8], ["Facebook", 5], ["Tripadvisor", 2]],
    table: { title: "Latest reviews", cols: ["Site", "Stars", "Said", "Replied"], rows: [["Google", "5", "Fast and friendly", "Yes"], ["Yelp", "5", "Best scone in Bend", "Yes"], ["Google", "4", "Busy Saturday line", "Yes"], ["Facebook", "5", "Great with my kids", "Yes"]] }
  },
  {
    id: "crew-jobs", name: "Crew jobs", icon: "truck", tint: "sherbet",
    who: "Trades, cleaning and landscaping crews",
    summary: "Jobs booked, finished and invoiced, by crew and by week.",
    headline: "Crews finished 58 jobs this month and invoices go out the same day",
    kpis: [["Jobs finished", "58", "+7"], ["Days to invoice", "0.4", "-3.1"], ["Unpaid invoices", "$3,120", "-$5,400"], ["Hours on site", "412", "+22"]],
    series: { label: "Jobs finished per week", unit: "", points: [9, 11, 10, 12, 11, 13, 12, 14, 13, 15, 14, 16] },
    barsTitle: "Jobs by crew", bars: [["North crew", 21], ["River crew", 19], ["Butte crew", 18]],
    table: { title: "Open invoices", cols: ["Customer", "Job", "Amount", "Days out"], rows: [["Pine St. Dental", "Spring cleanup", "$860", "12"], ["Hawthorne HOA", "Irrigation", "$1,440", "8"], ["Cascade Bakery", "Patio repair", "$820", "3"]] }
  },
  {
    id: "time-back", name: "Time back", icon: "clock", tint: "blush",
    who: "Every Orbit customer",
    summary: "How many hours your helpers saved this week, and which ones do the most.",
    headline: "Your helpers saved your team about 11 hours this week",
    kpis: [["Hours saved this week", "11.2", "+2.4"], ["Hours saved this year", "318", "since March"], ["Helpers running", "6", "+1"], ["Tasks handled", "1,206", "this week"]],
    series: { label: "Hours saved per week", unit: "h", points: [3.1, 4.0, 4.4, 5.8, 6.3, 7.1, 7.9, 8.6, 9.0, 9.8, 10.4, 11.2] },
    barsTitle: "Hours saved by helper", bars: [["Reply drafts", 4.1], ["Booking reminders", 2.6], ["Invoice nudges", 1.9], ["Weekly report", 1.4], ["Review requests", 1.2]], barUnit: "h",
    table: { title: "This week", cols: ["Helper", "Tasks", "Hours saved", "Status"], rows: [["Reply drafts", "148", "4.1", "Running"], ["Booking reminders", "186", "2.6", "Running"], ["Invoice nudges", "22", "1.9", "Running"], ["Weekly report", "1", "1.4", "Running"]] }
  }
];

window.AUTOMATIONS = [
  {
    id: "reply-drafts", name: "Customer reply drafts", cat: "Customers", icon: "mail", tint: "",
    summary: "Drafts answers to the questions you get every week. You read it, tweak it and hit send.",
    saves: "3 to 5 hrs", setup: "1 week", apps: ["Gmail", "Outlook"],
    steps: [["mail", "An email arrives", "A customer asks about hours, prices or an order."], ["spark", "A draft is written", "It uses your past replies so it sounds like you."], ["check", "You hit send", "Nothing goes out until you say so."]],
    get: ["Drafts waiting in your inbox, ready to edit", "A short list of your most common questions", "A 30-minute walkthrough with your team"]
  },
  {
    id: "booking-reminders", name: "Booking reminders", cat: "Scheduling", icon: "calendar", tint: "plum",
    summary: "Friendly texts the day before each appointment, with an easy way to reschedule.",
    saves: "2 to 3 hrs", setup: "3 days", apps: ["Square Appointments", "Google Calendar", "Text messages"],
    steps: [["calendar", "Someone books", "The appointment lands in your calendar."], ["phone", "A reminder goes out", "A text the day before, in your words."], ["refresh", "They confirm or move it", "Changes update your calendar on their own."]],
    get: ["Fewer empty chairs", "Reminder wording you approve", "A weekly no-show count"]
  },
  {
    id: "review-requests", name: "Review requests", cat: "Marketing", icon: "star", tint: "gold",
    summary: "A thank-you note after each visit that asks happy customers for a quick review.",
    saves: "1 to 2 hrs", setup: "2 days", apps: ["Square", "Google Business", "Email"],
    steps: [["bag", "A visit ends", "A sale or appointment is marked done."], ["mail", "A thank-you goes out", "Sent a few hours later, never twice."], ["star", "Reviews roll in", "New reviews show up on your dashboard."]],
    get: ["A thank-you note in your voice", "One link to your review page", "Alerts for any review under 4 stars"]
  },
  {
    id: "invoice-nudges", name: "Invoice nudges", cat: "Money", icon: "dollar", tint: "sherbet",
    summary: "Polite follow-ups on unpaid invoices so you never have to send the awkward email.",
    saves: "1 to 3 hrs", setup: "3 days", apps: ["QuickBooks", "Xero", "Email"],
    steps: [["dollar", "An invoice goes out", "Same day the job is finished."], ["clock", "It goes unpaid", "After 7 days, a kind reminder is sent."], ["check", "You get paid", "It stops as soon as the invoice is paid."]],
    get: ["Reminders at 7, 14 and 30 days", "A list of what's still owed", "You approve every message first"]
  },
  {
    id: "weekly-report", name: "Monday morning report", cat: "Operations", icon: "chart", tint: "",
    summary: "One short email every Monday with last week's sales, bookings and anything that needs you.",
    saves: "1 to 2 hrs", setup: "1 week", apps: ["Square", "QuickBooks", "Google Sheets"],
    steps: [["layers", "Numbers are gathered", "From the apps you already use."], ["spark", "A summary is written", "Plain English, five bullet points."], ["mail", "It's in your inbox", "Before you open the shop on Monday."]],
    get: ["One email, not five logins", "Last week compared with the week before", "A heads-up on anything unusual"]
  },
  {
    id: "lead-intake", name: "New inquiry sorting", cat: "Customers", icon: "inbox", tint: "blush",
    summary: "Website and phone inquiries land in one list, sorted, with a quick hello sent back.",
    saves: "2 hrs", setup: "1 week", apps: ["Website form", "Google Sheets", "Gmail"],
    steps: [["inbox", "Someone reaches out", "From your website, email or voicemail."], ["layers", "It's sorted", "Job type, timing and contact details pulled out."], ["phone", "You call them back", "With everything you need on one screen."]],
    get: ["One list of every new inquiry", "An instant reply so nobody waits", "Daily summary of new leads"]
  },
  {
    id: "social-posts", name: "Social post planner", cat: "Marketing", icon: "image", tint: "plum",
    summary: "A month of post ideas and captions from your photos, ready for you to approve.",
    saves: "2 to 4 hrs", setup: "1 week", apps: ["Instagram", "Facebook", "Canva"],
    steps: [["image", "You drop in photos", "Snap them on your phone like normal."], ["spark", "Captions are drafted", "In your voice, with your hours and specials."], ["calendar", "Posts are scheduled", "Only the ones you approve."]],
    get: ["A month of drafts at a time", "Captions in your brand voice", "A simple approve or skip screen"]
  },
  {
    id: "stock-alerts", name: "Low stock alerts", cat: "Operations", icon: "box", tint: "gold",
    summary: "A text when something is running low, with a reorder list ready to send.",
    saves: "1 hr", setup: "3 days", apps: ["Square", "Shopify", "Text messages"],
    steps: [["box", "Stock drops", "Your point of sale counts every sale."], ["phone", "You get a text", "Before you run out, not after."], ["check", "Reorder in one tap", "The order list is already made."]],
    get: ["Alerts set to your own limits", "A ready-to-send reorder list", "A weekly stock snapshot"]
  }
];

window.WORKSHOPS = [
  { name: "AI basics for busy owners", length: "2 hours", where: "Bend", when: "Tue, Jan 13 · 9 to 11 am", text: "What these tools can and can't do, in plain English, with your own email and calendar." },
  { name: "Answer email faster", length: "90 minutes", where: "Online", when: "Thu, Jan 22 · 12 to 1:30 pm", text: "Set up reply drafts for your most common questions and leave with them working." },
  { name: "Your numbers on one screen", length: "2 hours", where: "Redmond", when: "Wed, Feb 4 · 3 to 5 pm", text: "Build a simple dashboard from the apps you already use, so Monday morning takes five minutes." },
  { name: "Team training day", length: "Half day", where: "At your shop", when: "Any weekday", text: "We come to you and show your whole team the tools you use, at their pace." }
];
