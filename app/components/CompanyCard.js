'use client';

export default function CompanyCard({ companies }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {companies.map((company) => (
        <div
          key={company.id}
          className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
            <h3 className="text-lg font-semibold text-white truncate">{company.name}</h3>
            <p className="text-blue-100 text-sm mt-1">{company.location}</p>
          </div>
          <div className="p-6">
            <div className="mb-4">
              <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                {company.industry}
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Founded:</span>
                <span className="text-sm font-medium text-gray-900">{company.founded}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Employees:</span>
                <span className="text-sm font-medium text-gray-900">{formatNumber(company.employees)}</span>
              </div>
              <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                <span className="text-sm text-gray-600">Revenue:</span>
                <span className="text-sm font-semibold text-green-600">{formatCurrency(company.revenue)}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
      {companies.length === 0 && (
        <div className="col-span-full text-center py-12 text-gray-500">
          No companies found matching your criteria.
        </div>
      )}
    </div>
  );
}
