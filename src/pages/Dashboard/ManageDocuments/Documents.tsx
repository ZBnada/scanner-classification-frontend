import { useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../../components/ui/table";
import Badge from "../../../components/ui/badge/Badge";
import Button from "../../../components/ui/button/Button";

interface Document {
  id: number;
  name: string;
  type: "PDF" | "DOCX" | "XLSX" | "PPTX" | "IMAGE" | "OTHER";
  size: string;
  owner: {
    name: string;
    avatar: string;
    department: string;
  };
  uploadDate: string;
  lastModified: string;
  status: "Approved" | "Pending" | "Rejected" | "Archived";
  visibility: "Public" | "Private" | "Team";
  downloadCount: number;
}

const documentData: Document[] = [
  {
    id: 1,
    name: "Q4 Financial Report 2024",
    type: "PDF",
    size: "2.4 MB",
    owner: {
      name: "Sarah Johnson",
      avatar: "/images/user/user-17.jpg",
      department: "Finance",
    },
    uploadDate: "2024-01-15",
    lastModified: "2024-01-18",
    status: "Approved",
    visibility: "Public",
    downloadCount: 142,
  },
  {
    id: 2,
    name: "Project Proposal Template",
    type: "DOCX",
    size: "1.2 MB",
    owner: {
      name: "Mike Chen",
      avatar: "/images/user/user-18.jpg",
      department: "Management",
    },
    uploadDate: "2024-01-14",
    lastModified: "2024-01-14",
    status: "Pending",
    visibility: "Team",
    downloadCount: 87,
  },
  {
    id: 3,
    name: "Employee Handbook v3.0",
    type: "PDF",
    size: "3.1 MB",
    owner: {
      name: "Emma Davis",
      avatar: "/images/user/user-19.jpg",
      department: "HR",
    },
    uploadDate: "2024-01-12",
    lastModified: "2024-01-17",
    status: "Approved",
    visibility: "Public",
    downloadCount: 256,
  },
  {
    id: 4,
    name: "Marketing Analytics Q1",
    type: "XLSX",
    size: "4.7 MB",
    owner: {
      name: "Alex Rodriguez",
      avatar: "/images/user/user-20.jpg",
      department: "Marketing",
    },
    uploadDate: "2024-01-10",
    lastModified: "2024-01-16",
    status: "Rejected",
    visibility: "Private",
    downloadCount: 34,
  },
  {
    id: 5,
    name: "Company Presentation Deck",
    type: "PPTX",
    size: "5.8 MB",
    owner: {
      name: "Lisa Wang",
      avatar: "/images/user/user-21.jpg",
      department: "Sales",
    },
    uploadDate: "2024-01-08",
    lastModified: "2024-01-15",
    status: "Approved",
    visibility: "Public",
    downloadCount: 198,
  },
  {
    id: 6,
    name: "Infrastructure Diagram",
    type: "IMAGE",
    size: "1.8 MB",
    owner: {
      name: "Tom Wilson",
      avatar: "/images/user/user-22.jpg",
      department: "IT",
    },
    uploadDate: "2024-01-05",
    lastModified: "2024-01-05",
    status: "Archived",
    visibility: "Team",
    downloadCount: 76,
  },
];

interface Filters {
  status: string;
  type: string;
  visibility: string;
  department: string;
  search: string;
}

export default function DocumentManagementTable() {
  const [filters, setFilters] = useState<Filters>({
    status: "",
    type: "",
    visibility: "",
    department: "",
    search: "",
  });

  const [showFilters, setShowFilters] = useState(false);

  // Filtrer les documents
  const filteredDocuments = useMemo(() => {
    return documentData.filter((doc) => {
      const matchesSearch = filters.search
        ? doc.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          doc.owner.name.toLowerCase().includes(filters.search.toLowerCase())
        : true;

      const matchesStatus = filters.status ? doc.status === filters.status : true;
      const matchesType = filters.type ? doc.type === filters.type : true;
      const matchesVisibility = filters.visibility ? doc.visibility === filters.visibility : true;
      const matchesDepartment = filters.department ? doc.owner.department === filters.department : true;

      return matchesSearch && matchesStatus && matchesType && matchesVisibility && matchesDepartment;
    });
  }, [filters]);

  const handleDownload = (documentId: number) => {
    console.log("Download document:", documentId);
  };

  const handleEdit = (documentId: number) => {
    console.log("Edit document:", documentId);
  };

  const handleDelete = (documentId: number) => {
    console.log("Delete document:", documentId);
  };

  const handlePreview = (documentId: number) => {
    console.log("Preview document:", documentId);
  };

  const handleShare = (documentId: number) => {
    console.log("Share document:", documentId);
  };

  const handleApprove = (documentId: number) => {
    console.log("Approve document:", documentId);
  };

  const handleReject = (documentId: number) => {
    console.log("Reject document:", documentId);
  };

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      status: "",
      type: "",
      visibility: "",
      department: "",
      search: "",
    });
  };

  const getFileIcon = (type: Document["type"]) => {
    const icons = {
      PDF: "📊",
      DOCX: "📝",
      XLSX: "📈",
      PPTX: "📊",
      IMAGE: "🖼️",
      OTHER: "📎"
    };
    return icons[type];
  };

  const getStatusColor = (status: Document["status"]): "success" | "warning" | "error" | undefined => {
    const colors: Record<Document["status"], "success" | "warning" | "error" | undefined> = {
      Approved: "success",
      Pending: "warning",
      Rejected: "error",
      Archived: undefined
    };
    return colors[status];
  };

  const getVisibilityColor = (visibility: Document["visibility"]): "success" | "error" | "warning" => {
    const colors = {
      Public: "success" as const,
      Private: "error" as const,
      Team: "warning" as const
    };
    return colors[visibility];
  };

  // Options uniques pour les filtres
  const statusOptions = [...new Set(documentData.map(doc => doc.status))];
  const typeOptions = [...new Set(documentData.map(doc => doc.type))];
  const visibilityOptions = [...new Set(documentData.map(doc => doc.visibility))];
  const departmentOptions = [...new Set(documentData.map(doc => doc.owner.department))];

  const hasActiveFilters = Object.values(filters).some(value => value !== "");

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-white/[0.05] dark:bg-gray-900">
      {/* Header */}
      <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Document Management
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage and organize all company documents
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filter
            {hasActiveFilters && (
              <span className="flex items-center justify-center w-5 h-5 text-xs bg-blue-600 text-white rounded-full">
                {Object.values(filters).filter(v => v !== "").length}
              </span>
            )}
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export
          </Button>
          
          <Button
            size="sm"
            variant="primary"
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Upload Document
          </Button>
        </div>
      </div>

      {/* Filtres */}
      {showFilters && (
        <div className="px-6 pb-6 border-b border-gray-100 dark:border-gray-800">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {/* Recherche */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Search documents..."
                value={filters.search}
                onChange={(e) => handleFilterChange("search", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>

            {/* Statut */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange("status", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              >
                <option value="">All Status</option>
                {statusOptions.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type
              </label>
              <select
                value={filters.type}
                onChange={(e) => handleFilterChange("type", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              >
                <option value="">All Types</option>
                {typeOptions.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Visibilité */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Visibility
              </label>
              <select
                value={filters.visibility}
                onChange={(e) => handleFilterChange("visibility", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              >
                <option value="">All Visibility</option>
                {visibilityOptions.map(visibility => (
                  <option key={visibility} value={visibility}>{visibility}</option>
                ))}
              </select>
            </div>

            {/* Département */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Department
              </label>
              <select
                value={filters.department}
                onChange={(e) => handleFilterChange("department", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              >
                <option value="">All Departments</option>
                {departmentOptions.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Actions des filtres */}
          {hasActiveFilters && (
            <div className="flex justify-end mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4 px-6 pb-6 sm:grid-cols-4">
        <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{documentData.length}</div>
          <div className="text-sm text-blue-600 dark:text-blue-400">Total Documents</div>
        </div>
        <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {documentData.filter(d => d.status === "Approved").length}
          </div>
          <div className="text-sm text-green-600 dark:text-green-400">Approved</div>
        </div>
        <div className="p-4 rounded-lg bg-orange-50 dark:bg-orange-900/20">
          <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">
            {documentData.filter(d => d.status === "Pending").length}
          </div>
          <div className="text-sm text-orange-600 dark:text-orange-400">Pending</div>
        </div>
        <div className="p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {filteredDocuments.length}
          </div>
          <div className="text-sm text-purple-600 dark:text-purple-400">Filtered</div>
        </div>
      </div>

      <div className="max-w-full overflow-x-auto">
        <Table>
          {/* Table Header */}
          <TableHeader className="border-t border-gray-100 dark:border-gray-800">
            <TableRow className="bg-gray-50 dark:bg-gray-800/50">
              <TableCell isHeader className="px-6 py-4 font-semibold text-gray-900 text-start dark:text-white">
                Document
              </TableCell>
              <TableCell isHeader className="px-4 py-4 font-semibold text-gray-900 text-start dark:text-white">
                Owner
              </TableCell>
              <TableCell isHeader className="px-4 py-4 font-semibold text-gray-900 text-start dark:text-white">
                Size
              </TableCell>
              <TableCell isHeader className="px-4 py-4 font-semibold text-gray-900 text-start dark:text-white">
                Modified
              </TableCell>
              <TableCell isHeader className="px-4 py-4 font-semibold text-gray-900 text-start dark:text-white">
                Status
              </TableCell>
              <TableCell isHeader className="px-4 py-4 font-semibold text-gray-900 text-start dark:text-white">
                Visibility
              </TableCell>
              <TableCell isHeader className="px-4 py-4 font-semibold text-gray-900 text-start dark:text-white">
                Downloads
              </TableCell>
              <TableCell isHeader className="px-6 py-4 font-semibold text-gray-900 text-start dark:text-white">
                Actions
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-gray-800">
            {filteredDocuments.length === 0 ? (
              <TableRow>
                <td className="px-6 py-8 text-center" colSpan={8}>
                  <div className="flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
                    <svg className="w-12 h-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-lg font-medium">No documents found</p>
                    <p className="mt-1">Try adjusting your filters or search terms</p>
                    {hasActiveFilters && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={clearFilters}
                        className="mt-4"
                      >
                        Clear All Filters
                      </Button>
                    )}
                  </div>
                </td>
              </TableRow>
            ) : (
              filteredDocuments.map((document) => (
                <TableRow key={document.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                  {/* Document Info */}
                  <TableCell className="px-6 py-4 text-start">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                        <span className="text-lg">{getFileIcon(document.type)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-gray-900 truncate text-theme-sm dark:text-white">
                            {document.name}
                          </span>
                          <Badge size="sm" variant="light">
                            {document.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-gray-500 text-theme-xs dark:text-gray-400">
                          <span>Uploaded {new Date(document.uploadDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  {/* Owner */}
                  <TableCell className="px-4 py-4 text-start">
                    <div className="flex items-center gap-2">
                      <img
                        src={document.owner.avatar}
                        alt={document.owner.name}
                        className="w-6 h-6 rounded-full"
                      />
                      <div>
                        <div className="font-medium text-gray-900 text-theme-sm dark:text-white">
                          {document.owner.name}
                        </div>
                        <div className="text-gray-500 text-theme-xs dark:text-gray-400">
                          {document.owner.department}
                        </div>
                      </div>
                    </div>
                  </TableCell>

                  {/* Size */}
                  <TableCell className="px-4 py-4 text-gray-500 text-theme-sm dark:text-gray-400">
                    {document.size}
                  </TableCell>

                  {/* Last Modified */}
                  <TableCell className="px-4 py-4 text-gray-500 text-theme-sm dark:text-gray-400">
                    {new Date(document.lastModified).toLocaleDateString()}
                  </TableCell>

                  {/* Status */}
                  <TableCell className="px-4 py-4">
                    <Badge size="sm" color={getStatusColor(document.status)}>
                      {document.status}
                    </Badge>
                  </TableCell>

                  {/* Visibility */}
                  <TableCell className="px-4 py-4">
                    <Badge size="sm" color={getVisibilityColor(document.visibility)}>
                      {document.visibility}
                    </Badge>
                  </TableCell>

                  {/* Downloads */}
                  <TableCell className="px-4 py-4">
                    <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      <span className="text-theme-sm font-medium">{document.downloadCount}</span>
                    </div>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      {/* Preview */}
                      <button
                        onClick={() => handlePreview(document.id)}
                        className="p-2 text-gray-400 transition-colors rounded-lg hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        title="Preview"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>

                      {/* Download */}
                      <button
                        onClick={() => handleDownload(document.id)}
                        className="p-2 text-gray-400 transition-colors rounded-lg hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
                        title="Download"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                      </button>

                      {/* Share */}
                      <button
                        onClick={() => handleShare(document.id)}
                        className="p-2 text-gray-400 transition-colors rounded-lg hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20"
                        title="Share"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                      </button>

                      {/* Approve/Reject for pending documents */}
                      {document.status === "Pending" && (
                        <>
                          <button
                            onClick={() => handleApprove(document.id)}
                            className="p-2 text-gray-400 transition-colors rounded-lg hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
                            title="Approve"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleReject(document.id)}
                            className="p-2 text-gray-400 transition-colors rounded-lg hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                            title="Reject"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </>
                      )}

                      {/* Edit */}
                      <button
                        onClick={() => handleEdit(document.id)}
                        className="p-2 text-gray-400 transition-colors rounded-lg hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                        title="Edit"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => handleDelete(document.id)}
                        className="p-2 text-gray-400 transition-colors rounded-lg hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                        title="Delete"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Footer */}
      <div className="flex flex-col items-center justify-between gap-4 p-6 border-t border-gray-100 sm:flex-row dark:border-gray-800">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Showing <span className="font-semibold">{filteredDocuments.length}</span> of <span className="font-semibold">{documentData.length}</span> documents
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="primary" size="sm">
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}