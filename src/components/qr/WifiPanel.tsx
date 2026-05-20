import { inputClass } from './types';

/* ═══════════════════════════════════════════════
   WiFi Tab Panel
   ═══════════════════════════════════════════════ */

interface WifiPanelProps {
  wifiSsid: string;
  setWifiSsid: (v: string) => void;
  wifiPass: string;
  setWifiPass: (v: string) => void;
  wifiSec: string;
  setWifiSec: (v: string) => void;
}

export default function WifiPanel({
  wifiSsid, setWifiSsid,
  wifiPass, setWifiPass,
  wifiSec, setWifiSec,
}: WifiPanelProps) {
  return (
    <div role="tabpanel" id="tabpanel-wifi" aria-labelledby="tab-wifi" className="space-y-4">
      <div>
        <label htmlFor="qr-wifi-ssid" className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
          Network Name (SSID)
        </label>
        <input
          type="text"
          id="qr-wifi-ssid"
          value={wifiSsid}
          onChange={(e) => setWifiSsid(e.target.value)}
          placeholder="MyNetwork"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="qr-wifi-pass" className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
          Password
        </label>
        <input
          type="password"
          id="qr-wifi-pass"
          value={wifiPass}
          onChange={(e) => setWifiPass(e.target.value)}
          placeholder="••••••••"
          className={inputClass}
        />
      </div>
      <div>
        <label htmlFor="qr-wifi-sec" className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
          Security
        </label>
        <select
          id="qr-wifi-sec"
          value={wifiSec}
          onChange={(e) => setWifiSec(e.target.value)}
          className={inputClass}
        >
          <option value="WPA">WPA / WPA2</option>
          <option value="WEP">WEP</option>
          <option value="nopass">None</option>
        </select>
      </div>
    </div>
  );
}
