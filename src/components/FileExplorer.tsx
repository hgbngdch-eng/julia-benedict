import React, { useState, useEffect, useCallback } from 'react';
import { Socket } from 'socket.io-client';
import { 
  Folder, 
  File, 
  ChevronLeft, 
  Upload, 
  Trash2, 
  Plus, 
  RefreshCw, 
  HardDrive,
  MoreVertical,
  Download,
  FolderPlus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FileItem {
  filename: string;
  longname: string;
  attrs: {
    mode: number;
    uid: number;
    gid: number;
    size: number;
    atime: number;
    mtime: number;
  };
}

interface FileExplorerProps {
  socket: Socket | null;
  isConnected: boolean;
}

export const FileExplorer: React.FC<FileExplorerProps> = ({ socket, isConnected }) => {
  const [currentPath, setCurrentPath] = useState('/');
  const [files, setFiles] = useState<FileItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showNewFolderModal, setShowNewFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  const fetchFiles = useCallback((path: string) => {
    if (!socket || !isConnected) return;
    setLoading(true);
    setError(null);
    socket.emit('sftp:list', path);
  }, [socket, isConnected]);

  useEffect(() => {
    if (!socket) return;

    const handleList = (data: { path: string, files: FileItem[] }) => {
      setFiles(data.files.filter(f => f.filename !== '.' && f.filename !== '..'));
      setCurrentPath(data.path);
      setLoading(false);
    };

    const handleError = (msg: string) => {
      setError(msg);
      setLoading(false);
    };

    const handleSuccess = (msg: string) => {
      console.log('SFTP Success:', msg);
      fetchFiles(currentPath);
    };

    socket.on('sftp:list', handleList);
    socket.on('sftp:error', handleError);
    socket.on('sftp:success', handleSuccess);

    return () => {
      socket.off('sftp:list', handleList);
      socket.off('sftp:error', handleError);
      socket.off('sftp:success', handleSuccess);
    };
  }, [socket, currentPath, fetchFiles]);

  useEffect(() => {
    if (isConnected) {
      fetchFiles('/');
    }
  }, [isConnected, fetchFiles]);

  const navigateTo = (filename: string) => {
    const newPath = currentPath === '/' ? `/${filename}` : `${currentPath}/${filename}`;
    fetchFiles(newPath);
  };

  const goBack = () => {
    if (currentPath === '/') return;
    const parts = currentPath.split('/').filter(Boolean);
    parts.pop();
    const newPath = '/' + parts.join('/');
    fetchFiles(newPath);
  };

  const handleDelete = (filename: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!socket || !window.confirm(`Deseja excluir ${filename}?`)) return;
    const fullPath = currentPath === '/' ? `/${filename}` : `${currentPath}/${filename}`;
    socket.emit('sftp:delete', fullPath);
  };

  const handleCreateFolder = () => {
    if (!socket || !newFolderName) return;
    const fullPath = currentPath === '/' ? `/${newFolderName}` : `${currentPath}/${newFolderName}`;
    socket.emit('sftp:mkdir', fullPath);
    setShowNewFolderModal(false);
    setNewFolderName('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !socket) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result;
      if (content) {
        const fullPath = currentPath === '/' ? `/${file.name}` : `${currentPath}/${file.name}`;
        socket.emit('sftp:upload', { path: fullPath, content });
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const isDirectory = (mode: number) => {
    // SFTP mode bitmask for directory is usually 0x4000
    return (mode & 0o170000) === 0o040000;
  };

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-zinc-500 space-y-4">
        <HardDrive className="w-12 h-12 opacity-20" />
        <p className="text-sm font-medium">Conecte ao SSH para gerenciar arquivos</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-black text-zinc-300 font-sans">
      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-900/50">
        <div className="flex items-center gap-3 overflow-hidden">
          <button 
            onClick={goBack}
            disabled={currentPath === '/'}
            className="p-1.5 hover:bg-zinc-800 rounded-lg disabled:opacity-30 disabled:hover:bg-transparent transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-xs font-mono bg-black/50 px-3 py-1.5 rounded-lg border border-zinc-800 overflow-hidden">
            <Folder className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span className="truncate">{currentPath}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => fetchFiles(currentPath)}
            className={`p-2 hover:bg-zinc-800 rounded-lg transition-all ${loading ? 'animate-spin text-emerald-500' : ''}`}
            title="Atualizar"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <label className="p-2 hover:bg-zinc-800 rounded-lg transition-all cursor-pointer text-emerald-500" title="Upload">
            <Upload className="w-4 h-4" />
            <input type="file" className="hidden" onChange={handleFileUpload} />
          </label>
          <button 
            onClick={() => setShowNewFolderModal(true)}
            className="p-2 hover:bg-zinc-800 rounded-lg transition-all text-blue-500"
            title="Nova Pasta"
          >
            <FolderPlus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-red-500/10 border-b border-red-500/20 text-red-500 text-xs flex items-center gap-2">
          <Trash2 className="w-3.5 h-3.5" />
          {error}
        </div>
      )}

      {/* File List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
        <div className="grid grid-cols-1 gap-1">
          {files.length === 0 && !loading && (
            <div className="flex flex-col items-center justify-center py-12 text-zinc-600">
              <Folder className="w-8 h-8 opacity-20 mb-2" />
              <p className="text-xs">Pasta vazia</p>
            </div>
          )}

          {files.map((file) => {
            const isDir = isDirectory(file.attrs.mode);
            return (
              <div 
                key={file.filename}
                onClick={() => isDir ? navigateTo(file.filename) : null}
                className={`group flex items-center justify-between p-3 rounded-xl transition-all border border-transparent ${
                  isDir ? 'hover:bg-emerald-500/5 hover:border-emerald-500/20 cursor-pointer' : 'hover:bg-zinc-900/50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {isDir ? (
                    <Folder className="w-5 h-5 text-emerald-500 shrink-0" />
                  ) : (
                    <File className="w-5 h-5 text-zinc-500 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-zinc-200 truncate">{file.filename}</div>
                    <div className="text-[10px] text-zinc-500 font-mono">
                      {isDir ? 'Pasta' : formatSize(file.attrs.size)} • {new Date(file.attrs.mtime * 1000).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {!isDir && (
                    <button className="p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-emerald-500 transition-all">
                      <Download className="w-4 h-4" />
                    </button>
                  )}
                  <button 
                    onClick={(e) => handleDelete(file.filename, e)}
                    className="p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-red-500 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* New Folder Modal */}
      <AnimatePresence>
        {showNewFolderModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-sm bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <FolderPlus className="w-5 h-5 text-emerald-500" />
                Nova Pasta
              </h3>
              <input 
                autoFocus
                type="text"
                placeholder="Nome da pasta"
                value={newFolderName}
                onChange={(e) => setNewFolderName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCreateFolder()}
                className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 mb-6"
              />
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowNewFolderModal(false)}
                  className="flex-1 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-xs font-bold transition-all"
                >
                  Cancelar
                </button>
                <button 
                  onClick={handleCreateFolder}
                  className="flex-1 py-3 bg-emerald-500 text-zinc-950 rounded-xl text-xs font-bold hover:bg-emerald-400 transition-all"
                >
                  Criar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
