import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { Search, MapPin, Briefcase, Clock, Filter, X, ArrowRight } from 'lucide-react';
import { useState, useMemo } from 'react';

/**
 * Job Listings Page - Chelmark Staffing
 * Design: Corporate Minimalism with Strategic Boldness
 * Searchable job board with sector filtering and detailed job information
 */

interface Job {
  id: string;
  title: string;
  sector: 'care' | 'education' | 'fm' | 'security' | 'hospitality';
  sectorLabel: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Temporary' | 'Contract';
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
}

const jobListings: Job[] = [
  {
    id: 'care-001',
    title: 'Care Worker - Residential Home',
    sector: 'care',
    sectorLabel: 'Chelmark Care',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'We are seeking compassionate and dedicated Care Workers for a well-established residential care home. You will provide direct care and support to elderly residents, ensuring their dignity and independence.',
    requirements: [
      'Level 2 or 3 Health and Social Care qualification',
      'DBS clearance',
      'Experience in care settings',
      'Excellent communication skills',
      'Ability to work shifts including weekends',
    ],
    benefits: ['Competitive salary', 'Training opportunities', 'Pension scheme', 'Staff discounts'],
    postedDate: '2025-11-20',
  },
  {
    id: 'care-002',
    title: 'Registered Nurse - Hospital',
    sector: 'care',
    sectorLabel: 'Chelmark Care',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Join our team as a Registered Nurse in a busy NHS hospital. Provide high-quality patient care, work collaboratively with healthcare teams, and make a real difference in patients\' lives.',
    requirements: [
      'NMC registration',
      'Relevant nursing qualification',
      'Experience in hospital settings',
      'Strong clinical knowledge',
      'Ability to manage multiple patients',
    ],
    benefits: ['Competitive salary', 'Shift allowances', 'Professional development', 'Pension'],
    postedDate: '2025-11-22',
  },
  {
    id: 'education-001',
    title: 'Primary School Teacher',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Seeking an enthusiastic Primary School Teacher to deliver engaging lessons across Key Stage 1 or 2. Create a positive learning environment and inspire young minds.',
    requirements: [
      'Qualified Teacher Status (QTS)',
      'DBS clearance',
      'Experience teaching primary students',
      'Subject expertise in core subjects',
      'Passion for education',
    ],
    benefits: ['Competitive salary', 'Pension scheme', 'Professional development', 'School holidays'],
    postedDate: '2025-11-21',
  },
  {
    id: 'education-002',
    title: 'Teaching Assistant - Secondary School',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Support secondary school students in their learning journey. Work with teachers to deliver lessons, provide one-on-one support, and help create an inclusive classroom environment.',
    requirements: [
      'Level 2 or 3 qualification',
      'DBS clearance',
      'Experience working with young people',
      'Good communication skills',
      'Patience and empathy',
    ],
    benefits: ['Competitive salary', 'Training opportunities', 'Pension', 'School holidays'],
    postedDate: '2025-11-19',
  },
  {
    id: 'fm-001',
    title: 'Facilities Manager - Corporate Office',
    sector: 'fm',
    sectorLabel: 'Chelmark FM',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Manage all aspects of facilities operations for a large corporate office. Oversee maintenance, cleaning, security, and vendor management to ensure a safe and efficient workplace.',
    requirements: [
      'Facilities Management qualification or equivalent experience',
      'Strong organizational skills',
      'Budget management experience',
      'Knowledge of health and safety regulations',
      'Leadership abilities',
    ],
    benefits: ['Competitive salary', 'Company car allowance', 'Pension', 'Professional development'],
    postedDate: '2025-11-22',
  },
  {
    id: 'fm-002',
    title: 'Cleaner - Commercial Building',
    sector: 'fm',
    sectorLabel: 'Chelmark FM',
    location: 'Various UK Locations',
    type: 'Part-time',
    description: 'Join our cleaning team for a commercial office building. Maintain high standards of cleanliness in office spaces, restrooms, and common areas.',
    requirements: [
      'Experience in commercial cleaning',
      'Attention to detail',
      'Reliability and punctuality',
      'Physical fitness',
      'Ability to work independently',
    ],
    benefits: ['Flexible hours', 'Competitive hourly rate', 'Training provided'],
    postedDate: '2025-11-20',
  },
  {
    id: 'security-001',
    title: 'Security Guard - Corporate Building',
    sector: 'security',
    sectorLabel: 'Chelmark Security',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Provide professional security services for a prestigious corporate building. Monitor access, conduct patrols, respond to incidents, and maintain a safe environment.',
    requirements: [
      'SIA Door Supervisor or Security Guard license',
      'DBS clearance',
      'Physical fitness',
      'Excellent communication skills',
      'Ability to remain calm under pressure',
    ],
    benefits: ['Competitive salary', 'Shift allowances', 'Uniform provided', 'Training'],
    postedDate: '2025-11-21',
  },
  {
    id: 'security-002',
    title: 'Event Security Staff',
    sector: 'security',
    sectorLabel: 'Chelmark Security',
    location: 'Various UK Locations',
    type: 'Temporary',
    description: 'Join our team for high-profile events and conferences. Provide security, manage crowds, and ensure attendee safety at major venues.',
    requirements: [
      'SIA license (preferred)',
      'Experience in event security',
      'Physical fitness',
      'Team player mentality',
      'Professional demeanor',
    ],
    benefits: ['Competitive hourly rate', 'Flexible scheduling', 'Event experience'],
    postedDate: '2025-11-18',
  },
  {
    id: 'hospitality-001',
    title: 'Chef - Fine Dining Restaurant',
    sector: 'hospitality',
    sectorLabel: 'Chelmark Hospitality',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Lead our kitchen team in a prestigious fine dining establishment. Create exceptional dishes, manage food costs, and maintain the highest culinary standards.',
    requirements: [
      'Culinary qualification or equivalent experience',
      'Leadership experience',
      'Knowledge of fine dining cuisine',
      'Food safety certification',
      'Creative and innovative mindset',
    ],
    benefits: ['Competitive salary', 'Staff meals', 'Professional development', 'Pension'],
    postedDate: '2025-11-22',
  },
  {
    id: 'hospitality-002',
    title: 'Hotel Housekeeper',
    sector: 'hospitality',
    sectorLabel: 'Chelmark Hospitality',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Maintain the highest standards of cleanliness and comfort in a luxury hotel. Prepare rooms, handle guest requests, and contribute to exceptional guest experiences.',
    requirements: [
      'Experience in hotel housekeeping',
      'Attention to detail',
      'Physical fitness',
      'Guest service orientation',
      'Reliability',
    ],
    benefits: ['Competitive salary', 'Staff accommodation available', 'Training', 'Staff discounts'],
    postedDate: '2025-11-19',
  },
  {
    id: 'education-003',
    title: 'SEN Teacher - Special Educational Needs',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'We are seeking a dedicated SEN Teacher to work with students with special educational needs. You will create individualized learning plans, adapt teaching methods, and provide inclusive education in a supportive environment. Work with students with diverse needs including autism, ADHD, and learning disabilities.',
    requirements: [
      'Qualified Teacher Status (QTS)',
      'SEN qualification or significant experience',
      'DBS clearance',
      'Understanding of SEND Code of Practice',
      'Patience and empathy',
      'Experience with individualized education plans (IEPs)',
    ],
    benefits: ['Competitive salary with SEN allowance', 'Specialized training', 'Small class sizes', 'Pension scheme', 'Professional development'],
    postedDate: '2025-11-23',
  },
  {
    id: 'education-004',
    title: 'Higher-Level Teaching Assistant (HLTA)',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Join our team as a Higher-Level Teaching Assistant supporting teachers in delivering high-quality education. Plan and deliver lessons under teacher supervision, assess student progress, and provide targeted support to individuals and small groups. Take on additional responsibilities including cover supervision.',
    requirements: [
      'HLTA qualification or equivalent',
      'DBS clearance',
      'Experience working in educational settings',
      'Strong subject knowledge',
      'Excellent communication and organizational skills',
      'Ability to manage classroom behavior',
    ],
    benefits: ['Competitive HLTA salary', 'Professional development opportunities', 'Pension scheme', 'School holidays', 'Career progression'],
    postedDate: '2025-11-24',
  },
  {
    id: 'hospitality-003',
    title: 'Food Runner - High-Volume Restaurant',
    sector: 'hospitality',
    sectorLabel: 'Chelmark Hospitality',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Fast-paced Food Runner position in a busy restaurant environment. Deliver food from kitchen to tables efficiently, ensure order accuracy, assist servers, and maintain high standards of food presentation and customer service. Perfect for energetic individuals who thrive in dynamic settings.',
    requirements: [
      'Previous restaurant experience preferred',
      'Physical fitness and stamina',
      'Excellent communication skills',
      'Ability to work under pressure',
      'Team player with positive attitude',
      'Flexible availability including evenings and weekends',
    ],
    benefits: ['Competitive hourly rate', 'Tips and service charge', 'Staff meals', 'Flexible scheduling', 'Career progression opportunities'],
    postedDate: '2025-11-23',
  },
  {
    id: 'education-005',
    title: 'School Administrator - Primary/Secondary',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Provide essential administrative support to school leadership and staff. Manage student records, handle communications with parents, coordinate schedules, process admissions, and support daily school operations. Be the welcoming face of the school office and ensure smooth administrative processes.',
    requirements: [
      'Previous administrative experience',
      'DBS clearance',
      'Excellent IT skills (MS Office, school management systems)',
      'Strong organizational and multitasking abilities',
      'Professional communication skills',
      'Discretion with confidential information',
    ],
    benefits: ['Competitive salary', 'Pension scheme', 'School holidays', 'Professional development', 'Supportive team environment'],
    postedDate: '2025-11-24',
  },
  {
    id: 'education-006',
    title: 'Secondary School Teacher - All Subjects',
    sector: 'education',
    sectorLabel: 'Chelmark Education',
    location: 'Various UK Locations',
    type: 'Full-time',
    description: 'Exciting opportunities for qualified Secondary School Teachers across all subject areas including English, Mathematics, Science, Humanities, Languages, Arts, and PE. Deliver engaging lessons to Key Stage 3 and 4 students, prepare students for GCSEs, and contribute to a vibrant school community. Multiple positions available nationwide.',
    requirements: [
      'Qualified Teacher Status (QTS)',
      'DBS clearance',
      'Subject specialism and strong subject knowledge',
      'Experience teaching secondary students',
      'Commitment to student achievement',
      'Excellent classroom management skills',
    ],
    benefits: ['Competitive salary (M1-UPS3 scale)', 'Pension scheme', 'Professional development and CPD', 'School holidays', 'Career progression opportunities'],
    postedDate: '2025-11-25',
  },
];

