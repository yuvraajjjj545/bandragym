import { TextLink } from "@/components/base/text-link";
import { BreathingHero } from "@/components/breathing-hero/breathing-hero";
import { ContactDetails } from "@/components/contact-details/contact-details";
import { ContactDetailsForm } from "@/components/contact-details/contact-details-form";
import { EmblemBand } from "@/components/emblem-band/emblem-band";
import { MenuList } from "@/components/menu-list/menu-list";
import { PlanCards } from "@/components/plan-cards/plan-cards";
import type { Plan } from "@/components/plan-cards/plan-cards";
import { QuoteRow } from "@/components/quote-row/quote-row";
import { SplitBlock } from "@/components/split-block/split-block";
import { StatementSection } from "@/components/statement-section/statement-section";
import type { TeamPerson } from "@/components/team-grid/team-grid";
import { TeamGrid } from "@/components/team-grid/team-grid";
import { ValueColumns } from "@/components/value-columns/value-columns";
import { wideRoom } from "@/style-packs/wide-room";

import { home as h } from "./media";
import type { SiteContent } from "./types";
import { Img } from "./parts";

const MOSS = "#263a2e";
const OAT = "#f4eee4";
const PEACH = "#f4c4a6";
const SAGE = "#cdd8c1";
const BUTTER = "#ead9a0";

const people: TeamPerson[] = [
  { id: "marcus", name: "Marcus Reid", pronouns: "he/him", role: "Founder, head strength coach", tags: [ "strength", "powerlifting" ], photo: <Img photo={ h.coach1 } />, bio: <><p>Marcus opened Iron Room in 2019 after a decade coaching college athletes. He builds simple, heavy programmes that last.</p><p>On the floor mornings, Monday to Friday.</p></> },
  { id: "sofia", name: "Sofia Marín", pronouns: "she/her", role: "Personal trainer", tags: [ "strength", "beginners" ], photo: <Img photo={ h.coach2 } />, bio: <><p>Sofia loves first-timers. She teaches the big lifts step by step until they feel like yours.</p><p>One-to-one sessions, evenings included.</p></> },
  { id: "andre", name: "Andre Cole", pronouns: "he/him", role: "Conditioning coach", tags: [ "conditioning", "classes" ], photo: <Img photo={ h.coach3 } />, bio: <><p>Andre runs the conditioning classes: kettlebells, sleds, and the Saturday finisher.</p><p>Leads the 6am and 6pm classes.</p></> },
  { id: "rohan", name: "Rohan Mehta", pronouns: "he/him", role: "Mobility and recovery coach", tags: [ "mobility", "recovery" ], photo: <Img photo={ h.coach4 } />, bio: <><p>Rohan keeps members moving well, with mobility classes and return-from-injury plans.</p><p>Mobility classes Tuesday and Thursday.</p></> }
];

const linked = ( list: TeamPerson[] ) => list.map( person => ( { ...person, href: `/team#${ person.id }` } ) );

const quotes = [
  { id: "a", text: "I walked in unable to do a push-up. A year later I deadlifted twice my bodyweight.", who: "Member, personal training" },
  { id: "b", text: "The 6am class is the reason I get out of bed, and I've never felt better.", who: "Member, group classes" },
  { id: "c", text: "No mirrors full of posers. Just good coaches and people who cheer you on.", who: "Member, open gym" }
];

const plans: Plan[] = [
  { id: "open", name: "Open gym", tagline: "Full access to the floor, racks and cardio.", price: "₹8,000", cadence: "per month", features: [ "Floor, racks and cardio", "Open 5am to 11pm, every day", "Lockers and showers included", "Month to month, no contract" ], cta: { label: "Book a free trial", href: "/contact" } },
  { id: "classes", name: "Unlimited classes", tagline: "Every class we run, plus open gym.", price: "₹12,000", cadence: "per month", features: [ "Everything in Open gym", "Strength, conditioning and mobility classes", "Morning, lunch and evening timetable", "Coaches check your form in class" ], cta: { label: "Book a free trial", href: "/contact" }, badge: "Most popular", featured: true },
  { id: "pt", name: "Personal training", tagline: "Sixty minutes one-to-one with a coach.", price: "₹2,500", cadence: "per session", features: [ "A programme built for you", "Form coaching in every session", "Sessions in mornings or evenings", "Add to any membership" ], cta: { label: "Book a free trial", href: "/contact" } },
  { id: "teams", name: "Team and corporate", tagline: "For workplaces and sports teams.", price: "₹60,000", prefix: "From", cadence: "per month", features: [ "Group memberships for your team", "Sessions in the gym or on-site", "Strength and conditioning plans", "One coach who knows your group" ], cta: { label: "Talk to us", href: "/contact" } }
];

