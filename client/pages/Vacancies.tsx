import { ArrowLeft, MapPin, Clock, DollarSign, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { useSEO } from "../hooks/use-seo";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  schedule: string;
  closingDate: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  contact: string;
  category: string;
}

const jobs: JobPosting[] = [
  {
    id: "1",
    title: "Sales & Operations Administrator",
    company: "GTK People Partners",
    location: "Johannesburg North",
    salary: "R25,000 CTC",
    schedule: "Mon–Fri, 08:00–17:00",
    closingDate: "08 July 2026",
    category: "Admin",
    description: "Behind every closed deal, every delivered order and every payroll run on time — there's one person holding it all together. This is a control-tower position for someone with real experience across sales support, operations and HR.",
    responsibilities: [
      "Prepare and track quotations, orders and O&M contract admin",
      "Coordinate procurement and manage key supplier relationships",
      "Keep the CRM and ERP systems clean, accurate and audit-ready",
      "Manage client invoicing, collections and debtors control",
      "Run onboarding, payroll admin and HR files for site employees",
      "Be the calm, organised hub between sales, ops and people"
    ],
    requirements: [
      "5–10 years' experience in admin, sales support and/or HR functions",
      "Solid exposure to CRM/ERP systems and MS Office",
      "Sharp organisational skills — able to juggle without dropping the ball",
      "Comfortable working across departments in a fast-paced environment",
      "Relevant diploma/degree (Business Admin, Finance, HR or related)",
      "Valid driver's licence"
    ],
    contact: "recruitment@gtkpeoplepartners.co.za"
  },
  {
    id: "2",
    title: "Technical Sales Specialist",
    company: "GTK People Partners",
    location: "Johannesburg North",
    salary: "R30,000 CTC",
    schedule: "Mon–Fri, 08:00–17:00",
    closingDate: "08 July 2026",
    category: "Sales",
    description: "Half engineer. Half closer. Fully unstoppable. A seasoned sales hunter who can walk onto a mine site, speak the language of engineers and ops managers, and walk out with a signed deal.",
    responsibilities: [
      "Hunt and close new business across mining & industrial markets",
      "Build a real pipeline — not a spreadsheet of hope",
      "Own key client relationships from first handshake to signed contract",
      "Prepare quotes, tenders and O&M proposals that win",
      "Be the face our client trusts on-site and in the boardroom"
    ],
    requirements: [
      "5–10 years' sales / business development / account management experience",
      "Technical, industrial or engineering sales background (strong advantage)",
      "A proven record of hitting targets",
      "CRM/ERP fluency + solid MS Office skills",
      "Valid driver's licence and the appetite to be on the road as much as in the office",
      "Relevant diploma/degree (Commerce, Sales, Marketing, Business, Engineering)"
    ],
    contact: "recruitment@gtkpeoplepartners.co.za"
  },
  {
    id: "3",
    title: "Security Operations Manager",
    company: "Excellent Security",
    location: "Greater Gauteng (Head Office Based)",
    salary: "Attractive and negotiable",
    schedule: "Full-time",
    closingDate: "15 July 2026",
    category: "Security",
    description: "An experienced, hands-on Security Operations Manager to take command of multi-site operations from our Head Office in Sandton.",
    responsibilities: [
      "Oversee day-to-day security operations across multiple client sites",
      "Ensure full compliance with National Key Points regulations and site-specific SOPs",
      "Lead, manage and support site-based security personnel and supervisors",
      "Report and operate from Excellent Security Head Office",
      "Be available for future deployment to any site nationally, as operational needs require",
      "Maintain high standards of discipline, readiness and client satisfaction across all sites"
    ],
    requirements: [
      "PSIRA registered",
      "Grade A Firearm Competency Certificate (Business Purpose)",
      "Working knowledge of National Key Points legislation and compliance",
      "Minimum 5 years' experience as an Operations Manager within a multi-site client environment",
      "Valid driver's licence",
      "Computer literate, able to work independently with minimal supervision"
    ],
    contact: "recruitments@excellentsecurity.co.za / bdm@excellentsecurity.co.za"
  },
  {
    id: "4",
    title: "Close Protection Officer",
    company: "Excellent Security",
    location: "Sandton",
    salary: "Attractive and negotiable",
    schedule: "Full-time (including after hours, weekends, public holidays)",
    closingDate: "15 July 2026",
    category: "Security",
    description: "An experienced, disciplined Close Protection Officer to safeguard high-ranking Principals, based in Sandton.",
    responsibilities: [
      "Provide close protection to assigned Principal(s) at all times",
      "Conduct advance route and venue risk assessments",
      "Maintain constant situational awareness and readiness",
      "Coordinate securely and discreetly with the client and control room",
      "Uphold the highest standards of professionalism, confidentiality and conduct"
    ],
    requirements: [
      "Minimum 5 years' experience as a Close Protection Officer guarding high-ranking members/Principals",
      "Current and valid firearm competency",
      "Valid driver's licence",
      "Fit, active and able to operate under pressure",
      "Mature, disciplined and professional in conduct and appearance",
      "Highest levels of discretion and confidentiality at all times",
      "Willing and able to travel anywhere, anytime, and work CPO hours"
    ],
    contact: "recruitments@excellentsecurity.co.za / bdm@excellentsecurity.co.za"
  },
  {
    id: "5",
    title: "Car Sales Executive",
    company: "Vorna Valley Car Rental & Sales",
    location: "Vorna Valley, Midrand",
    salary: "Negotiable, based on experience",
    schedule: "Mon–Fri 08h00–17h00 | Sat 08h30–13h00",
    closingDate: "15 August 2026",
    category: "Sales",
    description: "An energetic, target-driven Car Sales Executive to join a busy dealership floor selling both new and pre-owned vehicles in a fast-paced, high-footfall environment.",
    responsibilities: [
      "Engaging walk-in and online leads, understanding their needs, and matching them to the right vehicle",
      "Guiding customers through test drives, financing options, and the full sales journey",
      "Building a strong pipeline through networking, referrals, and follow-ups",
      "Meeting and exceeding monthly sales targets",
      "Keeping up to date with stock, pricing, and promotions",
      "Delivering an outstanding customer experience from first contact to final handover"
    ],
    requirements: [
      "Proven experience in vehicle sales (new and/or pre-owned) advantageous",
      "A natural closer with excellent negotiation skills",
      "Strong product knowledge or the eagerness to learn fast",
      "A valid driver's licence",
      "Immaculate presentation and people skills",
      "Resilience, hustle, and a target-driven mindset"
    ],
    contact: "recruitment@gtkpeoplepartners.co.za"
  },
  {
    id: "6",
    title: "Operations Manager (Ride-Hailing Industry)",
    company: "Vorna Valley Car Rental & Sales",
    location: "Vorna Valley, Midrand",
    salary: "Negotiable, based on experience",
    schedule: "Mon–Fri 08h00–17h00 | Sat 08h30–13h00",
    closingDate: "15 August 2026",
    category: "Operations",
    description: "An experienced Operations Manager with strong background in the ride-hailing industry to take the reins of day-to-day operations across rental, rent-to-own, and sales divisions.",
    responsibilities: [
      "Overseeing daily operations across the rental, rent-to-own, and dealership functions",
      "Managing fleet allocation, vehicle turnaround, and driver onboarding for the ride-hailing market",
      "Ensuring compliance with Bolt and Uber platform requirements and vehicle standards",
      "Leading and developing branch staff across departments",
      "Managing supplier relationships, logistics, and stock/fleet control",
      "Driving operational efficiencies, cost control, and process improvement",
      "Handling escalations and ensuring an excellent customer/driver experience",
      "Reporting on KPIs and operational performance to leadership"
    ],
    requirements: [
      "Solid experience in Operations Management, ideally within vehicle rental, fleet, or e-hailing environments",
      "In-depth, hands-on understanding of Bolt and Uber driver/vehicle operations is essential",
      "Strong leadership and team management skills",
      "Excellent organisational and problem-solving abilities",
      "A valid driver's licence and own transport",
      "Proven ability to manage multiple moving parts in a fast-paced environment"
    ],
    contact: "recruitment@gtkpeoplepartners.co.za"
  },
  {
    id: "7",
    title: "Sales Manager",
    company: "Vorna Valley Car Rental & Sales",
    location: "Vorna Valley, Midrand",
    salary: "Negotiable, based on experience",
    schedule: "Mon–Fri 08h00–17h00 | Sat 08h30–13h00",
    closingDate: "15 August 2026",
    category: "Sales",
    description: "A results-driven Sales Manager to lead and inspire the sales team across rentals, rent-to-own, and vehicle sales in a business with real growth momentum.",
    responsibilities: [
      "Leading, coaching, and motivating the sales team to consistently hit and exceed targets",
      "Developing and executing sales strategies across rentals, rent-to-own, and vehicle sales",
      "Monitoring sales performance, pipelines, and conversion rates",
      "Recruiting, training, and developing top sales talent",
      "Building and maintaining key client and referral relationships",
      "Reporting on sales performance and market trends to management",
      "Ensuring an exceptional customer experience throughout the sales journey"
    ],
    requirements: [
      "Proven experience in a Sales Manager or senior sales leadership role",
      "A strong track record of meeting and exceeding sales targets",
      "Experience in vehicle sales, rentals, or a related industry advantageous",
      "Excellent leadership, coaching, and people management skills",
      "Sharp commercial acumen and a strategic mindset",
      "A valid driver's licence"
    ],
    contact: "recruitment@gtkpeoplepartners.co.za"
  },
  {
    id: "8",
    title: "Systems Manager",
    company: "Vorna Valley Car Rental & Sales",
    location: "Vorna Valley, Midrand",
    salary: "Negotiable, based on experience",
    schedule: "Mon–Fri 08h00–17h00 | Sat 08h30–13h00",
    closingDate: "15 August 2026",
    category: "Operations",
    description: "A sharp, solutions-focused Systems Manager to own and optimise the systems that keep rentals, rent-to-own accounts, and vehicle sales running smoothly.",
    responsibilities: [
      "Managing and maintaining core business systems across rentals, rent-to-own, and sales",
      "Ensuring data integrity, system uptime, and smooth day-to-day system operations",
      "Identifying and implementing system improvements and process automation",
      "Training staff on systems and troubleshooting day-to-day issues",
      "Managing user access, reporting tools, and system integrations",
      "Liaising with software/service providers to resolve issues and roll out upgrades",
      "Generating accurate reports to support operational and sales decision-making"
    ],
    requirements: [
      "Proven experience in systems administration/management, ideally within rental, dealership, or financial services environments",
      "Strong analytical and troubleshooting skills",
      "Comfortable working across CRM, DMS, or fleet/rental management systems",
      "Excellent attention to detail and process-driven thinking",
      "Strong communication skills to train and support non-technical staff"
    ],
    contact: "recruitment@gtkpeoplepartners.co.za"
  },
  {
    id: "9",
    title: "Driver",
    company: "Vorna Valley Car Rental & Sales",
    location: "Vorna Valley, Midrand",
    salary: "Negotiable, based on experience",
    schedule: "Mon–Fri 08h00–17h00 | Sat 08h30–13h00",
    closingDate: "15 August 2026",
    category: "Operations",
    description: "A responsible, well-presented Driver to support vehicle collections, deliveries, and transfers between the branch, clients, and dealerships.",
    responsibilities: [
      "Safely transporting vehicles between the branch, clients, service centres, and dealerships",
      "Collecting and delivering vehicles for rentals, rent-to-own clients, and sales",
      "Conducting basic vehicle checks before and after trips",
      "Maintaining accurate trip records and vehicle documentation",
      "Representing the company professionally at all times",
      "Assisting with general branch and operational support duties as needed"
    ],
    requirements: [
      "A valid driver's licence with a clean driving record (Code 8 minimum; Code 10 advantageous)",
      "Previous driving experience essential",
      "Punctual, reliable, and trustworthy",
      "Good knowledge of the greater Johannesburg/Midrand roads",
      "A professional, presentable manner"
    ],
    contact: "recruitment@gtkpeoplepartners.co.za"
  }
];

