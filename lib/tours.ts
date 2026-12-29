export interface TourStep {
  /** Matches a data-tour="..." attribute on the page. Omit for a centered step. */
  target?: string;
  title: string;
  body: string;
}

export interface Tour {
  id: string;
  steps: TourStep[];
}

const REGISTRATIONS: Tour = {
  id: "registrations",
  steps: [
    {
      title: "Welcome to the admin",
      body: "This quick guide shows you where everything is. It takes about a minute, and you can reopen it any time with the Guide button at the top.",
    },
    {
      target: "admin-nav",
      title: "Move between sections",
      body: "Registrations is where attendees and payments live. Events is where you create and edit events. Testimonials is where you approve what appears on the site. Applications is where you review people applying to join the team.",
    },
    {
      target: "reg-stats",
      title: "At a glance",
      body: "Confirmed attendees, people who still owe a payment, and payments you have verified.",
    },
    {
      target: "reg-filters",
      title: "Find people fast",
      body: "Search by name, email or payment reference. Filter by event, status or payment. The CSV button exports exactly what is showing.",
    },
    {
      target: "reg-table",
      title: "Handle each registration",
      body: "Hover an icon to see what it does.\n\nVerify marks a payment as paid and emails the attendee their personal meeting link.\nReject marks the payment as rejected.\nResend sends the confirmation email again.\nCancel and Delete both free the seat straight away.",
    },
    {
      target: "admin-site",
      title: "Back to the public site",
      body: "View site opens the public website. From there, the Admin link in the footer (or the gold Admin pill) brings you straight back here without logging in again.",
    },
  ],
};

const EVENTS: Tour = {
  id: "events",
  steps: [
    {
      title: "Events",
      body: "Create events, set up payments and upload flyers here. An event's status (upcoming, live, past) updates itself from its dates.",
    },
    {
      target: "events-add",
      title: "Add or edit an event",
      body: "Click Add event to open the form. It has sections for Basics, Logistics, Meeting link, Payment, Media and Speakers.",
    },
    {
      title: "Tips for the form",
      body: "Media: use Upload images to add several flyers at once. The first one becomes the main flyer unless you set a primary.\n\nPayment: tick Require payment and add the bank details. Attendees get a reference to use when they pay.\n\nMeeting link: it is never shown publicly. It is only sent after payment is verified (straight away for free events).\n\nFeature this event: puts it in the homepage hero. Only one event can be featured at a time.",
    },
    {
      target: "events-table",
      title: "Your events",
      body: "See seats taken, payment type and status. The people icon opens an event's registrations, the pencil edits it, and the bin deletes it along with all its registrations.",
    },
  ],
};

const TESTIMONIALS: Tour = {
  id: "testimonials",
  steps: [
    {
      title: "Testimonials",
      body: "Visitors submit testimonials from the homepage. Nothing appears publicly until you approve it.",
    },
    {
      target: "tm-tabs",
      title: "Sort by status",
      body: "Pending is your to-do list. Approved testimonials are live on the site.",
    },
    {
      target: "tm-list",
      title: "Review each one",
      body: "Approve to publish, Reject to hide. Once approved, tap the star to feature a testimonial so it shows first. Reviewer emails are only visible here, never on the site.",
    },
  ],
};

const APPLICATIONS: Tour = {
  id: "applications",
  steps: [
    {
      title: "Applications",
      body: "People apply from the Careers page. Each application lands here, and only admins can see it.",
    },
    {
      target: "app-filters",
      title: "Narrow the list",
      body: "New is your to-do list. Pick a role and sort by highest score to compare everyone who applied for it.",
    },
    {
      target: "app-list",
      title: "Review each one",
      body: "Open an application to read the answers, check the automatic score, give your own points out of 10 for each criterion, then set its status. Your score replaces the automatic one in the list. Applicants are not emailed when you change it, so contact them yourself.",
    },
  ],
};

export function tourForPath(pathname: string): Tour | null {
  if (pathname === "/admin" || pathname.startsWith("/admin/registrations")) {
    return REGISTRATIONS;
  }
  if (pathname.startsWith("/admin/events")) return EVENTS;
  if (pathname.startsWith("/admin/testimonials")) return TESTIMONIALS;
  if (pathname.startsWith("/admin/applications")) return APPLICATIONS;
  return null;
}

const storageKey = (id: string) => `nw_tour_${id}`;

/** If storage is unavailable, treat the tour as seen so it never nags. */
export function hasSeenTour(id: string): boolean {
  try {
    return localStorage.getItem(storageKey(id)) === "1";
  } catch {
    return true;
  }
}

export function markTourSeen(id: string): void {
  try {
    localStorage.setItem(storageKey(id), "1");
  } catch {}
}
