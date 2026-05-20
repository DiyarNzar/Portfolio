'use client';

import { useState, useCallback, useRef, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import {
  UrlPanel,
  TextPanel,
  WifiPanel,
  VCardPanel,
  CustomizePanel,
  PreviewPanel,
  tabs,
  type TabType,
  type ECLevel,
} from './qr';

/* ═══════════════════════════════════════════════
   QR Code Generator — Main Component
   ═══════════════════════════════════════════════ */

export default function QrTool() {
  const [activeTab, setActiveTab] = useState<TabType>('url');
  const [ecLevel, setEcLevel] = useState<ECLevel>('M');
  const [fgColor, setFgColor] = useState('#8b5cf6');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(256);
  const [copied, setCopied] = useState(false);
  const tabListRef = useRef<HTMLDivElement>(null);
  const canvasWrapperRef = useRef<HTMLDivElement>(null);

  /* Arrow-key navigation for tabs (WAI-ARIA) */
  const handleTabKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>) => {
      const idx = tabs.findIndex((t) => t.id === activeTab);
      let next = idx;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        next = (idx + 1) % tabs.length;
        e.preventDefault();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        next = (idx - 1 + tabs.length) % tabs.length;
        e.preventDefault();
      } else if (e.key === 'Home') {
        next = 0;
        e.preventDefault();
      } else if (e.key === 'End') {
        next = tabs.length - 1;
        e.preventDefault();
      } else {
        return;
      }
      setActiveTab(tabs[next].id);
      const btn = tabListRef.current?.querySelector<HTMLButtonElement>(
        `#tab-${tabs[next].id}`,
      );
      btn?.focus();
    },
    [activeTab],
  );

  /* Form state */
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [wifiSsid, setWifiSsid] = useState('');
  const [wifiPass, setWifiPass] = useState('');
  const [wifiSec, setWifiSec] = useState('WPA');
  const [vcardFname, setVcardFname] = useState('');
  const [vcardLname, setVcardLname] = useState('');
  const [vcardPhone, setVcardPhone] = useState('');
  const [vcardEmail, setVcardEmail] = useState('');
  const [vcardOrg, setVcardOrg] = useState('');

  /* Compute QR data string */
  const getQRData = useCallback((): string => {
    switch (activeTab) {
      case 'url': {
        const v = url.trim();
        if (!v) return '';
        // Strip any protocol the user typed — the input already shows https:// prefix
        const cleaned = v.replace(/^https?:\/\//i, '');
        return cleaned ? `https://${cleaned}` : '';
      }
      case 'text':
        return text;
      case 'wifi': {
        if (!wifiSsid.trim()) return '';
        return `WIFI:S:${wifiSsid};T:${wifiSec};P:${wifiPass};;`;
      }
      case 'vcard': {
        const fn = vcardFname.trim();
        const ln = vcardLname.trim();
        if (!fn && !ln) return '';
        let vcard = 'BEGIN:VCARD\nVERSION:3.0';
        vcard += `\nN:${ln};${fn}`;
        vcard += `\nFN:${[fn, ln].filter(Boolean).join(' ')}`;
        if (vcardPhone) vcard += `\nTEL:${vcardPhone}`;
        if (vcardEmail) vcard += `\nEMAIL:${vcardEmail}`;
        if (vcardOrg) vcard += `\nORG:${vcardOrg}`;
        vcard += '\nEND:VCARD';
        return vcard;
      }
      default:
        return '';
    }
  }, [
    activeTab,
    url,
    text,
    wifiSsid,
    wifiPass,
    wifiSec,
    vcardFname,
    vcardLname,
    vcardPhone,
    vcardEmail,
    vcardOrg,
  ]);

  const qrData = getQRData();

  const handleDownload = () => {
    const canvas = canvasWrapperRef.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `qr-${activeTab}-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const handleCopy = async () => {
    if (!qrData) return;
    await navigator.clipboard.writeText(qrData);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="qr-tool" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
        >
          {/* Section Header */}
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">
              Live Demo
            </p>
            <h2 className="text-4xl font-bold gradient-text sm:text-5xl">
              QR Code Generator
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600 dark:text-neutral-400">
              Generate, customize, and download QR codes instantly — right here
              in your browser.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-2">
            {/* ── Input Panel ── */}
            <div className="noise relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-8 backdrop-blur-xl dark:border-white/6 dark:bg-white/2">
              <div className="relative z-10">
                {/* Tabs */}
                <div
                  ref={tabListRef}
                  className="mb-8 flex flex-wrap gap-2"
                  role="tablist"
                  aria-label="QR Code type"
                >
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      aria-controls={`tabpanel-${tab.id}`}
                      id={`tab-${tab.id}`}
                      tabIndex={activeTab === tab.id ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={handleTabKeyDown}
                      className={`flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all ${
                        activeTab === tab.id
                          ? 'border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400'
                          : 'bg-slate-100 text-slate-500 hover:text-slate-900 dark:bg-white/3 dark:text-neutral-400 dark:hover:text-white'
                      }`}
                    >
                      <tab.icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* ── Tab Panels ── */}
                {activeTab === 'url' && <UrlPanel url={url} setUrl={setUrl} />}
                {activeTab === 'text' && <TextPanel text={text} setText={setText} />}
                {activeTab === 'wifi' && (
                  <WifiPanel
                    wifiSsid={wifiSsid} setWifiSsid={setWifiSsid}
                    wifiPass={wifiPass} setWifiPass={setWifiPass}
                    wifiSec={wifiSec} setWifiSec={setWifiSec}
                  />
                )}
                {activeTab === 'vcard' && (
                  <VCardPanel
                    vcardFname={vcardFname} setVcardFname={setVcardFname}
                    vcardLname={vcardLname} setVcardLname={setVcardLname}
                    vcardPhone={vcardPhone} setVcardPhone={setVcardPhone}
                    vcardEmail={vcardEmail} setVcardEmail={setVcardEmail}
                    vcardOrg={vcardOrg} setVcardOrg={setVcardOrg}
                  />
                )}

                {/* ── Customization ── */}
                <CustomizePanel
                  fgColor={fgColor} setFgColor={setFgColor}
                  bgColor={bgColor} setBgColor={setBgColor}
                  size={size} setSize={setSize}
                  ecLevel={ecLevel} setEcLevel={setEcLevel}
                />
              </div>
            </div>

            {/* ── Preview Panel ── */}
            <PreviewPanel
              qrData={qrData}
              size={size}
              fgColor={fgColor}
              bgColor={bgColor}
              ecLevel={ecLevel}
              canvasWrapperRef={canvasWrapperRef}
              onDownload={handleDownload}
              onCopy={handleCopy}
              copied={copied}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
