import React, { useState } from 'react';
import { DataSource } from '../../types';
import { UploadCloudIcon, SpinnerIcon, CheckCircleIcon, Trash2Icon } from '../../components/Icons';

function formatBytes(bytes: number, decimals = 2) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}

export default function DataSourcesPage() {
  const [documents, setDocuments] = useState<DataSource[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;

    setIsUploading(true);
    const newDoc: DataSource = {
      id: `doc-${Date.now()}`,
      name: selectedFile.name,
      size: formatBytes(selectedFile.size),
      status: 'processing',
    };
    setDocuments(prev => [newDoc, ...prev]);
    setSelectedFile(null);

    // Simulate upload and processing time
    setTimeout(() => {
      setDocuments(prev =>
        prev.map(doc =>
          doc.id === newDoc.id ? { ...doc, status: 'ready' } : doc
        )
      );
      setIsUploading(false);
    }, 2000 + Math.random() * 2000);
  };
  
  const handleDelete = (docId: string) => {
      setDocuments(prev => prev.filter(doc => doc.id !== docId));
  }

  const StatusBadge: React.FC<{ status: DataSource['status'] }> = ({ status }) => {
    switch (status) {
      case 'processing':
        return <span className="flex items-center gap-2 text-xs font-medium text-yellow-600 dark:text-yellow-400"><SpinnerIcon /> Processing...</span>;
      case 'ready':
        return <span className="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400"><CheckCircleIcon /> Ready</span>;
      case 'error':
        return <span className="text-xs font-medium text-red-600 dark:text-red-400">Error</span>;
      default:
        return null;
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Manage Data Sources</h2>
      <p className="text-slate-600 dark:text-slate-400 mb-6">Upload your theological documents, papers, and commentaries in PDF format. These will be processed and used to fine-tune the AI model.</p>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md mb-8">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <label htmlFor="file-upload" className="flex-1 w-full cursor-pointer">
            <div className="flex items-center justify-center p-4 border-2 border-dashed border-stone-300 dark:border-slate-600 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-stone-50 dark:hover:bg-slate-700 hover:border-blue-500 transition-colors">
              <UploadCloudIcon className="w-6 h-6 mr-3"/>
              <span>{selectedFile ? selectedFile.name : 'Choose a PDF file...'}</span>
            </div>
            <input id="file-upload" type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
          </label>
          <button
            onClick={handleUpload}
            disabled={!selectedFile || isUploading}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-blue-400 dark:disabled:bg-blue-800 disabled:cursor-not-allowed transition-colors shadow"
          >
            {isUploading ? 'Uploading...' : 'Upload Document'}
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-200">Uploaded Documents</h3>
          <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                  <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-stone-50 dark:bg-slate-700">
                      <tr>
                          <th scope="col" className="px-6 py-3">File Name</th>
                          <th scope="col" className="px-6 py-3">Size</th>
                          <th scope="col" className="px-6 py-3">Status</th>
                          <th scope="col" className="px-6 py-3">Action</th>
                      </tr>
                  </thead>
                  <tbody>
                      {documents.length === 0 ? (
                          <tr className="border-b border-stone-200 dark:border-slate-700"><td colSpan={4} className="px-6 py-4 text-center text-slate-500">No documents uploaded yet.</td></tr>
                      ) : (
                          documents.map(doc => (
                              <tr key={doc.id} className="border-b border-stone-200 dark:border-slate-700">
                                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{doc.name}</td>
                                  <td className="px-6 py-4">{doc.size}</td>
                                  <td className="px-6 py-4"><StatusBadge status={doc.status} /></td>
                                  <td className="px-6 py-4">
                                      <button onClick={() => handleDelete(doc.id)} className="text-red-500 hover:text-red-700" aria-label="Delete document">
                                          <Trash2Icon className="w-5 h-5"/>
                                      </button>
                                  </td>
                              </tr>
                          ))
                      )}
                  </tbody>
              </table>
          </div>
      </div>
    </div>
  );
}