const questions = [
  { id: "faq", label: "Questions", items: [
    { id: "start", name: "How do I start?", text: "Book a free trial session. A coach shows you around, and you train with us that day." },
    { id: "beginner", name: "I'm a total beginner. Is that OK?", text: "Absolutely. Most of our members started with no experience, and every class has options for every level." },
    { id: "contract", name: "Is there a contract?", text: "No. Memberships are month to month, and you can pause or cancel any time." },
    { id: "hours", name: "When are you open?", text: "Every day, 5am to 11pm. Classes run morning, lunch and evening." },
    { id: "bring", name: "What should I bring?", text: "Trainers, water and a towel. Lockers and showers are free." },
    { id: "cancel", name: "What if I miss a booked class?", text: "Cancel up to two hours before at no cost. Later than that counts as a class used." }
  ] }
];

const fees = [
  { id: "fees", label: "Prices", items: [
    { id: "day", name: "Day pass", price: "₹500", text: "One visit, full access." },
    { id: "open", name: "Open gym", price: "₹8,000/mo", text: "Month to month." },
    { id: "classes", name: "Unlimited classes", price: "₹12,000/mo", text: "Includes open gym." },
    { id: "pt", name: "Personal training", price: "₹2,500", text: "Sixty minutes." }
  ] }
];

