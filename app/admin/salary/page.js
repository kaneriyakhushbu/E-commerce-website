'use client'

import { useAdmin } from '@/lib/admin-context'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { DollarSign, Plus, Edit, Trash2, Search } from 'lucide-react'

export default function SalaryManagement() {
  const { admin } = useAdmin()
  const router = useRouter()
  const [salaries, setSalaries] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editingSalary, setEditingSalary] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [form, setForm] = useState({
    employeeName: '',
    position: '',
    baseSalary: '',
    allowances: '',
    deductions: '',
    month: '',
    year: new Date().getFullYear()
  })

  useEffect(() => {
    if (!admin) router.push('/admin/login')
    loadSalaries()
  }, [admin, router])

  const loadSalaries = () => {
    const savedSalaries = localStorage.getItem('salaries')
    if (savedSalaries) {
      setSalaries(JSON.parse(savedSalaries))
    }
  }

  const saveSalaries = (newSalaries) => {
    localStorage.setItem('salaries', JSON.stringify(newSalaries))
    setSalaries(newSalaries)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const netSalary = parseFloat(form.baseSalary) + parseFloat(form.allowances || 0) - parseFloat(form.deductions || 0)
    
    const salaryData = {
      ...form,
      id: editingSalary ? editingSalary.id : Date.now(),
      netSalary,
      createdAt: editingSalary ? editingSalary.createdAt : new Date().toISOString()
    }

    let newSalaries
    if (editingSalary) {
      newSalaries = salaries.map(s => s.id === editingSalary.id ? salaryData : s)
    } else {
      newSalaries = [...salaries, salaryData]
    }

    saveSalaries(newSalaries)
    resetForm()
    alert(editingSalary ? 'Salary updated successfully!' : 'Salary added successfully!')
  }

  const resetForm = () => {
    setForm({
      employeeName: '',
      position: '',
      baseSalary: '',
      allowances: '',
      deductions: '',
      month: '',
      year: new Date().getFullYear()
    })
    setShowForm(false)
    setEditingSalary(null)
  }

  const handleEdit = (salary) => {
    setForm(salary)
    setEditingSalary(salary)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this salary record?')) {
      const newSalaries = salaries.filter(s => s.id !== id)
      saveSalaries(newSalaries)
    }
  }

  const filteredSalaries = salaries.filter(salary =>
    salary.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    salary.position.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (!admin) return null

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <Link href="/admin/dashboard" className="text-blue-600 hover:underline">← Back to Dashboard</Link>
          <h1 className="text-2xl font-bold mt-2">Salary Management</h1>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Employees</p>
                <p className="text-2xl font-bold">{salaries.length}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Salary</p>
                <p className="text-2xl font-bold">₹{salaries.reduce((sum, s) => sum + s.netSalary, 0).toLocaleString()}</p>
              </div>
              <DollarSign className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Salary</p>
                <p className="text-2xl font-bold">₹{salaries.length ? Math.round(salaries.reduce((sum, s) => sum + s.netSalary, 0) / salaries.length).toLocaleString() : 0}</p>
              </div>
              <DollarSign className="w-8 h-8 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg"
              />
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Salary
            </button>
          </div>
        </div>

        {/* Add/Edit Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">{editingSalary ? 'Edit Salary' : 'Add New Salary'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Employee Name *</label>
                  <input
                    type="text"
                    value={form.employeeName}
                    onChange={(e) => setForm({...form, employeeName: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Position *</label>
                  <input
                    type="text"
                    value={form.position}
                    onChange={(e) => setForm({...form, position: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Base Salary (₹) *</label>
                  <input
                    type="number"
                    value={form.baseSalary}
                    onChange={(e) => setForm({...form, baseSalary: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    min="0"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Allowances (₹)</label>
                  <input
                    type="number"
                    value={form.allowances}
                    onChange={(e) => setForm({...form, allowances: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Deductions (₹)</label>
                  <input
                    type="number"
                    value={form.deductions}
                    onChange={(e) => setForm({...form, deductions: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    min="0"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Month *</label>
                  <select
                    value={form.month}
                    onChange={(e) => setForm({...form, month: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    required
                  >
                    <option value="">Select Month</option>
                    {['January', 'February', 'March', 'April', 'May', 'June', 
                      'July', 'August', 'September', 'October', 'November', 'December'].map(month => (
                      <option key={month} value={month}>{month}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Year *</label>
                  <input
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm({...form, year: e.target.value})}
                    className="w-full p-3 border rounded-lg"
                    min="2020"
                    max="2030"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  {editingSalary ? 'Update Salary' : 'Add Salary'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Salary List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-bold">Salary Records ({filteredSalaries.length})</h2>
          </div>
          
          {filteredSalaries.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <DollarSign className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No salary records found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Employee</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Position</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Base Salary</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Allowances</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Deductions</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Net Salary</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Period</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredSalaries.map((salary) => (
                    <tr key={salary.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap font-medium">{salary.employeeName}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">{salary.position}</td>
                      <td className="px-6 py-4 whitespace-nowrap">₹{parseFloat(salary.baseSalary).toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">₹{parseFloat(salary.allowances || 0).toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">₹{parseFloat(salary.deductions || 0).toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap font-bold text-green-600">₹{salary.netSalary.toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{salary.month} {salary.year}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(salary)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(salary.id)}
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}