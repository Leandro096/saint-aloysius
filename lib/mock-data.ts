// Mock data file - Ready for database integration
// Replace these exports with database queries when connecting to backend

export interface MassTime {
  id: string
  day: string
  time: string
  language: string
  location: string
  special?: string
}

export interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  category: string
  registrationUrl?: string
}

export interface Ministry {
  id: string
  name: string
  description: string
  contact: string
  meetingTime?: string
  image: string
}

export interface Staff {
  id: string
  name: string
  title: string
  email: string
  phone?: string
  image: string
}

export interface Bulletin {
  id: string
  title: string
  date: string
  pdfUrl: string
  language: string
}

export interface NewsItem {
  id: string
  title: string
  excerpt: string
  content: string
  date: string
  image: string
  category: string
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  category: string
  date: string
}

export interface Sacrament {
  id: string
  name: string
  description: string
  requirements: string[]
  contactInfo: string
  image: string
}

export interface Resource {
  id: string
  title: string
  description: string
  url: string
  category: string
}

// Mass Times
export const massTimes: MassTime[] = [
  { id: "1", day: "Sunday", time: "7:30 AM", language: "English", location: "Main Church" },
  { id: "2", day: "Sunday", time: "9:00 AM", language: "English", location: "Main Church" },
  { id: "3", day: "Sunday", time: "10:30 AM", language: "English", location: "Main Church" },
  { id: "4", day: "Sunday", time: "12:00 PM", language: "Spanish", location: "Main Church" },
  { id: "5", day: "Saturday", time: "5:00 PM", language: "English", location: "Main Church", special: "Vigil Mass" },
  { id: "6", day: "Monday - Friday", time: "8:00 AM", language: "English", location: "Chapel" },
  { id: "7", day: "Saturday", time: "9:00 AM", language: "English", location: "Chapel" },
]

export const confessionTimes = [
  { day: "Saturday", time: "3:30 PM - 4:30 PM" },
  { day: "By Appointment", time: "Contact Parish Office" },
]

export const adorationTimes = [
  { day: "Wednesday", time: "9:00 AM - 7:00 PM" },
  { day: "First Friday", time: "After 8:00 AM Mass - 5:00 PM" },
]

// Events
export const events: Event[] = [
  {
    id: "1",
    title: "Parish Mission Week",
    date: "2026-02-15",
    time: "7:00 PM",
    location: "Main Church",
    description: "Join us for our annual Parish Mission featuring guest speaker Fr. Michael Davis.",
    category: "Spiritual",
  },
  {
    id: "2",
    title: "Food Pantry Distribution",
    date: "2026-01-25",
    time: "9:00 AM - 12:00 PM",
    location: "Parish Hall",
    description: "Monthly food distribution for families in need. Volunteers welcome!",
    category: "Outreach",
  },
  {
    id: "3",
    title: "Youth Group Meeting",
    date: "2026-01-22",
    time: "6:30 PM",
    location: "Youth Center",
    description: "Weekly gathering for teens grades 8-12. Games, faith sharing, and fellowship.",
    category: "Youth",
  },
  {
    id: "4",
    title: "Knights of Columbus Meeting",
    date: "2026-01-28",
    time: "7:00 PM",
    location: "Parish Hall",
    description: "Monthly meeting for all Knights. New members welcome.",
    category: "Ministry",
  },
  {
    id: "5",
    title: "First Communion Preparation",
    date: "2026-02-01",
    time: "10:00 AM",
    location: "School Cafeteria",
    description: "Parent and child session for First Communion preparation.",
    category: "Sacramental",
  },
]

// Ministries
export const ministries: Ministry[] = [
  {
    id: "1",
    name: "Altar Servers",
    description: "Young men and women who assist the priest during Mass and other liturgical celebrations.",
    contact: "altarservers@saintaloysius.net",
    meetingTime: "Training sessions monthly",
    image: "/altar-servers-catholic-church.jpg",
  },
  {
    id: "2",
    name: "Choir & Music Ministry",
    description: "Leading the congregation in sacred music and hymns during liturgical celebrations.",
    contact: "music@saintaloysius.net",
    meetingTime: "Thursdays 7:00 PM",
    image: "/catholic-church-choir-singing.jpg",
  },
  {
    id: "3",
    name: "Eucharistic Ministers",
    description: "Extraordinary Ministers who assist in distributing Holy Communion.",
    contact: "eucharist@saintaloysius.net",
    image: "/eucharistic-minister-catholic.jpg",
  },
  {
    id: "4",
    name: "Lectors",
    description: "Proclaiming the Word of God during Mass and other liturgical services.",
    contact: "lectors@saintaloysius.net",
    image: "/lector-reading-bible-catholic-church.jpg",
  },
  {
    id: "5",
    name: "Knights of Columbus",
    description: "Catholic men's fraternal organization dedicated to charity, unity, and patriotism.",
    contact: "knights@saintaloysius.net",
    meetingTime: "4th Tuesday of each month",
    image: "/knights-of-columbus-catholic.jpg",
  },
  {
    id: "6",
    name: "Food Pantry",
    description: "Providing food assistance to families in need within our community.",
    contact: "foodpantry@saintaloysius.net",
    meetingTime: "Saturdays 9:00 AM - 12:00 PM",
    image: "/church-food-pantry-volunteers.jpg",
  },
]

