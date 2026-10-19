import { TextLink } from "@/components/base/text-link";
import { BreathingHero } from "@/components/breathing-hero/breathing-hero";
import { ContactDetails } from "@/components/contact-details/contact-details";
import { ContactDetailsForm } from "@/components/contact-details/contact-details-form";
import { EmblemBand } from "@/components/emblem-band/emblem-band";
import { MenuList } from "@/components/menu-list/menu-list";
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
  { id: "amara", name: "Amara Okafor", pronouns: "she/her", role: "Founder, LCSW", tags: [ "anxiety", "identity" ], photo: <Img photo={ h.trAmara } />, bio: <><p>Amara started Wide Room in 2019 after ten years in community mental health. She works with adults who feel they have to leave part of themselves at the door.</p><p>She sees clients in Brooklyn on Tuesdays and Thursdays, and online the rest of the week.</p></> },
  { id: "dana", name: "Dana Whitfield", pronouns: "she/they", role: "Therapist, LMFT", tags: [ "couples", "identity" ], photo: <Img photo={ h.trDana } />, bio: <><p>Dana works with couples and polycules on trust, conflict and the conversations that keep getting put off.</p><p>Sessions in person or online, evenings included.</p></> },
  { id: "lucia", name: "Lucía Herrera", pronouns: "she/her", role: "Therapist, LMHC", tags: [ "anxiety", "grief" ], photo: <Img photo={ h.trLucia } />, bio: <><p>Lucía helps people with anxiety, panic and grief, in English and Spanish.</p><p>She uses ACT and EMDR, and leads the Tuesday grief group.</p></> },
  { id: "nia", name: "Nia Campbell", pronouns: "she/her", role: "Therapist, LCSW", tags: [ "identity", "anxiety" ], photo: <Img photo={ h.trNia } />, bio: <><p>Nia works with Black and queer adults on identity, family and burnout.</p><p>Online only, across New York and New Jersey.</p></> },
  { id: "rosa", name: "Rosa Lindgren", pronouns: "they/them", role: "Associate therapist, LMSW", tags: [ "couples", "grief" ], photo: <Img photo={ h.trRosa } />, bio: <><p>Rosa sees individuals and couples through big changes: a move, a breakup, a loss.</p><p>Lower fees, supervised by Amara.</p></> },
  { id: "maya", name: "Maya Patel", pronouns: "she/her", role: "Therapist, PsyD", tags: [ "anxiety" ], photo: <Img photo={ h.trMaya } />, bio: <><p>Maya specialises in OCD and anxiety, using exposure work at a pace you agree to.</p><p>In person in Brooklyn on Mondays and Fridays.</p></> },
  { id: "jo", name: "Jo Adebayo", pronouns: "they/them", role: "Group facilitator, LMSW", tags: [ "identity", "grief" ], photo: <Img photo={ h.trJo } />, bio: <><p>Jo runs the practice's groups: the Thursday identity group and the monthly grief circle.</p><p>Groups meet in Brooklyn, with one online group each season.</p></> }
];

const linked = ( list: TeamPerson[] ) => list.map( person => ( { ...person, href: `/team#${ person.id }` } ) );

const quotes = [
  { id: "a", text: "For the first time I didn’t have to explain who I am before we could start.", who: "Client, individual therapy" },
  { id: "b", text: "We came in barely talking. Six months later we argue like people who like each other.", who: "Clients, couples therapy" },
  { id: "c", text: "The Thursday group is the one hour of the week I don’t move.", who: "Member, identity group" }
];

const sessions = [
  { id: "sessions", label: "Sessions", items: [
    { id: "individual", name: "Individual therapy", price: "$180", text: "Fifty minutes, weekly or every other week, in Brooklyn or online. Most people start within a week." },
    { id: "couples", name: "Couples and relationships", price: "$220", text: "Seventy-five minutes for couples and polycules, in person or online." },
    { id: "groups", name: "Groups", price: "$60", text: "Ninety minutes, six to eight people, weekly for ten weeks. Identity on Thursdays, grief on the first Sunday of the month." },
    { id: "workshops", name: "Workshops for teams", price: "From $900", text: "Half-day sessions for workplaces and schools on burnout, boundaries and inclusive care." }
  ] }
];

