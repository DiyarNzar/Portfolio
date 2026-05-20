import { inputClass } from './types';

/* ═══════════════════════════════════════════════
   vCard Tab Panel
   ═══════════════════════════════════════════════ */

interface VCardPanelProps {
  vcardFname: string;
  setVcardFname: (v: string) => void;
  vcardLname: string;
  setVcardLname: (v: string) => void;
  vcardPhone: string;
  setVcardPhone: (v: string) => void;
  vcardEmail: string;
  setVcardEmail: (v: string) => void;
  vcardOrg: string;
  setVcardOrg: (v: string) => void;
}

export default function VCardPanel({
  vcardFname, setVcardFname,
  vcardLname, setVcardLname,
  vcardPhone, setVcardPhone,
  vcardEmail, setVcardEmail,
  vcardOrg, setVcardOrg,
}: VCardPanelProps) {
  return (
    <div role="tabpanel" id="tabpanel-vcard" aria-labelledby="tab-vcard" className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
            First Name
          </label>
          <input
            type="text"
            value={vcardFname}
            onChange={(e) => setVcardFname(e.target.value)}
            placeholder="Diyar"
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
            Last Name
          </label>
          <input
            type="text"
            value={vcardLname}
            onChange={(e) => setVcardLname(e.target.value)}
            placeholder="Nzar"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
          Phone
        </label>
        <input
          type="tel"
          value={vcardPhone}
          onChange={(e) => setVcardPhone(e.target.value)}
          placeholder="+964 750 343 0171"
          className={inputClass}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
          Email
        </label>
        <input
          type="email"
          value={vcardEmail}
          onChange={(e) => setVcardEmail(e.target.value)}
          placeholder="diyarnzar11@gmail.com"
          className={inputClass}
        />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
          Organization
        </label>
        <input
          type="text"
          value={vcardOrg}
          onChange={(e) => setVcardOrg(e.target.value)}
          placeholder="Erbil Technical Engineering College"
          className={inputClass}
        />
      </div>
    </div>
  );
}
