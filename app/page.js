'use client';

import { useState, useEffect, useMemo } from 'react';
import CompanyTable from './components/CompanyTable';
import CompanyCard from './components/CompanyCard';
import FilterPanel from './components/FilterPanel';
import Pagination from './components/Pagination';
import ViewToggle from './components/ViewToggle';

export default function Home() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState('table');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [filters, setFilters] = useState({
    search: '',
    industry: '',
    location: '',
    employeeRange: '',
  });
  const [sortConfig, setSortConfig] = useState({
    key: 'name',
    direction: 'asc',
  });

  useEffect(() => {
    fetchCompanies();
  }, []);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/companies');
      const result = await response.json();
      
      if (result.success) {
        setCompanies(result.data);
      } else {
        setError(result.error);
      }
    } catch (err) {
      setError('Failed to load companies. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const industries = useMemo(() => {
    const uniqueIndustries = [...new Set(companies.map(c => c.industry))];
    return uniqueIndustries.sort();
  }, [companies]);

  const locations = useMemo(() => {
    const uniqueLocations = [...new Set(companies.map(c => c.location))];
    return uniqueLocations.sort();
  }, [companies]);

  const filteredCompanies = useMemo(() => {
    let filtered = [...companies];

    if (filters.search) {
      filtered = filtered.filter(company =>
        company.name.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.industry) {
      filtered = filtered.filter(company => company.industry === filters.industry);
    }

    if (filters.location) {
      filtered = filtered.filter(company => company.location === filters.location);
    }

    if (filters.employeeRange) {
      const [min, max] = filters.employeeRange.split('-').map(Number);
      filtered = filtered.filter(company => {
        if (max) {
          return company.employees >= min && company.employees <= max;
        }
        return company.employees >= min;
      });
    }

    return filtered;
  }, [companies, filters]);

  const sortedCompanies = useMemo(() => {
    const sorted = [...filteredCompanies];
    
    sorted.sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (typeof aValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      return sortConfig.direction === 'asc'
        ? aValue - bValue
        : bValue - aValue;
    });

    return sorted;
  }, [filteredCompanies, sortConfig]);

  const paginatedCompanies = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    return sortedCompanies.slice(startIndex, endIndex);
  }, [sortedCompanies, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(sortedCompanies.length / itemsPerPage);

  const handleFilterChange = (key, value) => {
    if (key === 'reset') {
      setFilters({
        search: '',
        industry: '',
        location: '',
        employeeRange: '',
      });
    } else {
      setFilters(prev => ({ ...prev, [key]: value }));
    }
    setCurrentPage(1);
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading companies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
          <div className="text-red-600 text-5xl mb-4 text-center">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Error</h2>
          <p className="text-gray-600 text-center mb-4">{error}</p>
          <button
            onClick={fetchCompanies}
            className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Company Directory</h1>
          <p className="text-gray-600">Browse and filter through {companies.length} companies</p>
        </div>

        <FilterPanel
          filters={filters}
          onFilterChange={handleFilterChange}
          industries={industries}
          locations={locations}
        />

        <div className="flex justify-between items-center mb-6">
          <div className="text-sm text-gray-600">
            Showing {sortedCompanies.length} {sortedCompanies.length === 1 ? 'company' : 'companies'}
          </div>
          <ViewToggle view={view} onViewChange={setView} />
        </div>

        {view === 'table' ? (
          <CompanyTable
            companies={paginatedCompanies}
            sortConfig={sortConfig}
            onSort={handleSort}
          />
        ) : (
          <CompanyCard companies={paginatedCompanies} />
        )}

        {sortedCompanies.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={handleItemsPerPageChange}
            totalItems={sortedCompanies.length}
          />
        )}
      </div>
    </div>
  );
}