const questions = [
  { id: "faq", label: "Questions", items: [
    { id: "start", name: "How do I start?", text: "Book a free fifteen-minute call. We talk about what you are looking for and match you with someone on the team." },
    { id: "insurance", name: "Do you take insurance?", text: "We are in network with Aetna and Cigna, and give a receipt for out-of-network claims to everyone else." },
    { id: "sliding", name: "Is there a sliding scale?", text: "Yes, a third of our hours cost between $60 and $120. Ask on your first call." },
    { id: "online", name: "Can I do therapy online?", text: "Yes, anywhere in New York and New Jersey, on a private video link." },
    { id: "who", name: "Who do you work with?", text: "Adults, couples and polycules, with a focus on queer, trans and BIPOC clients. Everyone is welcome." },
    { id: "cancel", name: "What if I need to cancel?", text: "Cancel up to a day before at no cost. Later than that, the session is charged." }
  ] }
];

const fees = [
  { id: "fees", label: "Fees", items: [
    { id: "individual", name: "Individual session", price: "$180", text: "Fifty minutes." },
    { id: "couples", name: "Couples session", price: "$220", text: "Seventy-five minutes." },
    { id: "group", name: "Group session", price: "$60", text: "Ninety minutes." },
    { id: "sliding", name: "Sliding scale", price: "$60–120", text: "A third of our hours, for anyone who needs it." }
  ] }
];

