'use client';

import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { useDesktopPlatform } from './use-desktop-platform';

type CommandOS = 'unix' | 'windows';

export function InstallCommand({ platform }: { platform?: 'macOS' | 'Windows' | 'Linux' }) {
  const detectedPlatform = useDesktopPlatform();
  const [override, setOverride] = useState<CommandOS>();
  const selectedOS = platform
    ? (platform === 'Windows' ? 'windows' : 'unix')
    : (override ?? (detectedPlatform === 'Windows' ? 'windows' : 'unix'));

  return (
    <div className="install-box">
      <div className="install-top">
        <span><Terminal size={15}/> Install the CLI</span>
        {!platform && <label>
          <span className="sr-only">Operating system</span>
          <select value={selectedOS} onChange={event => setOverride(event.target.value === 'windows' ? 'windows' : 'unix')}>
            <option value="unix">macOS / Linux</option>
            <option value="windows">Windows</option>
          </select>
        </label>}
      </div>
      <CopyableCommand key={platform ?? selectedOS} os={selectedOS}/>
    </div>
  );
}

function CopyableCommand({ os }: { os: CommandOS }) {
  const [status, setStatus] = useState('');
  const command = os === 'windows'
    ? 'irm https://www.superchargeai.in/install.ps1 | iex'
    : 'curl -fsSL https://www.superchargeai.in/install.sh | bash';

  async function copy() {
    try { await navigator.clipboard.writeText(command); setStatus('Copied to clipboard'); }
    catch { setStatus('Select the command and copy it manually.'); }
  }

  return <>
    <div className="command-line">
      <code>{command}</code>
      <button type="button" onClick={copy} aria-label="Copy install command">
        {status === 'Copied to clipboard' ? <Check size={17}/> : <Copy size={17}/>}
      </button>
    </div>
    <p className="copy-status" role="status">
      {status || (os === 'windows' ? 'Run in PowerShell, then launch supercharge.' : 'Run in your terminal, then launch supercharge.')}
    </p>
  </>;
}