// Staff
export const staff: Staff[] = [
  {
    id: "1",
    name: "Fr. James Wilson",
    title: "Pastor",
    email: "frwilson@saintaloysius.net",
    phone: "(555) 123-4567",
    image: "/catholic-priest-portrait-smiling.jpg",
  },
  {
    id: "2",
    name: "Fr. Michael Chen",
    title: "Parochial Vicar",
    email: "frchen@saintaloysius.net",
    phone: "(555) 123-4568",
    image: "/young-catholic-priest-portrait.jpg",
  },
  {
    id: "3",
    name: "Deacon Robert Martinez",
    title: "Permanent Deacon",
    email: "dcnmartinez@saintaloysius.net",
    image: "/catholic-deacon-portrait.jpg",
  },
  {
    id: "4",
    name: "Mary Johnson",
    title: "Parish Secretary",
    email: "mjohnson@saintaloysius.net",
    phone: "(555) 123-4560",
    image: "/professional-woman-office-portrait.jpg",
  },
  {
    id: "5",
    name: "Dr. Susan Park",
    title: "Director of Religious Education",
    email: "spark@saintaloysius.net",
    image: "/professional-teacher-portrait.png",
  },
]

// Bulletins
export const bulletins: Bulletin[] = [
  { id: "1", title: "January 12, 2026", date: "2026-01-12", pdfUrl: "#", language: "English" },
  { id: "2", title: "January 12, 2026", date: "2026-01-12", pdfUrl: "#", language: "Spanish" },
  { id: "3", title: "January 5, 2026", date: "2026-01-05", pdfUrl: "#", language: "English" },
  { id: "4", title: "January 5, 2026", date: "2026-01-05", pdfUrl: "#", language: "Spanish" },
]

// News
export const news: NewsItem[] = [
  {
    id: "1",
    title: "Parish Mission Week Coming February 15th",
    excerpt: "Join us for a week of spiritual renewal with guest speaker Fr. Michael Davis.",
    content: "Our annual Parish Mission is a wonderful opportunity for spiritual renewal...",
    date: "2026-01-10",
    image: "/catholic-parish-mission-speaker.jpg",
    category: "Events",
  },
  {
    id: "2",
    title: "New FORMED Resources Available",
    excerpt: "Access thousands of Catholic movies, books, and programs for free with your parish subscription.",
    content: "We are excited to offer FORMED to our entire parish for free...",
    date: "2026-01-08",
    image: "/catholic-family-watching-movie.jpg",
    category: "Resources",
  },
  {
    id: "3",
    title: "Food Pantry Volunteers Needed",
    excerpt: "Help us serve our community by volunteering at our monthly food distribution.",
    content: "Our Food Pantry ministry is looking for dedicated volunteers...",
    date: "2026-01-05",
    image: "/volunteers-food-pantry-church.jpg",
    category: "Outreach",
  },
]

// Gallery Images
export const galleryImages: GalleryImage[] = [
  { id: "1", src: "/beautiful-catholic-church-interior.jpg", alt: "Church Interior", category: "Church", date: "2025-12-25" },
  { id: "2", src: "/catholic-christmas-mass-celebration.jpg", alt: "Christmas Mass", category: "Liturgy", date: "2025-12-25" },
  {
    id: "3",
    src: "/placeholder.svg?height=400&width=600",
    alt: "Community Gathering",
    category: "Community",
    date: "2025-12-15",
  },
  {
    id: "4",
    src: "/placeholder.svg?height=400&width=600",
    alt: "First Communion",
    category: "Sacraments",
    date: "2025-05-15",
  },
  {
    id: "5",
    src: "/placeholder.svg?height=400&width=600",
    alt: "Confirmation",
    category: "Sacraments",
    date: "2025-05-20",
  },
  {
    id: "6",
    src: "/placeholder.svg?height=400&width=600",
    alt: "Food Pantry",
    category: "Outreach",
    date: "2025-11-20",
  },
  {
    id: "7",
    src: "/placeholder.svg?height=400&width=600",
    alt: "Youth Retreat",
    category: "Youth",
    date: "2025-10-10",
  },
  {
    id: "8",
    src: "/placeholder.svg?height=400&width=600",
    alt: "Choir Performance",
    category: "Music",
    date: "2025-12-20",
  },
]