function JobCard({ job, isExpanded, onToggle }: { job: JobPosting; isExpanded: boolean; onToggle: () => void }) {
  return (
    <div className="bg-card rounded-lg border border-border hover:border-primary transition overflow-hidden">
      <div className="p-6 cursor-pointer" onClick={onToggle}>
        <div className="flex justify-between items-start gap-4 mb-3">
          <div>
            <h3 className="text-xl font-bold mb-2">{job.title}</h3>
            <p className="text-muted-foreground font-medium">{job.company}</p>
          </div>
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full whitespace-nowrap flex-shrink-0">
            {job.category}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{job.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <DollarSign className="w-4 h-4" />
            <span>{job.salary}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{job.schedule}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Closing: {job.closingDate}</span>
          </div>
        </div>

        <p className="text-muted-foreground mb-3 line-clamp-2">{job.description}</p>
        <button className="text-primary font-semibold text-sm hover:underline">
          {isExpanded ? "Show less" : "Show more"}
        </button>
      </div>

      {isExpanded && (
        <div className="border-t border-border bg-background/50 p-6 space-y-6">
          <div>
            <h4 className="font-bold mb-3 text-foreground">Responsibilities:</h4>
            <ul className="space-y-2">
              {job.responsibilities.map((resp, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="text-primary font-bold flex-shrink-0">•</span>
                  <span>{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-3 text-foreground">Requirements:</h4>
            <ul className="space-y-2">
              {job.requirements.map((req, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-muted-foreground">
                  <span className="text-primary font-bold flex-shrink-0">✓</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
            <p className="text-sm mb-3">
              <span className="font-bold text-foreground">To Apply: </span>
              <span className="text-muted-foreground">Send your CV to</span>
            </p>
            <a href={`mailto:${job.contact}`} className="text-primary font-semibold hover:underline block break-all">
              {job.contact}
            </a>
            <p className="text-xs text-muted-foreground mt-3">Only shortlisted candidates will be contacted.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Vacancies() {
  useSEO({
    title: 'Open Vacancies - GTK People Partners',
    description: 'Explore open job vacancies across mining, industrial, security, and automotive sectors. Find your next opportunity with GTK People Partners.',
  });

  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = Array.from(new Set(jobs.map(j => j.category))).sort();
  const filteredJobs = selectedCategory 
    ? jobs.filter(j => j.category === selectedCategory)
    : jobs;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Faf68e484decf46379ccbfc0f4be45e74%2Fb6e0e84606394ae4926dc19e95311903?format=webp&width=100"
              alt="GTK People Partners"
              className="h-12 w-auto group-hover:scale-110 transition-transform duration-300"
            />
            <span className="font-bold text-lg hidden sm:inline group-hover:text-primary transition">GTK</span>
          </Link>
          <Link to="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm">Back</span>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-background via-card to-background">
        <div className="container mx-auto px-4">
          <Link to="/" className="text-primary text-sm hover:underline mb-4 inline-block">← Back to Home</Link>
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Open Vacancies</h1>
            <p className="text-xl text-muted-foreground">
              Find your next opportunity with GTK People Partners and our network of partner companies.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          {/* Filter Section */}
          <div className="mb-10">
            <h3 className="font-bold mb-4 text-foreground">Filter by Category:</h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className={cn(
                  "px-4 py-2 rounded-lg font-semibold transition text-sm",
                  !selectedCategory
                    ? "bg-primary text-primary-foreground"
                    : "bg-card border border-border text-foreground hover:border-primary"
                )}
              >
                All ({jobs.length})
              </button>
              {categories.map(cat => {
                const count = jobs.filter(j => j.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "px-4 py-2 rounded-lg font-semibold transition text-sm",
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-card border border-border text-foreground hover:border-primary"
                    )}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Jobs List */}
          <div className="space-y-6">
            {filteredJobs.map(job => (
              <JobCard
                key={job.id}
                job={job}
                isExpanded={expandedJob === job.id}
                onToggle={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
              />
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No vacancies found in this category.</p>
            </div>
          )}

          {/* CTA */}
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-8 border border-primary/20 text-center mt-16">
            <h3 className="text-2xl font-bold mb-4">Ready to Apply?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Found a role that excites you? Prepare your CV and send it to the contact email provided in the job listing. We're looking forward to hearing from you!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
