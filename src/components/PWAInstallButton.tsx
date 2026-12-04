import React, { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'primary' | 'subtle' | 'sidebar';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  variant = 'primary',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (!ok) {
        setShowGuide(true);
      }
      return;
    }
    setShowGuide(true);
  };

  const buttonClass =
    variant === 'sidebar'
      ? 'w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer'
      : variant === 'subtle'
      ? 'inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] dark:text-sky-400 hover:text-[#172554] dark:hover:text-sky-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer'
      : 'inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer';

  const label = isInstallable
    ? 'Install Offline App'
    : isIOS
    ? 'Install on iPhone / iPad'
    : 'Install / Android App';

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClass}>
        {isInstallable ? (
          <Download className="w-3.5 h-3.5 shrink-0" />
        ) : (
          <Smartphone className="w-3.5 h-3.5 shrink-0" />
        )}
        <span>{label}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
        >
          <div className="w-full max-w-md rounded-xl bg-[#FBF9F5] dark:bg-zinc-900 border border-[#E5E0D5] dark:border-zinc-700 p-6 shadow-xl space-y-4 text-[#171513] dark:text-zinc-100">
            <div className="flex items-start justify-between gap-3 border-b border-[#E5E0D5] dark:border-zinc-700 pb-3">
              <div>
                <p className="text-xs font-medium text-stone-500 dark:text-zinc-400">
                  Social Science Folio 087 · Offline App
                </p>
                <h3 id="pwa-install-title" className="text-lg font-semibold font-editorial mt-0.5">
                  Install &amp; Play Store Packaging
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close install instructions"
                className="p-1 text-stone-500 dark:text-zinc-400 hover:text-[#171513] dark:hover:text-zinc-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isIOS ? (
              <div className="space-y-2 text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                <p className="font-semibold text-[#171513] dark:text-zinc-100">
                  Install on iPhone or iPad (Safari)
                </p>
                <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm">
                  <li>
                    Open the shared app URL directly in <strong>Safari</strong> (outside any embedded preview frame).
                  </li>
                  <li>
                    Tap the <strong>Share</strong> icon in Safari&apos;s toolbar.
                  </li>
                  <li>
                    Scroll down and select <strong>Add to Home Screen</strong> for full-screen offline access.
                  </li>
                </ol>
              </div>
            ) : (
              <div className="space-y-3 text-xs sm:text-sm text-stone-700 dark:text-zinc-300 leading-relaxed">
                <div className="bg-white dark:bg-zinc-800/80 border border-[#E5E0D5] dark:border-zinc-700 rounded-lg p-3.5 space-y-1.5">
                  <p className="font-semibold text-[#171513] dark:text-zinc-100">
                    1. Instant Android / Desktop Install (Offline Ready)
                  </p>
                  <p>
                    Open this app&apos;s direct URL in Chrome or Edge (outside the preview iframe) and tap{' '}
                    <strong>Install App</strong> or open the browser menu (<strong>⋮</strong>) and choose{' '}
                    <strong>Add to Home screen / Install app</strong>.
                  </p>
                </div>

                <div className="bg-white dark:bg-zinc-800/80 border border-[#E5E0D5] dark:border-zinc-700 rounded-lg p-3.5 space-y-1.5">
                  <p className="font-semibold text-[#171513] dark:text-zinc-100">
                    2. Publish to Google Play Store (.aab)
                  </p>
                  <p>
                    This app includes a Play Store–compliant Web App Manifest, offline Service Worker, and 512×512 maskable PNG icons. To generate the signed Android App Bundle (<code>.aab</code>) for Google Play Console, enter the deployed HTTPS URL into{' '}
                    <strong>PWABuilder</strong> or run Google&apos;s{' '}
                    <strong>Bubblewrap CLI</strong> (Trusted Web Activity).
                  </p>
                </div>
              </div>
            )}

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="px-4 py-2 text-xs font-medium text-white bg-[#1E3A8A] hover:bg-[#172554] dark:bg-sky-600 dark:hover:bg-sky-500 rounded-lg transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