export const siteContent: SiteContent = {
  name: "therapist",
  title: "Therapist",
  pack: wideRoom,
  layout: "margin",
  header: {
    name: "Wide Room",
    home: "/",
    start: [ { label: "Team", href: "/team" }, { label: "Offerings", href: "/offerings" }, { label: "About", href: "/about" } ],
    end: [ { label: "Book a call", href: "/contact" } ]
  },
  hero: (
    <BreathingHero
      title="Room to be all of you"
      lede="Therapy with clinicians who share your experience, in Brooklyn and online, often within a week."
      action={ <span className="flex flex-wrap gap-x-6 gap-y-2"><TextLink href={ "/contact" }>Book a free first call →</TextLink></span> }
      media={ <Img photo={ h.trTwoWomen } /> }
    />
  ),
  footer: {
    contact: { label: "Start here", text: "Book a free first call", action: <TextLink href={ "/contact" }>Book a call</TextLink> },
    address: { label: "Practice / Brooklyn", lines: [ "Wide Room Therapy", "214 Atlantic Avenue, Floor 3", "Brooklyn, NY 11201" ], action: <TextLink href="mailto:hello@wideroom.example">hello@wideroom.example</TextLink> },
    photos: [ <Img key="0" photo={ h.trArmchair } />, <Img key="1" photo={ h.trLivingRoom } />, <Img key="2" photo={ h.trBlueChair } /> ],
    social: <>{ [ [ "X", "https://twitter.com/Lovable" ], [ "Discord", "https://discord.com/invite/lovable-dev" ], [ "Reddit", "https://reddit.com/r/lovable" ], [ "YouTube", "https://www.youtube.com/@lovable" ], [ "LinkedIn", "https://www.linkedin.com/company/lovable-dev/" ] ].map( ( [ label, href ] ) => <TextLink key={ href } href={ href }>{ label }</TextLink> ) }</>,
    copyright: "© Wide Room Therapy, 2026"
  },
  after: (
    <>
      <EmblemBand
        ground={ MOSS }
        ink={ OAT }
        title="A small practice, a wide door"
        lede="Individual, couples and group therapy for queer, trans and BIPOC adults, and anyone who felt they had to shrink."
        links={ [ { label: "See individual therapy", href: "/offerings" }, { label: "See couples therapy", href: "/offerings" }, { label: "See groups", href: "/offerings" } ] }
      />
      <SplitBlock variant="full" ground={ PEACH } ink={ MOSS } text="Individual therapy" media={ <Img photo={ h.trTalk } /> } action={ <TextLink href={ "/offerings" } underline="hover">How it works →</TextLink> } />
      <SplitBlock variant="full" side="right" ground={ SAGE } ink={ MOSS } text="Couples and relationships" media={ <Img photo={ h.trCouple } /> } action={ <TextLink href={ "/offerings" } underline="hover">How it works →</TextLink> } />
      <SplitBlock variant="full" ground={ BUTTER } ink={ MOSS } text="Groups" media={ <Img photo={ h.trGroup } /> } action={ <TextLink href={ "/offerings" } underline="hover">This season’s groups →</TextLink> } />
      <TeamGrid
        title="Our care team"
        intro="Seven clinicians, most of whom share the communities they work with."
        action={ <TextLink href={ "/team" } underline="hover">Meet the whole team →</TextLink> }
        people={ linked( people.slice( 0, 4 ) ) }
      />
      <QuoteRow label="What clients say" size="display" quotes={ quotes } />
      <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="In person in Brooklyn" media={ <Img photo={ h.trArmchair } /> } action={ <TextLink href={ "/contact" } underline="hover">214 Atlantic Avenue →</TextLink> } />
    </>
  ),
  pages: {
    team: {
      title: "Team",
      content: (
        <>
        <BreathingHero
          size="page"
          title="Our care team"
          lede="Seven therapists and group facilitators who honour every part of who you are."
          action={ <TextLink href={ "/contact" }>Book a free first call →</TextLink> }
          media={ <Img photo={ h.trNotes } /> }
        />
        <TeamGrid
          title="Find the right person"
          intro="Every clinician, in their own words."
          people={ people }
          bios="inline"
          bookHref={ "/contact" }
        />
        </>
      )
    },
    offerings: {
      title: "Offerings",
      content: (
        <>
          <BreathingHero
            size="page"
            title="Ways to work with us"
            lede="Weekly sessions, couples work, groups and workshops, and every first call is free."
            action={ <TextLink href={ "/contact" }>Book a free first call →</TextLink> }
            media={ <Img photo={ h.trSupport } /> }
          />
          <MenuList groups={ sessions } note="Fees are per session. Ask about the sliding scale on your first call." />
          <ValueColumns
            title="Why people choose us"
            values={ [
              { id: "matched", title: "Matched, not assigned", text: <p>A first call with a real person, who matches you with the clinician who fits, not whoever has a gap.</p>, ground: PEACH },
              { id: "affordable", title: "Within reach", text: <p>A third of our hours are on a sliding scale, and we are in network with Aetna and Cigna.</p>, ground: SAGE },
              { id: "near", title: "Near and online", text: <p>A quiet room on Atlantic Avenue, or a private video link anywhere in New York and New Jersey.</p>, ground: BUTTER }
            ] }
          />
          <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="“I stopped rehearsing before each session”" media={ <Img photo={ h.trDiscuss } /> } action={ <span className="text-meta">Client, individual therapy</span> } />
          <MenuList groups={ questions } />
          <SplitBlock variant="full" ground={ SAGE } ink={ MOSS } text="Not sure where to start?" media={ <Img photo={ h.trSmile } /> } action={ <TextLink href={ "/contact" } underline="hover">Book a free first call →</TextLink> } />
        </>
      )
    },
    about: {
      title: "About",
      content: (
        <>
          <BreathingHero
            size="page"
            title="About the practice"
            lede="Wide Room opened in 2019 with one room, and seven clinicians now see two hundred people a week."
            action={ <TextLink href={ "/team" }>Meet the team →</TextLink> }
            media={ <Img photo={ h.trSofa } /> }
          />
          <EmblemBand ground={ MOSS } ink={ OAT } title="Bring every part of you" />
          <ValueColumns
            title="What we hold to"
            values={ [
              { id: "slow", title: "Slow", text: <p>We go at your pace, and nobody is rushed toward a diagnosis or a deadline.</p>, ground: PEACH },
              { id: "seen", title: "Seen", text: <p>Most of our clinicians share the communities they work with, so you start from understanding, not explaining.</p>, ground: SAGE },
              { id: "open", title: "Open", text: <p>A third of our hours are on a sliding scale, because good care shouldn’t depend on your job.</p>, ground: BUTTER }
            ] }
          />
          <TeamGrid title="Who leads the practice" people={ linked( people.slice( 0, 4 ) ) } />
          <QuoteRow label="In their words" size="display" quotes={ quotes } />
          <SplitBlock variant="full" side="right" ground={ PEACH } ink={ MOSS } text="Amara Okafor, founder" media={ <Img photo={ h.trAmara } /> } action={ <TextLink href={ "/team" } underline="hover">Meet the team →</TextLink> } />
        </>
      )
    },
    contact: {
      title: "Contact",
      content: (
        <>
          <ContactDetails
            title="Book a free first call"
            media={ <Img photo={ h.trLivingRoom } /> }
            rows={ [
              { id: "call", label: "A first call", content: <><p>Fifteen minutes, free, on the phone or by video. Tell us a little about what you are looking for and we will match you with someone on the team.</p><ContactDetailsForm subject="First call" /></> },
              { id: "visit", label: "Visit", content: <><p>214 Atlantic Avenue, Floor 3, Brooklyn, NY 11201. Step-free, with a quiet waiting room.</p><p>Monday to Friday, 8:00 to 20:00. Saturday, 9:00 to 14:00.</p></> },
              { id: "crisis", label: "In a crisis", content: <><p>We are not an emergency service. If you are in danger, call or text 988, or go to your nearest emergency room.</p></> }
            ] }
          />
          <MenuList groups={ fees } note="We are in network with Aetna and Cigna. Everyone else gets a receipt for out-of-network claims." />
        </>
      )
    }
  }
};

