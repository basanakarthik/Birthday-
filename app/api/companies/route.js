import { NextResponse } from 'next/server';

const companies = [
  { id: 1, name: 'TechCorp Solutions', location: 'San Francisco, CA', industry: 'Technology', founded: 2015, employees: 250, revenue: 45000000 },
  { id: 2, name: 'Global Finance Group', location: 'New York, NY', industry: 'Finance', founded: 2008, employees: 1200, revenue: 320000000 },
  { id: 3, name: 'HealthPlus Medical', location: 'Boston, MA', industry: 'Healthcare', founded: 2012, employees: 450, revenue: 78000000 },
  { id: 4, name: 'EcoEnergy Systems', location: 'Austin, TX', industry: 'Energy', founded: 2018, employees: 180, revenue: 32000000 },
  { id: 5, name: 'RetailMax Inc', location: 'Chicago, IL', industry: 'Retail', founded: 2005, employees: 3500, revenue: 890000000 },
  { id: 6, name: 'CloudNet Services', location: 'Seattle, WA', industry: 'Technology', founded: 2016, employees: 320, revenue: 56000000 },
  { id: 7, name: 'AutoDrive Motors', location: 'Detroit, MI', industry: 'Automotive', founded: 2010, employees: 2100, revenue: 450000000 },
  { id: 8, name: 'FoodFresh Logistics', location: 'Atlanta, GA', industry: 'Logistics', founded: 2014, employees: 680, revenue: 95000000 },
  { id: 9, name: 'EduTech Academy', location: 'Los Angeles, CA', industry: 'Education', founded: 2017, employees: 150, revenue: 18000000 },
  { id: 10, name: 'MediaStream Studios', location: 'Los Angeles, CA', industry: 'Media', founded: 2013, employees: 420, revenue: 67000000 },
  { id: 11, name: 'BioPharm Research', location: 'San Diego, CA', industry: 'Healthcare', founded: 2009, employees: 890, revenue: 210000000 },
  { id: 12, name: 'FinTech Innovations', location: 'New York, NY', industry: 'Finance', founded: 2019, employees: 95, revenue: 12000000 },
  { id: 13, name: 'GreenBuild Construction', location: 'Denver, CO', industry: 'Construction', founded: 2011, employees: 540, revenue: 85000000 },
  { id: 14, name: 'DataAnalytics Pro', location: 'San Francisco, CA', industry: 'Technology', founded: 2020, employees: 75, revenue: 8500000 },
  { id: 15, name: 'Fashion Forward Brands', location: 'Miami, FL', industry: 'Retail', founded: 2015, employees: 280, revenue: 42000000 },
  { id: 16, name: 'AeroSpace Dynamics', location: 'Houston, TX', industry: 'Aerospace', founded: 2007, employees: 1500, revenue: 380000000 },
  { id: 17, name: 'CyberSecure Systems', location: 'Washington, DC', industry: 'Technology', founded: 2016, employees: 210, revenue: 35000000 },
  { id: 18, name: 'Hospitality Suites', location: 'Las Vegas, NV', industry: 'Hospitality', founded: 2012, employees: 950, revenue: 125000000 },
  { id: 19, name: 'AgriTech Farms', location: 'Des Moines, IA', industry: 'Agriculture', founded: 2014, employees: 340, revenue: 48000000 },
  { id: 20, name: 'Quantum Computing Labs', location: 'Cambridge, MA', industry: 'Technology', founded: 2021, employees: 45, revenue: 5200000 },
  { id: 21, name: 'Insurance Direct', location: 'Hartford, CT', industry: 'Finance', founded: 2006, employees: 780, revenue: 156000000 },
  { id: 22, name: 'SportGear Manufacturing', location: 'Portland, OR', industry: 'Manufacturing', founded: 2013, employees: 620, revenue: 92000000 },
  { id: 23, name: 'TravelEase Booking', location: 'Orlando, FL', industry: 'Travel', founded: 2017, employees: 190, revenue: 28000000 },
  { id: 24, name: 'RoboTech Industries', location: 'Pittsburgh, PA', industry: 'Manufacturing', founded: 2015, employees: 410, revenue: 71000000 },
  { id: 25, name: 'Solar Solutions Inc', location: 'Phoenix, AZ', industry: 'Energy', founded: 2016, employees: 230, revenue: 39000000 },
  { id: 26, name: 'Pharma Global', location: 'Philadelphia, PA', industry: 'Healthcare', founded: 2008, employees: 1100, revenue: 290000000 },
  { id: 27, name: 'Digital Marketing Hub', location: 'Austin, TX', industry: 'Marketing', founded: 2018, employees: 125, revenue: 16000000 },
  { id: 28, name: 'Logistics Express', location: 'Memphis, TN', industry: 'Logistics', founded: 2010, employees: 1800, revenue: 340000000 },
  { id: 29, name: 'Gaming Studios Pro', location: 'San Francisco, CA', industry: 'Media', founded: 2019, employees: 160, revenue: 24000000 },
  { id: 30, name: 'Real Estate Ventures', location: 'Miami, FL', industry: 'Real Estate', founded: 2011, employees: 290, revenue: 58000000 },
  { id: 31, name: 'AI Research Institute', location: 'Seattle, WA', industry: 'Technology', founded: 2020, employees: 88, revenue: 9800000 },
  { id: 32, name: 'Textile Mills Corp', location: 'Charlotte, NC', industry: 'Manufacturing', founded: 2009, employees: 720, revenue: 110000000 },
  { id: 33, name: 'Coffee Chain International', location: 'Seattle, WA', industry: 'Retail', founded: 2007, employees: 4200, revenue: 980000000 },
  { id: 34, name: 'Telecom Networks', location: 'Dallas, TX', industry: 'Telecommunications', founded: 2012, employees: 1600, revenue: 420000000 },
  { id: 35, name: 'Pet Care Solutions', location: 'Nashville, TN', industry: 'Retail', founded: 2016, employees: 340, revenue: 52000000 },
  { id: 36, name: 'Blockchain Ventures', location: 'San Francisco, CA', industry: 'Technology', founded: 2021, employees: 62, revenue: 7100000 },
  { id: 37, name: 'Architecture Design Studio', location: 'Chicago, IL', industry: 'Construction', founded: 2013, employees: 180, revenue: 31000000 },
  { id: 38, name: 'Fitness Chain Gyms', location: 'Los Angeles, CA', industry: 'Hospitality', founded: 2014, employees: 890, revenue: 135000000 },
  { id: 39, name: 'Chemical Industries Ltd', location: 'Houston, TX', industry: 'Manufacturing', founded: 2008, employees: 950, revenue: 198000000 },
  { id: 40, name: 'Music Streaming Platform', location: 'New York, NY', industry: 'Media', founded: 2015, employees: 520, revenue: 89000000 },
  { id: 41, name: 'Dental Care Network', location: 'Phoenix, AZ', industry: 'Healthcare', founded: 2017, employees: 380, revenue: 64000000 },
  { id: 42, name: 'Investment Banking Corp', location: 'New York, NY', industry: 'Finance', founded: 2005, employees: 2400, revenue: 780000000 },
  { id: 43, name: 'Organic Foods Market', location: 'Portland, OR', industry: 'Retail', founded: 2012, employees: 560, revenue: 87000000 },
  { id: 44, name: 'Drone Technology Inc', location: 'San Jose, CA', industry: 'Technology', founded: 2018, employees: 145, revenue: 21000000 },
  { id: 45, name: 'Water Treatment Systems', location: 'Milwaukee, WI', industry: 'Energy', founded: 2011, employees: 420, revenue: 69000000 },
  { id: 46, name: 'Legal Services Group', location: 'Washington, DC', industry: 'Professional Services', founded: 2009, employees: 310, revenue: 54000000 },
  { id: 47, name: 'Event Management Pro', location: 'Las Vegas, NV', industry: 'Hospitality', founded: 2016, employees: 220, revenue: 36000000 },
  { id: 48, name: 'Semiconductor Manufacturing', location: 'San Jose, CA', industry: 'Manufacturing', founded: 2010, employees: 1300, revenue: 410000000 },
  { id: 49, name: 'Cloud Storage Solutions', location: 'Seattle, WA', industry: 'Technology', founded: 2017, employees: 270, revenue: 47000000 },
  { id: 50, name: 'Luxury Hotels Group', location: 'Miami, FL', industry: 'Hospitality', founded: 2008, employees: 2100, revenue: 520000000 },
  { id: 51, name: 'Renewable Energy Corp', location: 'Austin, TX', industry: 'Energy', founded: 2019, employees: 195, revenue: 29000000 },
  { id: 52, name: 'E-Commerce Platform', location: 'San Francisco, CA', industry: 'Technology', founded: 2014, employees: 680, revenue: 145000000 },
  { id: 53, name: 'Consulting Partners LLC', location: 'Boston, MA', industry: 'Professional Services', founded: 2011, employees: 450, revenue: 76000000 },
  { id: 54, name: 'Mobile App Development', location: 'Austin, TX', industry: 'Technology', founded: 2020, employees: 98, revenue: 11500000 },
  { id: 55, name: 'Furniture Design Co', location: 'Grand Rapids, MI', industry: 'Manufacturing', founded: 2013, employees: 380, revenue: 59000000 },
];

export async function GET(request) {
  try {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return NextResponse.json({
      success: true,
      data: companies,
      total: companies.length
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch companies' },
      { status: 500 }
    );
  }
}