export const siteContent: SiteContent = {
  name: "gym",
  title: "Iron Room Gym",
  pack: wideRoom,
  layout: "margin",
  header: {
    name: "Iron Room",
    home: "/",
    start: [ { label: "Team", href: "/team" }, { label: "Memberships", href: "/offerings" }, { label: "About", href: "/about" } ],
    end: [ { label: "Free trial", href: "/contact" } ]
  },
  hero: (
    <BreathingHero
      title="Get strong. Stay strong."
      lede="Coached strength training, classes and open gym in Bandra, for every level."
      action={ <span className="flex flex-wrap gap-x-6 gap-y-2"><TextLink href={ "/contact" }>Book a free trial →</TextLink></span> }
      media={ <Img photo={ h.hero } /> }
    />
  ),
  footer: {
    contact: { label: "Start here", text: "Book a free trial session", action: <TextLink href={ "/contact" }>Free trial</TextLink> },
    address: { label: "Gym / Bandra", lines: [ "Iron Room Gym", "Rehan Plaza, Floor 1, Turner Road", "Bandra West, Mumbai 400050" ], action: <TextLink href="mailto:hello@ironroom.example">hello@ironroom.example</TextLink> },
    photos: [ <Img key="0" photo={ h.floor } />, <Img key="1" photo={ h.group } />, <Img key="2" photo={ h.coaching } /> ],
    social: <>{ [ [ "X", "https://twitter.com/Lovable" ], [ "Discord", "https://discord.com/invite/lovable-dev" ], [ "Reddit", "https://reddit.com/r/lovable" ], [ "YouTube", "https://www.youtube.com/@lovable" ], [ "LinkedIn", "https://www.linkedin.com/company/lovable-dev/" ] ].map( ( [ label, href ] ) => <TextLink key={ href } href={ href }>{ label }</TextLink> ) }</>,
    copyright: "© Iron Room Gym, 2026"
  },
  after: (
    <>
      <EmblemBand
        ground={ MOSS }
        ink={ OAT }
        title="A small gym, serious coaching"
        lede="Personal training, group classes and open gym for anyone who wants to get stronger, from first-timers to competitors."
        links={ [ { label: "See personal training", href: "/offerings" }, { label: "See classes", href: "/offerings" }, { label: "See memberships", href: "/offerings" } ] }
      />
      <SplitBlock variant="full" ground={ PEACH } ink={ MOSS } text="Personal training" media={ <Img photo={ h.coaching } /> } action={ <TextLink href={ "/offerings" } underline="hover">How it works →</TextLink> } />
      <SplitBlock variant="full" side="right" ground={ SAGE } ink={ MOSS } text="Group classes" media={ <Img photo={ h.group } /> } action={ <TextLink href={ "/offerings" } underline="hover">How it works →</TextLink> } />
      <SplitBlock variant="full" ground={ BUTTER } ink={ MOSS } text="Open gym" media={ <Img photo={ h.floor } /> } action={ <TextLink href={ "/offerings" } underline="hover">See the floor →</TextLink> } />
      <TeamGrid
        title="Our coaches"
        intro="Four certified coaches who know your name and your numbers."
        action={ <TextLink href={ "/team" } underline="hover">Meet the coaches →</TextLink> }
        people={ linked( people.slice( 0, 4 ) ) }
      />
      <QuoteRow label="What members say" size="display" quotes={ quotes } />
      <ContactDetails
        heading="h2"
        title="Find us in Bandra"
        media={ <Img photo={ h.exterior } /> }
        rows={ [
          { id: "visit", label: "Visit", content: <><p>Rehan Plaza, Floor 1, Turner Road, Bandra West, Mumbai 400050. Step-free, with lockers and showers.</p></> },
          { id: "hours", label: "Hours", content: <><p>Every day, 5:00 to 23:00. Classes run morning, lunch and evening.</p></> },
          { id: "phone", label: "Call", content: <><p>+91 98200 12345</p></> },
          { id: "start", label: "Start here", content: <><p>One free session with a coach, no card needed.</p><TextLink href={ "/contact" }>Book a free trial →</TextLink></> }
        ] }
      />
    </>
  ),
  pages: {
    team: {
      title: "Coaches",
      content: (
        <>
        <BreathingHero
          size="page"
          title="Our coaches"
          lede="Certified coaches who meet you where you are and push you a little further."
          action={ <TextLink href={ "/contact" }>Book a free trial →</TextLink> }
          media={ <Img photo={ h.coaching } /> }
        />
        <TeamGrid
          title="Find your coach"
          intro="Every coach, in their own words."
          people={ people }
          bios="inline"
          bookHref={ "/contact" }
        />
        </>
      )
    },
    offerings: {
      title: "Memberships",
      content: (
        <>
          <BreathingHero
            size="page"
            title="Ways to train with us"
            lede="Open gym, classes and personal training, and your first session is free."
            action={ <TextLink href={ "/contact" }>Book a free trial →</TextLink> }
            media={ <Img photo={ h.group } /> }
          />
          <PlanCards
            title="Memberships"
            intro="Pick a plan, train for a month, then change or stop whenever you like."
            plans={ plans }
            note="No joining fee, no contract. Pause or cancel any time."
          />
          <ValueColumns
            title="Why people choose us"
            values={ [
              { id: "matched", title: "Real coaching", text: <p>Coaches on the floor at every hour, checking your form and your progress.</p>, ground: PEACH },
              { id: "affordable", title: "Fair prices", text: <p>Month-to-month memberships with no joining fee and student discounts.</p>, ground: SAGE },
              { id: "near", title: "Open early, open late", text: <p>5am to 11pm, every day, in Bandra West.</p>, ground: BUTTER }
            ] }
          />
          <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="“I finally enjoy training”" media={ <Img photo={ h.hero } /> } action={ <span className="text-meta">Member, unlimited classes</span> } />
          <MenuList groups={ questions } />
          <SplitBlock variant="full" ground={ SAGE } ink={ MOSS } text="Not sure where to start?" media={ <Img photo={ h.coaching } /> } action={ <TextLink href={ "/contact" } underline="hover">Book a free trial →</TextLink> } />
        </>
      )
    },
    about: {
      title: "About",
      content: (
        <>
          <BreathingHero
            size="page"
            title="About the gym"
            lede="Iron Room opened in 2019 with two racks, and now four hundred members train here every week."
            action={ <TextLink href={ "/team" }>Meet the coaches →</TextLink> }
            media={ <Img photo={ h.floor } /> }
          />
          <EmblemBand ground={ MOSS } ink={ OAT } title="Every rep counts" />
          <ValueColumns
            title="What we hold to"
            values={ [
              { id: "slow", title: "Form first", text: <p>We teach good movement before heavy weight, so you train for years, not weeks.</p>, ground: PEACH },
              { id: "seen", title: "Everyone welcome", text: <p>No egos and no judgement. Beginners and competitors share the same floor.</p>, ground: SAGE },
              { id: "open", title: "Progress you can see", text: <p>We track your lifts and check in every month, so you always know how far you have come.</p>, ground: BUTTER }
            ] }
          />
          <TeamGrid title="Who runs the gym" people={ linked( people.slice( 0, 4 ) ) } />
          <QuoteRow label="In their words" size="display" quotes={ quotes } />
          <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="Marcus Reid, founder" media={ <Img photo={ h.coach1 } /> } action={ <TextLink href={ "/team" } underline="hover">Meet the coaches →</TextLink> } />
        </>
      )
    },
    contact: {
      title: "Contact",
      content: (
        <>
          <ContactDetails
            title="Book a free trial"
            media={ <Img photo={ h.hero } /> }
            rows={ [
              { id: "call", label: "Free trial", content: <><p>One free session with a coach. Tell us your goals and we will set you up with the right plan.</p><ContactDetailsForm subject="Free trial" inquiryType="Free trial" fields="trial" /></> },
              { id: "visit", label: "Visit", content: <><p>Rehan Plaza, Floor 1, Turner Road, Bandra West, Mumbai 400050. Step-free, with lockers and showers.</p><p>Every day, 5:00 to 23:00.</p></> },
              { id: "phone", label: "Call", content: <><p>+91 98200 12345</p></> }
            ] }
          />
          <MenuList groups={ fees } note="Student and family discounts available. Ask on your trial." />
        </>
      )
    }
  }
};