export default function JobListings() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const sectors = [
    { id: 'care', label: 'Chelmark Care' },
    { id: 'education', label: 'Chelmark Education' },
    { id: 'fm', label: 'Chelmark FM' },
    { id: 'security', label: 'Chelmark Security' },
    { id: 'hospitality', label: 'Chelmark Hospitality' },
  ];

  const jobTypes = [
    { id: 'full-time', label: 'Full-time' },
    { id: 'part-time', label: 'Part-time' },
    { id: 'temporary', label: 'Temporary' },
    { id: 'contract', label: 'Contract' },
  ];

  const toggleSector = (sectorId: string) => {
    setSelectedSectors(prev =>
      prev.includes(sectorId) ? prev.filter(s => s !== sectorId) : [...prev, sectorId]
    );
  };

  const toggleJobType = (typeId: string) => {
    setSelectedTypes(prev =>
      prev.includes(typeId) ? prev.filter(t => t !== typeId) : [...prev, typeId]
    );
  };

  const filteredJobs = useMemo(() => {
    return jobListings.filter(job => {
      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesSector = selectedSectors.length === 0 || selectedSectors.includes(job.sector);

      const matchesType =
        selectedTypes.length === 0 ||
        selectedTypes.some(type => job.type.toLowerCase().includes(type.replace('-', ' ')));

      return matchesSearch && matchesSector && matchesType;
    });
  }, [searchTerm, selectedSectors, selectedTypes]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSectors([]);
    setSelectedTypes([]);
  };

  const hasActiveFilters = searchTerm || selectedSectors.length > 0 || selectedTypes.length > 0;

  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title="Jobs & Vacancies | Care, Education, Security & FM Jobs UK"
        description="Browse current job vacancies at Chelmark Staffing across Care, Education, Facilities Management, Security, Hospitality and Technology sectors. Apply online today."
        canonical="/jobs"
        keywords="UK recruitment agency, staffing agency UK, Chelmark Staffing, care jobs UK, education jobs UK, security jobs UK, FM jobs UK, hospitality jobs UK, IT jobs UK, staffing vacancies UK, apply for jobs Chelmark Staffing"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Job Opportunities', url: '/jobs' },
        ]}
        faqs={[
          { question: 'What types of jobs does Chelmark Staffing offer?', answer: 'Chelmark Staffing offers roles across Care, Education, Facilities Management, Security, Hospitality, and Technology sectors, including full-time, part-time, temporary, and contract positions.' },
          { question: 'How do I apply for a job at Chelmark Staffing?', answer: 'You can browse current vacancies on our jobs page and apply directly online, or contact us at info@chelmark.co.uk or call 0121 269 0130 to speak with a consultant.' },
          { question: 'Does Chelmark Staffing offer temporary and permanent positions?', answer: 'Yes, Chelmark Staffing offers both temporary and permanent placements across all our specialist sectors.' },
        ]}
      />
      <Header />

      {/* Hero Section */}
      <section className="pt-40 pb-16 md:pt-48 md:pb-24 bg-gradient-to-br from-[#0A1F44] to-[#1A1A1A] text-white">
        <div className="container">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Job Opportunities</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Browse available positions across Care, Education, Facilities Management, Security, and Hospitality sectors.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search jobs by title, location, or keyword..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#C1121F]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <div className="bg-[#F2F3F5] p-6 rounded-sm sticky top-24">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-[#0A1F44] flex items-center gap-2">
                    <Filter size={20} />
                    Filters
                  </h3>
                  {hasActiveFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-sm text-[#C1121F] hover:underline font-semibold"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Sector Filter */}
                <div className="mb-8">
                  <h4 className="font-bold text-[#0A1F44] mb-4 text-sm">Sector</h4>
                  <div className="space-y-3">
                    {sectors.map(sector => (
                      <label key={sector.id} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedSectors.includes(sector.id)}
                          onChange={() => toggleSector(sector.id)}
                          className="w-4 h-4 rounded accent-[#C1121F]"
                        />
                        <span className="text-sm text-gray-700">{sector.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Job Type Filter */}
                <div className="border-t border-gray-300 pt-6">
                  <h4 className="font-bold text-[#0A1F44] mb-4 text-sm">Job Type</h4>
                  <div className="space-y-3">
                    {jobTypes.map(type => (
                      <label key={type.id} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedTypes.includes(type.id)}
                          onChange={() => toggleJobType(type.id)}
                          className="w-4 h-4 rounded accent-[#C1121F]"
                        />
                        <span className="text-sm text-gray-700">{type.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Active Filters Display */}
                {hasActiveFilters && (
                  <div className="border-t border-gray-300 pt-6 mt-6">
                    <p className="text-xs font-semibold text-gray-600 mb-3">Active Filters:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedSectors.map(sectorId => (
                        <div
                          key={sectorId}
                          className="inline-flex items-center gap-2 px-3 py-1 bg-[#0A1F44] text-white text-xs rounded-sm"
                        >
                          {sectors.find(s => s.id === sectorId)?.label}
                          <button
                            onClick={() => toggleSector(sectorId)}
                            className="hover:text-[#C1121F]"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                      {selectedTypes.map(typeId => (
                        <div
                          key={typeId}
                          className="inline-flex items-center gap-2 px-3 py-1 bg-[#C1121F] text-white text-xs rounded-sm"
                        >
                          {jobTypes.find(t => t.id === typeId)?.label}
                          <button
                            onClick={() => toggleJobType(typeId)}
                            className="hover:text-gray-200"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Close Filters Button (Mobile) */}
              <button
                onClick={() => setShowFilters(false)}
                className="lg:hidden mt-4 w-full py-2 bg-[#0A1F44] text-white font-semibold rounded-sm"
              >
                Close Filters
              </button>
            </div>

            {/* Job Listings */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-[#0A1F44]">
                    {filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Found
                  </h2>
                  {hasActiveFilters && (
                    <p className="text-sm text-gray-600 mt-1">Showing filtered results</p>
                  )}
                </div>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[#0A1F44] text-[#0A1F44] font-semibold rounded-sm"
                >
                  <Filter size={18} />
                  Filters
                </button>
              </div>

              {/* Job Cards */}
              {filteredJobs.length > 0 ? (
                <div className="space-y-6">
                  {filteredJobs.map(job => (
                    <div
                      key={job.id}
                      className="bg-white border border-gray-200 rounded-sm p-6 hover:shadow-premium transition-shadow duration-300 relative overflow-hidden group"
                    >
                      {/* Accent Bar */}
                      <div className="absolute left-0 top-0 w-1 h-full bg-[#C1121F] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Job Info */}
                        <div className="md:col-span-2">
                          <div className="flex items-start gap-3 mb-3">
                            <div className="inline-block px-3 py-1 bg-[#0A1F44] text-white text-xs font-semibold rounded-sm">
                              {job.sectorLabel.split(' ')[1]}
                            </div>
                            <div className="inline-block px-3 py-1 bg-[#F2F3F5] text-[#0A1F44] text-xs font-semibold rounded-sm">
                              {job.type}
                            </div>
                          </div>

                          <h3 className="text-xl font-bold text-[#0A1F44] mb-2">
                            {job.title}
                          </h3>

                          <p className="text-gray-600 mb-4 line-clamp-2">
                            {job.description}
                          </p>

                          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <MapPin size={16} className="text-[#C1121F]" />
                              {job.location}
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock size={16} className="text-[#C1121F]" />
                              Posted {new Date(job.postedDate).toLocaleDateString('en-GB', { year: 'numeric', month: 'short', day: 'numeric' })}
                            </div>
                          </div>
                        </div>

                        {/* CTA */}
                        <div className="md:col-span-1 flex flex-col justify-between">
                          <div></div>
                          <a
                            href={`/job/${job.id}`}
                            className="btn-secondary flex items-center justify-center gap-2 w-full"
                          >
                            View Details <ArrowRight size={16} />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <Briefcase size={48} className="mx-auto text-gray-300 mb-4" />
                  <h3 className="text-2xl font-bold text-[#0A1F44] mb-2">No Jobs Found</h3>
                  <p className="text-gray-600 mb-6">
                    Try adjusting your search or filter criteria to find more opportunities.
                  </p>
                  <button
                    onClick={clearFilters}
                    className="btn-primary"
                  >
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#F2F3F5]">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A1F44] mb-6">
            Don't See the Right Role?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            Contact us directly and let's discuss how we can help match you with the perfect opportunity.
          </p>
          <a href="/contact" className="btn-secondary inline-block">
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
