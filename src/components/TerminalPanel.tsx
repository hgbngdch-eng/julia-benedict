import React, { useEffect, useRef, useState } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import { io, Socket } from 'socket.io-client';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Power, Shield, Globe, User, Key, HardDrive } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FileExplorer } from './FileExplorer';
import { useToast } from './Toast';
import 'xterm/css/xterm.css';

interface TerminalPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onCommandClick?: (command: string) => void;
}

export const TerminalPanel: React.FC<TerminalPanelProps> = ({ isOpen, onClose }) => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const xtermRef = useRef<Terminal | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'terminal' | 'ftp'>('terminal');
  const { showToast } = useToast();

  // Toast on open
  useEffect(() => {
    if (isOpen) {
      showToast('Terminal SSH Ativo', 'Insira as credenciais para estabelecer uma conexão segura com seu servidor.', 'info');
    }
  }, [isOpen, showToast]);
  
  // SSH Config state
  const [config, setConfig] = useState({
    host: '',
    port: '22',
    username: '',
    password: ''
  });

  useEffect(() => {
    if (isOpen && terminalRef.current && !xtermRef.current) {
      const term = new Terminal({
        cursorBlink: true,
        fontSize: 12,
        fontFamily: '"JetBrains Mono", monospace',
        theme: {
          background: '#09090b',
          foreground: '#a1a1aa',
          cursor: '#10b981',
          selectionBackground: '#10b98144',
        },
        allowTransparency: true,
      });

      const fitAddon = new FitAddon();
      term.loadAddon(fitAddon);
      term.open(terminalRef.current);
      fitAddon.fit();
      
      term.writeln('\x1b[1;32mâ–¶ Terminal Engine v1.0.0 Ready\x1b[0m');
      term.writeln('\x1b[1;34mâ„¹ Insira os dados de acesso SSH para iniciar a sessÃ£o.\x1b[0m');
      
      term.onData((data) => {
        if (socketRef.current?.connected) {
          socketRef.current.emit('ssh:data', data);
        }
      });

      xtermRef.current = term;

      const socket = io();
      socketRef.current = socket;

      socket.on('ssh:ready', () => {
        setIsConnected(true);
        setIsConnecting(false);
        term.writeln('\n\x1b[1;32mâœ“ ConexÃ£o SSH estabelecida com sucesso.\x1b[0m\n');
        showToast('SSH Conectado!', `Sessão SSH estabelecida com o host ${config.host || 'remoto'}.`, 'success');
      });

      socket.on('ssh:output', (data) => {
        term.write(data);
      });

      socket.on('ssh:error', (err) => {
        setError(err);
        setIsConnecting(false);
        term.writeln(`\n\x1b[1;31mâœ˜ Erro de ConexÃ£o: ${err}\x1b[0m\n`);
        showToast('Erro de Conexão SSH', err || 'Não foi possível conectar ao servidor.', 'error');
      });

      socket.on('ssh:closed', () => {
        setIsConnected(false);
        term.writeln('\n\x1b[1;33mâš  SessÃ£o SSH encerrada pelo servidor.\x1b[0m\n');
        showToast('SSH Desconectado', 'A sessão SSH foi encerrada.', 'info');
      });

      const handleResize = () => fitAddon.fit();
      window.addEventListener('resize', handleResize);
      
      return () => {
        window.removeEventListener('resize', handleResize);
        term.dispose();
        socket.disconnect();
        xtermRef.current = null;
      };
    }
  }, [isOpen]);

  const handleConnect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!socketRef.current) return;
    
    setIsConnecting(true);
    setError(null);
    socketRef.current.emit('ssh:connect', {
      ...config,
      port: parseInt(config.port)
    });
  };

  // Global listener for command clicks
  useEffect(() => {
    const handleCommandClick = (e: CustomEvent<string>) => {
      if (isConnected && xtermRef.current) {
        const command = e.detail;
        // Simulate typing the command
        socketRef.current?.emit('ssh:data', command);
        // We don't append \n automatically so user can review
      }
    };

    window.addEventListener('terminal:paste', handleCommandClick as any);
    return () => window.removeEventListener('terminal:paste', handleCommandClick as any);
  }, [isConnected]);

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className={`fixed bottom-4 right-4 z-50 flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
        isMaximized ? 'w-[calc(100vw-2rem)] h-[calc(100vh-2rem)]' : 'w-[500px] h-[400px]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-zinc-900/50 border-b border-zinc-800 select-none">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-600'}`} />
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
              Server Manager
            </span>
          </div>
          
          <div className="flex items-center gap-1 bg-black/40 p-1 rounded-lg border border-zinc-800">
            <button 
              onClick={() => setActiveTab('terminal')}
              className={`px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                activeTab === 'terminal' ? 'bg-emerald-500 text-black' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <TerminalIcon className="w-3 h-3" /> Terminal
            </button>
            <button 
              onClick={() => setActiveTab('ftp')}
              className={`px-3 py-1 rounded-md text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                activeTab === 'ftp' ? 'bg-emerald-500 text-black' : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              <HardDrive className="w-3 h-3" /> Arquivos (FTP)
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsMaximized(!isMaximized)}
            className="p-1.5 hover:bg-zinc-800 rounded-lg text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-red-500/10 hover:text-red-500 rounded-lg text-zinc-500 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {!isConnected && (
          <div className="p-6 space-y-6 bg-zinc-950/50 backdrop-blur-sm">
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-zinc-200 flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-500" /> ConfiguraÃ§Ã£o de Acesso
              </h3>
              <p className="text-[10px] text-zinc-500">Conecte-se ao seu servidor para habilitar a automaÃ§Ã£o de comandos.</p>
            </div>

            <form onSubmit={handleConnect} className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
                    <Globe className="w-3 h-3" /> Host / IP
                  </label>
                  <input 
                    type="text"
                    value={config.host}
                    onChange={e => setConfig({...config, host: e.target.value})}
                    placeholder="192.168.1.100"
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-500">Porta</label>
                  <input 
                    type="text"
                    value={config.port}
                    onChange={e => setConfig({...config, port: e.target.value})}
                    placeholder="22"
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
                    <User className="w-3 h-3" /> UsuÃ¡rio
                  </label>
                  <input 
                    type="text"
                    value={config.username}
                    onChange={e => setConfig({...config, username: e.target.value})}
                    placeholder="root"
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[9px] font-black uppercase tracking-widest text-zinc-500 flex items-center gap-1.5">
                    <Key className="w-3 h-3" /> Senha
                  </label>
                  <input 
                    type="password"
                    value={config.password}
                    onChange={e => setConfig({...config, password: e.target.value})}
                    placeholder="â€¢â€¢â€¢â€¢â€¢â€¢"
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-zinc-300 focus:outline-none focus:border-emerald-500/50 transition-colors"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <p className="text-[10px] text-red-500 font-medium">{error}</p>
                </div>
              )}

              <button 
                type="submit"
                disabled={isConnecting}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-zinc-800 disabled:text-zinc-600 text-black text-[10px] font-black uppercase tracking-[0.2em] rounded-xl transition-all flex items-center justify-center gap-2"
              >
                {isConnecting ? (
                  <>
                    <div className="w-3 h-3 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    Conectando...
                  </>
                ) : (
                  <>
                    <Power className="w-3.5 h-3.5" /> Iniciar SessÃ£o SSH
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Views */}
        <div className="flex-1 flex flex-col overflow-hidden relative">
          <div className={`absolute inset-0 flex flex-col ${activeTab !== 'terminal' ? 'hidden' : ''}`}>
            <div 
              ref={terminalRef} 
              className={`flex-1 bg-zinc-950 p-2 ${!isConnected ? 'opacity-20 pointer-events-none' : ''}`}
            />
          </div>
          
          <div className={`absolute inset-0 flex flex-col ${activeTab !== 'ftp' ? 'hidden' : ''}`}>
            <FileExplorer socket={socketRef.current} isConnected={isConnected} />
          </div>
        </div>
      </div>

      {/* Footer Info */}
      {isConnected && (
        <div className="px-4 py-2 bg-zinc-900/50 border-t border-zinc-800 flex items-center justify-between">
          <span className="text-[9px] text-zinc-500 font-medium">
            Conectado a: <span className="text-emerald-500">{config.host}</span>
          </span>
          <span className="text-[9px] text-zinc-500 italic">
            Clique nos comandos da pÃ¡gina para inserir no shell
          </span>
        </div>
      )}
    </motion.div>
  );
};