// Sacraments
export const sacraments: Sacrament[] = [
  {
    id: "1",
    name: "Baptism",
    description:
      "The gateway to life in the Spirit and the door to other sacraments. Through Baptism we are freed from sin and reborn as children of God.",
    requirements: [
      "Parents must be registered parishioners",
      "Attend Baptism preparation class",
      "Select godparents who are confirmed Catholics",
    ],
    contactInfo: "Contact the parish office to schedule",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "2",
    name: "First Holy Communion",
    description:
      "The reception of the Body and Blood of Christ for the first time, completing the initiation begun at Baptism.",
    requirements: [
      "Child must be baptized Catholic",
      "Complete First Communion preparation program",
      "Receive First Reconciliation",
    ],
    contactInfo: "Religious Education Office",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "3",
    name: "Confirmation",
    description:
      "The sacrament that completes Baptismal grace, giving special strength of the Holy Spirit to spread and defend the faith.",
    requirements: [
      "Complete Confirmation preparation program",
      "Be baptized and have received First Communion",
      "Choose a Confirmation sponsor",
    ],
    contactInfo: "Religious Education Office",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "4",
    name: "Reconciliation",
    description: "Also known as Confession, this sacrament brings God's forgiveness for sins committed after Baptism.",
    requirements: ["Have made First Communion", "Examine your conscience before confession"],
    contactInfo: "Available Saturdays 3:30-4:30 PM or by appointment",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "5",
    name: "Marriage",
    description: "The covenant by which a man and woman establish between themselves a lifelong partnership.",
    requirements: [
      "Contact parish at least 6 months before desired date",
      "Complete marriage preparation program",
      "At least one party must be Catholic",
    ],
    contactInfo: "Contact Fr. Wilson to begin preparation",
    image: "/placeholder.svg?height=300&width=400",
  },
  {
    id: "6",
    name: "Anointing of the Sick",
    description:
      "Special grace for those experiencing serious illness or advanced age, offering healing, comfort, and strength.",
    requirements: ["Seriously ill, facing surgery, or of advanced age"],
    contactInfo: "Contact parish office or call in emergencies",
    image: "/placeholder.svg?height=300&width=400",
  },
]

// Resources
export const resources: Resource[] = [
  {
    id: "1",
    title: "FORMED",
    description: "Access thousands of Catholic movies, books, audio programs, and studies for free.",
    url: "https://signup.formed.org",
    category: "Faith Formation",
  },
  {
    id: "2",
    title: "USCCB Daily Readings",
    description: "Access the daily Mass readings from the United States Conference of Catholic Bishops.",
    url: "https://bible.usccb.org/daily-bible-reading",
    category: "Scripture",
  },
  {
    id: "3",
    title: "Be Encouraged",
    description: "Catholic support resources for mental health from the Archdiocese of Philadelphia.",
    url: "https://archphila.org/support",
    category: "Support",
  },
  {
    id: "4",
    title: "Catholic Answers",
    description: "Reliable answers to questions about the Catholic faith.",
    url: "https://www.catholic.com",
    category: "Faith Formation",
  },
]

// Parish Info
export const parishInfo = {
  name: "Saint Aloysius Catholic Parish",
  tagline: "Since 1856",
  address: "103 South Greenwood Avenue",
  city: "Pottstown",
  state: "PA",
  zip: "19464",
  phone: "(610) 323-0721",
  fax: "(610) 323-9475",
  email: "info@saintaloysius.net",
  officeHours: "Monday - Friday: 9:00 AM - 4:00 PM",
  socialMedia: {
    facebook: "https://www.facebook.com/saintaloysiusparish",
    youtube: "https://www.youtube.com/@saintaloysiuspottstown",
  },
  googleCalendarId: "your-google-calendar-id@group.calendar.google.com",
}

// EITC Info for Giving page
export const eitcInfo = {
  title: "Educational Improvement Tax Credit (EITC)",
  description: "Redirect up to 90% of your PA state taxes to benefit Saint Aloysius Parish School students.",
  individualBenefit:
    "For a $1,000 contribution, your tax liability is reduced by $900. The actual cost to you is approximately $70 after federal tax deductions.",
  businessBenefit: "Business partners can donate up to $750,000 and redirect 90% of PA taxes to our school.",
  impact: "Your $100 effective donation provides a $1,000 scholarship and generates $4,500 in tuition for our school.",
  formUrl: "#",
}
