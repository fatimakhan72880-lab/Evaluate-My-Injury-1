import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Copy, Download, Lock, Upload, X } from 'lucide-react';
import {
  CARE_QUICK_OPTIONS,
  CONCERN_OPTIONS,
  DOC_TYPES,
  FAULT_OPTIONS,
  FLAGS_OPTIONS,
  INJURY_OPTIONS,
  INTAKE_COMPLIANCE,
  MRI_REPORT_OPTIONS,
  REP3_OPTIONS,
  ROLE_OPTIONS,
  US_STATES,
  WHAT_HAPPENS_NEXT,
  WHEN_OPTIONS,
  YNK_OPTIONS,
  YNS_OPTIONS,
  YN_OPTIONS,
  formatPhoneInput,
  getOptionLabel,
  mapConcernLabelToValue,
  mapFaultLabelToValue,
  type DetailsIntakeDraft,
  type MainIntakeDraft,
  type OptionItem,
} from '../../data/intakeSchema';
import { SITE_PHONE_DISPLAY, SITE_PHONE_HREF } from '../../data/siteContent';
import { downloadCaseSummaryPdf } from '../../utils/caseSummaryPdf';
import { sendCaseReviewNotification } from '../../utils/emailNotification';
import { sanitizePlainText } from '../../utils/sanitize';
import { BrandMark } from '../ui/BrandMark';

interface CaseReviewModalProps {
  isOpen: boolean;
  initialRole?: string;
  onClose: () => void;
}

type FunnelStage = 'main' | 'received' | 'details' | 'documents';

interface SubmittedSnapshot {
  id: string;
  submittedAt: string;
  firstName: string;
  name: string;
  phone: string;
  email: string;
  role: string;
  when: string;
  state: string;
  fault: string;
  care: string[];
  represented: string;
  spanish: boolean;
  detailsSaved: boolean;
  details?: DetailsIntakeDraft;
  backendSynced: boolean;
}

const STORAGE_KEYS = {
  intake: 'emi_intake_v1',
  step: 'emi_step_v1',
  last: 'emi_last_v1',
} as const;

const EMPTY_MAIN_DRAFT: MainIntakeDraft = {
  role: '',
  when: '',
  state: '',
  fault: '',
  care: [],
  represented: '',
  name: '',
  phone: '',
  email: '',
  spanish: false,
  ack: false,
};

const EMPTY_DETAILS_DRAFT: DetailsIntakeDraft = {
  flags: [],
  zip: '',
  knowsInsurer: '',
  insurer: '',
  umuim: '',
  offer: '',
  injuries: [],
  mri: '',
  concerns: [],
};

const PROGRESS_WIDTH_CLASSES = [
  'w-[8%]',
  'w-[22%]',
  'w-[38%]',
  'w-[56%]',
  'w-[74%]',
  'w-[92%]',
  'w-full',
] as const;

function readSessionJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeSessionJson(key: string, value: unknown) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode issues
  }
}

function removeSessionKey(key: string) {
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

function renderChoiceMark(active: boolean, multi: boolean) {
  if (multi) {
    return (
      <span
        aria-hidden="true"
        className={`w-4 h-4 rounded-[4px] border flex items-center justify-center shrink-0 transition-colors ${
          active ? 'bg-[#1D1B18] border-[#1D1B18] text-[#F5EFE4]' : 'border-[#4B463F]/60 bg-transparent'
        }`}
      >
        {active && <Check className="w-3 h-3 stroke-[2.5]" />}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
        active ? 'bg-[#1D1B18] border-[#1D1B18]' : 'border-[#4B463F]/60 bg-transparent'
      }`}
    >
      {active && <span className="w-1.5 h-1.5 rounded-full bg-[#F5EFE4]" />}
    </span>
  );
}

interface ChoiceListProps {
  options: OptionItem[];
  value: string | string[];
  multi?: boolean;
  cols?: 1 | 2 | 3;
  compact?: boolean;
  spanLastFull?: boolean;
  onSelect: (val: string) => void;
}

function ChoiceList({
  options,
  value,
  multi = false,
  cols = 1,
  compact = false,
  spanLastFull = false,
  onSelect,
}: ChoiceListProps) {
  const gridClass =
    cols === 3
      ? 'grid-cols-3'
      : cols === 2
      ? 'grid-cols-2'
      : 'grid-cols-1';

  return (
    <div className={`grid gap-2 mt-2.5 sm:mt-3 ${gridClass}`}>
      {options.map((opt, idx) => {
        const active = Array.isArray(value) ? value.includes(opt.value) : value === opt.value;
        const isSpanFull =
          spanLastFull && cols === 2 && options.length % 2 === 1 && idx === options.length - 1;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(opt.value)}
            className={`relative flex items-center w-full min-h-[40px] sm:min-h-[46px] rounded-[10px] border leading-snug transition-all duration-200 cursor-pointer active:scale-[0.99] ${
              compact
                ? 'justify-center text-center px-2 sm:px-3 py-1.5 sm:py-2 text-[12.5px] sm:text-sm'
                : cols === 2
                ? 'gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-left text-[12.5px] sm:text-[14.5px]'
                : 'gap-3 px-3.5 sm:px-4 py-2 sm:py-2.5 text-left text-[13.5px] sm:text-[15.5px]'
            } ${isSpanFull ? 'col-span-2' : ''} ${
              active
                ? 'border-[#1D1B18] bg-[#F5EFE4] ring-1 ring-[#1D1B18] text-[#1D1B18] font-medium'
                : 'border-[#D8CDBA] bg-[#FBF8F2] text-[#1D1B18] hover:border-[#4B463F]'
            }`}
          >
            {!compact && renderChoiceMark(active, multi)}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function CaseReviewModal({ isOpen, initialRole, onClose }: CaseReviewModalProps) {
  const navigate = useNavigate();
  const [stage, setStage] = useState<FunnelStage>('main');
  const [mainStep, setMainStep] = useState(0);
  const [detailStep, setDetailStep] = useState(0);
  const [mainDraft, setMainDraft] = useState<MainIntakeDraft>(EMPTY_MAIN_DRAFT);
  const [detailsDraft, setDetailsDraft] = useState<DetailsIntakeDraft>(EMPTY_DETAILS_DRAFT);
  const [submitted, setSubmitted] = useState<SubmittedSnapshot | null>(null);
  const [attachedDocs, setAttachedDocs] = useState<Record<string, string[]>>({});
  const [uploadingDocType, setUploadingDocType] = useState<string | null>(null);
  const [sessionToken, setSessionToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const autoTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const titleRef = useRef<HTMLHeadingElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(''), 3600);
  };

  const fetchFreshSessionToken = async (): Promise<string> => {
    try {
      const res = await fetch('/api/security/session', {
        method: 'GET',
        credentials: 'same-origin',
        cache: 'no-store',
      });
      if (!res.ok) return '';
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) return '';
      const data = (await res.json()) as { token?: string };
      if (typeof data.token === 'string' && data.token) {
        setSessionToken(data.token);
        return data.token;
      }
    } catch {
      // Static hosting fallback when backend session endpoint is unavailable
    }
    return '';
  };

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setValidationError('');
    setInvalidFields([]);
    setSubmitting(false);
    setCopied(false);

    fetch('/api/security/session', { method: 'GET', credentials: 'same-origin', cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return;
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) return;
        const data = (await res.json()) as { token?: string };
        if (!cancelled && typeof data.token === 'string') {
          setSessionToken(data.token);
        }
      })
      .catch(() => {
        // Static hosting fallback when backend session endpoint is unavailable
      });

    const storedDraft = readSessionJson<Partial<MainIntakeDraft>>(STORAGE_KEYS.intake, {});
    const storedStep = readSessionJson<number>(STORAGE_KEYS.step, 0);

    let nextDraft: MainIntakeDraft = {
      ...EMPTY_MAIN_DRAFT,
      ...storedDraft,
      care: Array.isArray(storedDraft.care) ? storedDraft.care : [],
    };
    let nextStep = typeof storedStep === 'number' && storedStep >= 0 && storedStep <= 5 ? storedStep : 0;
    let nextDetails: DetailsIntakeDraft = { ...EMPTY_DETAILS_DRAFT };

    if (initialRole?.startsWith('Already represented:')) {
      const reason = initialRole.replace('Already represented:', '').trim();
      const mappedConcern = mapConcernLabelToValue(reason);
      nextDraft = { ...nextDraft, represented: 'yes' };
      if (mappedConcern) {
        nextDetails = { ...nextDetails, concerns: [mappedConcern] };
      }
      nextStep = 0;
    } else if (initialRole === 'Already represented') {
      nextDraft = { ...nextDraft, represented: 'yes' };
      nextStep = 0;
    } else if (initialRole?.startsWith('Fault:')) {
      const label = initialRole.replace('Fault:', '').trim();
      nextDraft = { ...nextDraft, fault: mapFaultLabelToValue(label) };
      nextStep = 0;
    } else if (initialRole) {
      const lowerRole = initialRole.trim().toLowerCase();
      if (lowerRole === 'driver' || lowerRole === 'passenger' || lowerRole === 'pedestrian') {
        nextDraft = { ...nextDraft, role: lowerRole };
        nextStep = 1;
      }
    }

    setMainDraft(nextDraft);
    setMainStep(nextStep);
    setDetailsDraft(nextDetails);
    setDetailStep(0);
    setStage('main');

    return () => {
      cancelled = true;
      if (autoTimerRef.current) window.clearTimeout(autoTimerRef.current);
    };
  }, [isOpen, initialRole]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const shouldPrintSummary = isOpen && Boolean(submitted);
    document.body.classList.toggle('has-case-print-sheet', shouldPrintSummary);
    return () => {
      document.body.classList.remove('has-case-print-sheet');
    };
  }, [isOpen, submitted]);

  useEffect(() => {
    return () => {
      if (autoTimerRef.current) window.clearTimeout(autoTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const detailIndices = useMemo(() => {
    const showRepStep =
      submitted?.represented === 'yes' || submitted?.represented === 'previous';
    return showRepStep ? [0, 1, 2, 3] : [0, 1, 2];
  }, [submitted?.represented]);

  const activeStepCount = stage === 'main' ? 6 : detailIndices.length;
  const activeStepIndex = stage === 'main' ? mainStep : detailStep;
  const progressClass =
    PROGRESS_WIDTH_CLASSES[
      Math.min(
        PROGRESS_WIDTH_CLASSES.length - 1,
        Math.max(0, Math.round((activeStepIndex / Math.max(1, activeStepCount)) * 6))
      )
    ];

  if (!isOpen) return null;

  const scrollStepTop = () => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    window.requestAnimationFrame(() => {
      titleRef.current?.focus({ preventScroll: true });
    });
  };

  const persistMain = (draftValue: MainIntakeDraft, stepValue: number) => {
    writeSessionJson(STORAGE_KEYS.intake, draftValue);
    writeSessionJson(STORAGE_KEYS.step, stepValue);
  };

  const clearFieldError = (field?: string) => {
    setValidationError('');
    if (field) {
      setInvalidFields((prev) => prev.filter((f) => f !== field));
    } else {
      setInvalidFields([]);
    }
  };

  const handleMainSingleTap = (field: 'role' | 'fault' | 'represented', val: string) => {
    const updated = { ...mainDraft, [field]: val };
    setMainDraft(updated);
    persistMain(updated, mainStep);
    clearFieldError(field);

    if (autoTimerRef.current) window.clearTimeout(autoTimerRef.current);
    autoTimerRef.current = window.setTimeout(() => {
      setMainStep((prev) => {
        const next = Math.min(5, prev + 1);
        persistMain(updated, next);
        return next;
      });
      scrollStepTop();
    }, 300);
  };

  const handleMainCareToggle = (val: string) => {
    const nextSet = new Set(mainDraft.care);
    if (nextSet.has(val)) {
      nextSet.delete(val);
    } else {
      nextSet.add(val);
    }
    if (val === 'none' && nextSet.has('none')) {
      nextSet.clear();
      nextSet.add('none');
    } else {
      nextSet.delete('none');
    }
    const updated = { ...mainDraft, care: [...nextSet] };
    setMainDraft(updated);
    persistMain(updated, mainStep);
    clearFieldError('care');
  };

  const validateMainStep = (stepIndex: number): boolean => {
    const missing: string[] = [];
    if (stepIndex === 0 && !mainDraft.role) {
      setValidationError('Choose an answer to continue.');
      return false;
    }
    if (stepIndex === 1) {
      if (!mainDraft.when) missing.push('when');
      if (!mainDraft.state) missing.push('state');
      if (missing.length > 0) {
        setInvalidFields(missing);
        setValidationError(
          missing.length === 1 && !mainDraft.state
            ? 'Please select the state where it happened.'
            : 'Please fill in the highlighted items.'
        );
        return false;
      }
    }
    if (stepIndex === 2 && !mainDraft.fault) {
      setValidationError('Choose an answer to continue.');
      return false;
    }
    if (stepIndex === 3 && mainDraft.care.length === 0) {
      setValidationError('Choose an answer to continue.');
      return false;
    }
    if (stepIndex === 4 && !mainDraft.represented) {
      setValidationError('Choose an answer to continue.');
      return false;
    }
    if (stepIndex === 5) {
      const cleanName = sanitizePlainText(mainDraft.name, 120);
      const phoneDigits = mainDraft.phone.replace(/\D/g, '');
      const cleanEmail = sanitizePlainText(mainDraft.email, 160);

      if (cleanName.length < 2) {
        setInvalidFields(['name']);
        setValidationError('Enter your name.');
        return false;
      }
      if (phoneDigits.length !== 10) {
        setInvalidFields(['phone']);
        setValidationError('Enter a 10-digit phone number.');
        return false;
      }
      if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
        setInvalidFields(['email']);
        setValidationError('Check the email address, or leave it blank.');
        return false;
      }
      if (!mainDraft.ack) {
        setInvalidFields(['ack']);
        setValidationError('Please check the last box to submit.');
        return false;
      }
    }
    setInvalidFields([]);
    setValidationError('');
    return true;
  };

  const handleMainSubmit = async () => {
    if (!validateMainStep(5)) return;

    const cleanName = sanitizePlainText(mainDraft.name, 120);
    const firstName = cleanName.split(/\s+/)[0] || '';
    const cleanPhone = sanitizePlainText(mainDraft.phone, 40);
    const cleanEmail = sanitizePlainText(mainDraft.email, 160);
    const cleanCare = mainDraft.care.filter((c) => c !== 'none');

    let referenceId = `EMI-${Math.random().toString(16).slice(2, 10).toUpperCase()}`;
    let backendSynced = false;
    const submittedAt = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });

    const careLabel =
      cleanCare.length > 0
        ? cleanCare.map((val) => getOptionLabel(CARE_QUICK_OPTIONS, val)).join(', ')
        : mainDraft.care.includes('none')
        ? 'No treatment yet'
        : 'Not specified';

    setSubmitting(true);
    try {
      let activeToken = sessionToken || (await fetchFreshSessionToken());
      if (activeToken) {
        try {
          const inquiryBody = JSON.stringify({
            role: mainDraft.role,
            when: mainDraft.when,
            stateArea: mainDraft.state,
            fault: getOptionLabel(FAULT_OPTIONS, mainDraft.fault),
            care: cleanCare,
            medicalCare: careLabel,
            represented: mainDraft.represented,
            language: mainDraft.spanish ? 'Español' : 'English',
            name: cleanName,
            phone: cleanPhone,
            email: cleanEmail,
            permission: true,
          });

          const postInquiry = (token: string) =>
            fetch('/api/inquiries', {
              method: 'POST',
              credentials: 'same-origin',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
              },
              body: inquiryBody,
            });

          let res = await postInquiry(activeToken);
          if (res.status === 401) {
            const refreshed = await fetchFreshSessionToken();
            if (refreshed) {
              activeToken = refreshed;
              res = await postInquiry(refreshed);
            }
          }

          const contentType = res.headers.get('content-type') || '';
          if (contentType.includes('application/json')) {
            const payload = (await res.json()) as {
              received?: boolean;
              referenceId?: string;
              error?: string;
            };
            if (!res.ok) {
              if (res.status !== 401) {
                setValidationError(
                  payload.error ||
                    `Your review wasn’t submitted. Check your connection and try again, or call ${SITE_PHONE_DISPLAY}.`
                );
                return;
              }
            } else if (payload.referenceId) {
              referenceId = payload.referenceId;
              backendSynced = true;
            }
          }
        } catch {
          // Fallback smoothly if backend is unreachable
        }
      }

      await sendCaseReviewNotification({
        submissionType: 'Initial Case Review',
        referenceId,
        submittedAt,
        name: cleanName,
        phone: cleanPhone,
        email: cleanEmail,
        role: getOptionLabel(ROLE_OPTIONS, mainDraft.role),
        when: getOptionLabel(WHEN_OPTIONS, mainDraft.when),
        state: mainDraft.state,
        fault: getOptionLabel(FAULT_OPTIONS, mainDraft.fault),
        care: careLabel,
        represented: getOptionLabel(REP3_OPTIONS, mainDraft.represented),
        language: mainDraft.spanish ? 'Español' : 'English',
      });
    } finally {
      setSubmitting(false);
    }

    const snapshot: SubmittedSnapshot = {
      id: referenceId,
      submittedAt,
      firstName,
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      role: mainDraft.role,
      when: mainDraft.when,
      state: mainDraft.state,
      fault: mainDraft.fault,
      care: mainDraft.care,
      represented: mainDraft.represented,
      spanish: mainDraft.spanish,
      detailsSaved: false,
      backendSynced,
    };

    setSubmitted(snapshot);
    setAttachedDocs({});
    writeSessionJson(STORAGE_KEYS.last, snapshot);
    removeSessionKey(STORAGE_KEYS.intake);
    removeSessionKey(STORAGE_KEYS.step);
    setMainDraft(EMPTY_MAIN_DRAFT);
    setMainStep(0);
    setStage('received');
    scrollStepTop();
  };

  const handleMainNext = () => {
    if (!validateMainStep(mainStep)) return;
    if (mainStep >= 5) {
      void handleMainSubmit();
      return;
    }
    const next = mainStep + 1;
    setMainStep(next);
    persistMain(mainDraft, next);
    scrollStepTop();
  };

  const handleMainBack = () => {
    clearFieldError();
    if (mainStep === 0) {
      onClose();
      return;
    }
    const prev = mainStep - 1;
    setMainStep(prev);
    persistMain(mainDraft, prev);
    scrollStepTop();
  };

  const handleDetailsMultiToggle = (
    field: 'flags' | 'injuries' | 'concerns',
    val: string
  ) => {
    setDetailsDraft((prev) => {
      const next = new Set(prev[field]);
      if (next.has(val)) next.delete(val);
      else next.add(val);
      return { ...prev, [field]: [...next] };
    });
  };

  const handleSaveDetails = async () => {
    if (!submitted) {
      setStage('received');
      return;
    }

    const updatedSnapshot: SubmittedSnapshot = {
      ...submitted,
      detailsSaved: true,
      details: { ...detailsDraft },
    };

    setSubmitting(true);
    try {
      if (sessionToken && submitted.backendSynced) {
        try {
          await fetch(`/api/inquiries/${encodeURIComponent(submitted.id)}`, {
            method: 'PATCH',
            credentials: 'same-origin',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${sessionToken}`,
            },
            body: JSON.stringify({
              flags: detailsDraft.flags,
              zip: sanitizePlainText(detailsDraft.zip, 10),
              knowsInsurer: detailsDraft.knowsInsurer,
              insurer: sanitizePlainText(detailsDraft.insurer, 120),
              umuim: detailsDraft.umuim,
              offer: detailsDraft.offer,
              injuries: detailsDraft.injuries,
              mri: detailsDraft.mri,
              concerns: detailsDraft.concerns,
            }),
          });
        } catch {
          // Ignore network interruption and update client state
        }
      }

      await sendCaseReviewNotification({
        submissionType: 'Follow-up Details Update',
        referenceId: updatedSnapshot.id,
        submittedAt: updatedSnapshot.submittedAt,
        name: updatedSnapshot.name,
        phone: updatedSnapshot.phone,
        email: updatedSnapshot.email,
        role: getOptionLabel(ROLE_OPTIONS, updatedSnapshot.role),
        when: getOptionLabel(WHEN_OPTIONS, updatedSnapshot.when),
        state: updatedSnapshot.state,
        fault: getOptionLabel(FAULT_OPTIONS, updatedSnapshot.fault),
        care:
          updatedSnapshot.care.length > 0
            ? updatedSnapshot.care.map((c) => getOptionLabel(CARE_QUICK_OPTIONS, c)).join(', ')
            : 'Not specified',
        represented: getOptionLabel(REP3_OPTIONS, updatedSnapshot.represented),
        language: updatedSnapshot.spanish ? 'Español' : 'English',
        detailRows: buildDetailRows(updatedSnapshot),
        documentRows: buildAttachedDocRows(),
      });
    } finally {
      setSubmitting(false);
    }

    setSubmitted(updatedSnapshot);
    writeSessionJson(STORAGE_KEYS.last, updatedSnapshot);
    setStage('received');
    scrollStepTop();
    showToast('Thank you. Your details were added to your review.');
  };

  const handleDetailsNext = () => {
    if (detailStep >= detailIndices.length - 1) {
      void handleSaveDetails();
      return;
    }
    setDetailStep((s) => s + 1);
    scrollStepTop();
  };

  const handleDetailsBack = () => {
    if (detailStep === 0) {
      setStage('received');
      scrollStepTop();
      return;
    }
    setDetailStep((s) => s - 1);
    scrollStepTop();
  };

  const handleDocumentSelect = async (docType: string, files: FileList | null) => {
    if (!files || files.length === 0 || !submitted) return;

    const acceptedNames: string[] = [];
    for (const file of Array.from(files)) {
      if (/\.(dcm|dicom|zip|iso)$/i.test(file.name)) {
        showToast('Imaging files aren’t needed. The written MRI report is what helps first.');
        continue;
      }
      if (file.size > 25 * 1024 * 1024) {
        showToast(`${file.name} is larger than 25 MB. Try a photo or PDF of the page instead.`);
        continue;
      }

      const safeFileName = sanitizePlainText(file.name, 180) || 'document';
      if (sessionToken && submitted.backendSynced) {
        setUploadingDocType(docType);
        try {
          const res = await fetch(
            `/api/inquiries/${encodeURIComponent(submitted.id)}/documents`,
            {
              method: 'POST',
              credentials: 'same-origin',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${sessionToken}`,
              },
              body: JSON.stringify({
                docType,
                fileName: safeFileName,
                fileSize: file.size,
              }),
            }
          );
          if (!res.ok) {
            const data = (await res.json().catch(() => ({}))) as { error?: string };
            showToast(data.error || 'Unable to attach file. Please try again.');
            continue;
          }
        } catch {
          // Local record fallback
        } finally {
          setUploadingDocType(null);
        }
      }

      acceptedNames.push(safeFileName);
    }

    if (acceptedNames.length > 0) {
      setAttachedDocs((prev) => {
        const current = prev[docType] ?? [];
        const merged = [...current];
        for (const n of acceptedNames) {
          if (!merged.includes(n)) merged.push(n);
        }
        return { ...prev, [docType]: merged };
      });
    }
  };

  const buildDetailRows = (snap: SubmittedSnapshot) => {
    const d = snap.details;
    if (!d) return [];
    const rows: { label: string; value: string }[] = [];
    if (d.flags.length > 0) {
      rows.push({
        label: 'Accident Circumstances',
        value: d.flags.map((v) => getOptionLabel(FLAGS_OPTIONS, v)).join(', '),
      });
    }
    if (d.zip) rows.push({ label: 'Accident ZIP Code', value: d.zip });
    if (d.knowsInsurer) {
      rows.push({
        label: 'Other Driver’s Insurer',
        value:
          d.knowsInsurer === 'yes' && d.insurer
            ? `Yes — ${d.insurer}`
            : getOptionLabel(YN_OPTIONS, d.knowsInsurer),
      });
    }
    if (d.umuim) {
      rows.push({ label: 'UM / UIM Coverage', value: getOptionLabel(YNK_OPTIONS, d.umuim) });
    }
    if (d.offer) {
      rows.push({ label: 'Settlement Offer Made', value: getOptionLabel(YNS_OPTIONS, d.offer) });
    }
    if (d.injuries.length > 0) {
      rows.push({
        label: 'Injured Areas',
        value: d.injuries.map((v) => getOptionLabel(INJURY_OPTIONS, v)).join(', '),
      });
    }
    if (d.mri) {
      rows.push({ label: 'MRI Report', value: getOptionLabel(MRI_REPORT_OPTIONS, d.mri) });
    }
    if (d.concerns.length > 0) {
      rows.push({
        label: 'Areas for Second Opinion',
        value: d.concerns.map((v) => getOptionLabel(CONCERN_OPTIONS, v)).join(', '),
      });
    }
    return rows;
  };

  const buildAttachedDocRows = () =>
    DOC_TYPES.map((doc) => ({
      label: doc.label,
      files: attachedDocs[doc.value] ?? [],
    })).filter((entry) => entry.files.length > 0);

  const handleCopySummary = async () => {
    if (!submitted) return;
    const detailRows = buildDetailRows(submitted);
    const docRows = buildAttachedDocRows();
    const lines = [
      'Evaluate My Injury — Case Review Summary',
      `Reference: ${submitted.id}`,
      `Submitted: ${submitted.submittedAt}`,
      `Role: ${getOptionLabel(ROLE_OPTIONS, submitted.role)}`,
      `When: ${getOptionLabel(WHEN_OPTIONS, submitted.when)}`,
      `State: ${submitted.state || '—'}`,
      `Fault: ${getOptionLabel(FAULT_OPTIONS, submitted.fault)}`,
      `Care: ${
        submitted.care.length > 0
          ? submitted.care.map((c) => getOptionLabel(CARE_QUICK_OPTIONS, c)).join(', ')
          : 'Not specified'
      }`,
      `Represented: ${getOptionLabel(REP3_OPTIONS, submitted.represented)}`,
      `Language: ${submitted.spanish ? 'Español' : 'English'}`,
      `Contact: ${submitted.name} (${submitted.phone}${submitted.email ? ` · ${submitted.email}` : ''})`,
      ...detailRows.map((r) => `${r.label}: ${r.value}`),
      ...docRows.map((d) => `Document (${d.label}): ${d.files.join(', ')}`),
    ];

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadPdf = () => {
    if (!submitted) return;
    downloadCaseSummaryPdf({
      id: submitted.id,
      submittedAt: submitted.submittedAt,
      name: submitted.name,
      phone: submitted.phone,
      email: submitted.email,
      state: submitted.state,
      language: submitted.spanish ? 'Español' : 'English',
      role: getOptionLabel(ROLE_OPTIONS, submitted.role),
      when: getOptionLabel(WHEN_OPTIONS, submitted.when),
      fault: getOptionLabel(FAULT_OPTIONS, submitted.fault),
      represented: getOptionLabel(REP3_OPTIONS, submitted.represented),
      care:
        submitted.care.length > 0
          ? submitted.care.map((c) => getOptionLabel(CARE_QUICK_OPTIONS, c)).join(' · ')
          : 'Not specified',
      detailRows: buildDetailRows(submitted),
      documentRows: buildAttachedDocRows().map((doc) => ({
        label: doc.label,
        value: doc.files.join(', '),
      })),
    });
    showToast('1-page PDF summary downloaded.');
  };

  const isFlowStage = stage === 'main' || stage === 'details';
  const currentDetailKey = detailIndices[detailStep] ?? 0;

  return (
    <div
      ref={scrollContainerRef}
      data-case-review-dialog="true"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-review-funnel-title"
      className="fixed inset-0 h-[100dvh] z-50 bg-[#F5EFE4] text-[#1D1B18] overflow-y-auto flex flex-col print:static print:inset-auto print:h-auto print:bg-white print:block print:overflow-visible"
    >
      {/* Top sticky header bar */}
      <div className="sticky top-0 z-30 shrink-0 bg-[#F5EFE4]/96 backdrop-blur-sm border-b border-[#D8CDBA] print:hidden">
        <div className="max-w-[1240px] mx-auto px-3.5 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between h-11 sm:h-13">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 font-serif text-[15px] sm:text-lg font-semibold tracking-tight text-[#1D1B18] hover:opacity-80 transition-opacity cursor-pointer"
            >
              <BrandMark variant="light" size="sm" />
              <span>Evaluate My Injury</span>
            </button>

            <div className="flex items-center gap-2.5 sm:gap-3">
              {stage === 'main' && (
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#4B463F] hover:text-[#1D1B18] min-h-[38px] cursor-pointer"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              )}

              {stage === 'details' && (
                <button
                  type="button"
                  onClick={() => {
                    setStage('received');
                    scrollStepTop();
                  }}
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#4B463F] hover:text-[#1D1B18] min-h-[38px] cursor-pointer"
                >
                  <span>Skip for now</span>
                </button>
              )}

              {(stage === 'received' || stage === 'documents') && (
                <>
                  <a
                    href={SITE_PHONE_HREF}
                    className="text-xs sm:text-sm font-medium text-[#4B463F] hover:text-[#1D1B18] tabular-nums"
                  >
                    {SITE_PHONE_DISPLAY}
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close case review"
                    className="w-8 h-8 border border-[#D8CDBA] bg-[#FBF8F2] inline-flex items-center justify-center text-[#1D1B18] hover:border-[#1D1B18] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>

          {isFlowStage && (
            <div className="w-full h-[3px] bg-[#D8CDBA]/70 overflow-hidden mb-1 rounded-full" aria-hidden="true">
              <div
                className={`h-full bg-[#1D1B18] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${progressClass}`}
              />
            </div>
          )}
        </div>
      </div>

      {/* Stage 1 & Stage 2b Flow Body */}
      {isFlowStage && (
        <div className="flex-1 min-h-0 w-full max-w-[1240px] mx-auto px-3.5 sm:px-8 lg:px-10 pt-2.5 sm:pt-5 lg:pt-7 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:pb-8 flex flex-col print:hidden">
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16 items-stretch lg:items-start">
            {/* Desktop Left Editorial Aside */}
            <aside className="hidden lg:block sticky top-20 self-start">
              <h2 className="font-serif text-[1.7rem] leading-tight font-medium text-[#1D1B18]">
                {stage === 'main' ? 'A private case review.' : 'Help us review faster.'}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B463F]">
                {stage === 'main'
                  ? 'A few quick answers. There are no wrong ones, and “not sure” is always fine.'
                  : 'These are optional. Anything you add now saves a phone call later.'}
              </p>
              <div className="mt-5 pt-4 border-t border-[#D8CDBA] grid gap-2.5 text-[0.88rem] text-[#4B463F]">
                <span>{INTAKE_COMPLIANCE.free}</span>
                <span>Read by a person, never sent out automatically.</span>
                <span>We never contact your current attorney.</span>
                <span>{INTAKE_COMPLIANCE.noRelationship}</span>
              </div>
            </aside>

            {/* Right Interactive Step Panel */}
            <div className="max-w-[600px] w-full mx-auto lg:mx-0 flex-1 flex flex-col justify-between md:flex-none md:justify-start">
              <div aria-live="polite">
                {/* MAIN STAGE STEPS */}
                {stage === 'main' && mainStep === 0 && (
                  <div>
                    <p className="text-[11px] sm:text-xs font-medium text-[#4B463F] mb-1">
                      About a minute
                    </p>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      You were the…
                    </h1>
                    <p className="mt-1.5 text-[13px] sm:text-[15px] leading-snug text-[#4B463F]">
                      Let’s start simple.
                    </p>
                    <div className="mt-2.5">
                      <ChoiceList
                        options={ROLE_OPTIONS}
                        value={mainDraft.role}
                        onSelect={(val) => handleMainSingleTap('role', val)}
                      />
                    </div>
                  </div>
                )}

                {stage === 'main' && mainStep === 1 && (
                  <div>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      When and where did it happen?
                    </h1>

                    <fieldset className="mt-3.5 sm:mt-4 border-0 p-0">
                      <legend className="text-[13.5px] sm:text-sm font-medium text-[#1D1B18]">
                        When was the accident?
                      </legend>
                      <ChoiceList
                        options={WHEN_OPTIONS}
                        value={mainDraft.when}
                        cols={2}
                        compact
                        onSelect={(val) => {
                          const updated = { ...mainDraft, when: val };
                          setMainDraft(updated);
                          persistMain(updated, mainStep);
                          clearFieldError('when');
                        }}
                      />
                    </fieldset>

                    <div className="mt-3.5 sm:mt-4 grid gap-1.5">
                      <label htmlFor="f_state" className="text-[13.5px] sm:text-sm font-medium text-[#1D1B18]">
                        Which state?
                      </label>
                      <select
                        id="f_state"
                        value={mainDraft.state}
                        autoComplete="address-level1"
                        aria-invalid={invalidFields.includes('state') ? 'true' : undefined}
                        onChange={(e) => {
                          const updated = { ...mainDraft, state: e.target.value };
                          setMainDraft(updated);
                          persistMain(updated, mainStep);
                          clearFieldError('state');
                        }}
                        className={`w-full min-h-[44px] sm:min-h-[46px] px-3.5 py-2 rounded-[10px] border text-sm sm:text-base bg-[#FBF8F2] text-[#1D1B18] focus:outline-none focus:border-[#1D1B18] transition-colors ${
                          invalidFields.includes('state') ? 'border-[#8C2D19]' : 'border-[#D8CDBA]'
                        }`}
                      >
                        <option value="">Choose a state</option>
                        {US_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {stage === 'main' && mainStep === 2 && (
                  <div>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      Who appears to have caused it?
                    </h1>
                    <p className="mt-1.5 text-[13px] sm:text-[15px] leading-snug text-[#4B463F]">
                      Your best guess is fine. Fault is often unclear early on.
                    </p>
                    <div className="mt-2.5">
                      <ChoiceList
                        options={FAULT_OPTIONS}
                        value={mainDraft.fault}
                        onSelect={(val) => handleMainSingleTap('fault', val)}
                      />
                    </div>
                  </div>
                )}

                {stage === 'main' && mainStep === 3 && (
                  <div>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      What care have you had so far?
                    </h1>
                    <p className="mt-1.5 text-[13px] sm:text-[15px] leading-snug text-[#4B463F]">
                      Choose any that apply.
                    </p>
                    <div className="mt-2.5">
                      <ChoiceList
                        options={CARE_QUICK_OPTIONS}
                        value={mainDraft.care}
                        multi
                        cols={2}
                        spanLastFull
                        onSelect={handleMainCareToggle}
                      />
                    </div>
                  </div>
                )}

                {stage === 'main' && mainStep === 4 && (
                  <div>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      Do you have an attorney for this accident?
                    </h1>
                    <p className="mt-1.5 text-[13px] sm:text-[15px] leading-snug text-[#4B463F]">
                      Either answer is fine. We never contact your current attorney.
                    </p>
                    <div className="mt-2.5">
                      <ChoiceList
                        options={REP3_OPTIONS}
                        value={mainDraft.represented}
                        onSelect={(val) => handleMainSingleTap('represented', val)}
                      />
                    </div>
                  </div>
                )}

                {stage === 'main' && mainStep === 5 && (
                  <div>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      How can we reach you?
                    </h1>
                    <p className="mt-1 text-[12.5px] sm:text-sm leading-snug text-[#4B463F]">
                      A person on our team will read your information, and a participating attorney
                      who handles cases like yours may contact you.
                    </p>

                    <div className="mt-3 space-y-2.5">
                      <div className="grid gap-1">
                        <label htmlFor="f_name" className="text-[13px] sm:text-sm font-medium text-[#1D1B18]">
                          Your name
                        </label>
                        <input
                          id="f_name"
                          type="text"
                          autoComplete="name"
                          value={mainDraft.name}
                          aria-invalid={invalidFields.includes('name') ? 'true' : undefined}
                          onChange={(e) => {
                            const updated = { ...mainDraft, name: e.target.value };
                            setMainDraft(updated);
                            persistMain(updated, mainStep);
                            clearFieldError('name');
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleMainNext();
                            }
                          }}
                          className={`w-full min-h-[42px] sm:min-h-[44px] px-3.5 py-2 rounded-[10px] border text-sm sm:text-base bg-[#FBF8F2] text-[#1D1B18] focus:outline-none focus:border-[#1D1B18] ${
                            invalidFields.includes('name') ? 'border-[#8C2D19]' : 'border-[#D8CDBA]'
                          }`}
                        />
                      </div>

                      <div className="grid grid-cols-1 min-[350px]:grid-cols-2 gap-2 sm:gap-3">
                        <div className="grid gap-1">
                          <label htmlFor="f_phone" className="text-[12.5px] sm:text-sm font-medium text-[#1D1B18]">
                            Phone number
                          </label>
                          <input
                            id="f_phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel-national"
                            placeholder="(555) 555-5555"
                            value={mainDraft.phone}
                            aria-invalid={invalidFields.includes('phone') ? 'true' : undefined}
                            onChange={(e) => {
                              const formatted = formatPhoneInput(e.target.value);
                              const updated = { ...mainDraft, phone: formatted };
                              setMainDraft(updated);
                              persistMain(updated, mainStep);
                              clearFieldError('phone');
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleMainNext();
                              }
                            }}
                            className={`w-full min-h-[40px] sm:min-h-[46px] px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-[10px] border text-[13px] sm:text-base bg-[#FBF8F2] text-[#1D1B18] tabular-nums focus:outline-none focus:border-[#1D1B18] ${
                              invalidFields.includes('phone') ? 'border-[#8C2D19]' : 'border-[#D8CDBA]'
                            }`}
                          />
                        </div>

                        <div className="grid gap-1">
                          <label htmlFor="f_email" className="text-[12.5px] sm:text-sm font-medium text-[#1D1B18]">
                            Email <span className="font-normal text-[#4B463F]">(optional)</span>
                          </label>
                          <input
                            id="f_email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            value={mainDraft.email}
                            aria-invalid={invalidFields.includes('email') ? 'true' : undefined}
                            onChange={(e) => {
                              const updated = { ...mainDraft, email: e.target.value };
                              setMainDraft(updated);
                              persistMain(updated, mainStep);
                              clearFieldError('email');
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault();
                                handleMainNext();
                              }
                            }}
                            className={`w-full min-h-[40px] sm:min-h-[46px] px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-[10px] border text-[13px] sm:text-base bg-[#FBF8F2] text-[#1D1B18] focus:outline-none focus:border-[#1D1B18] ${
                              invalidFields.includes('email') ? 'border-[#8C2D19]' : 'border-[#D8CDBA]'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="pt-0.5 space-y-2">
                        <label className="grid grid-cols-[18px_1fr] gap-2.5 items-center text-[12.5px] sm:text-[13px] text-[#4B463F] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={mainDraft.spanish}
                            onChange={(e) => {
                              const updated = { ...mainDraft, spanish: e.target.checked };
                              setMainDraft(updated);
                              persistMain(updated, mainStep);
                            }}
                            className="w-4 h-4 accent-[#1D1B18]"
                          />
                          <span>Prefiero hablar en español.</span>
                        </label>

                        <label className="grid grid-cols-[18px_1fr] gap-2.5 items-start text-[11.5px] sm:text-xs leading-[1.35] text-[#4B463F] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={mainDraft.ack}
                            onChange={(e) => {
                              const updated = { ...mainDraft, ack: e.target.checked };
                              setMainDraft(updated);
                              persistMain(updated, mainStep);
                              clearFieldError('ack');
                            }}
                            className="w-4 h-4 mt-0.5 accent-[#1D1B18]"
                          />
                          <span>
                            {INTAKE_COMPLIANCE.acknowledgmentPrefix}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                onClose();
                                navigate('/privacy-policy');
                              }}
                              className="underline decoration-[#B08D57] underline-offset-4 text-[#1D1B18] hover:text-[#1E3530] cursor-pointer"
                            >
                              Privacy Policy
                            </button>{' '}
                            and{' '}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.preventDefault();
                                onClose();
                                navigate('/terms');
                              }}
                              className="underline decoration-[#B08D57] underline-offset-4 text-[#1D1B18] hover:text-[#1E3530] cursor-pointer"
                            >
                              Terms
                            </button>
                            .
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}

                {/* STAGE 2b DETAILS FOLLOW-UP STEPS */}
                {stage === 'details' && currentDetailKey === 0 && (
                  <div>
                    <p className="text-[11px] sm:text-xs font-medium text-[#4B463F] mb-1">
                      About two minutes, all optional
                    </p>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      A little more about the accident.
                    </h1>
                    <p className="mt-1.5 text-[13px] sm:text-[15px] leading-snug text-[#4B463F]">
                      Answer what you can. Skip anything you’re unsure of.
                    </p>

                    <fieldset className="mt-3.5 border-0 p-0">
                      <legend className="text-[13.5px] sm:text-sm font-medium text-[#1D1B18]">
                        Did any of these apply?
                      </legend>
                      <p className="text-xs text-[#4B463F] mt-0.5">Choose any that apply.</p>
                      <ChoiceList
                        options={FLAGS_OPTIONS}
                        value={detailsDraft.flags}
                        multi
                        cols={2}
                        spanLastFull
                        onSelect={(val) => handleDetailsMultiToggle('flags', val)}
                      />
                    </fieldset>

                    <div className="mt-3 grid gap-1">
                      <label htmlFor="f_zip" className="text-[13px] sm:text-sm font-medium text-[#1D1B18]">
                        ZIP code where it happened{' '}
                        <span className="font-normal text-[#4B463F]">(optional)</span>
                      </label>
                      <input
                        id="f_zip"
                        type="text"
                        inputMode="numeric"
                        maxLength={5}
                        value={detailsDraft.zip}
                        onChange={(e) =>
                          setDetailsDraft((prev) => ({
                            ...prev,
                            zip: e.target.value.replace(/\D/g, '').slice(0, 5),
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleDetailsNext();
                          }
                        }}
                        className="w-full min-h-[42px] sm:min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#D8CDBA] bg-[#FBF8F2] text-sm sm:text-base text-[#1D1B18] tabular-nums focus:outline-none focus:border-[#1D1B18]"
                      />
                    </div>
                  </div>
                )}

                {stage === 'details' && currentDetailKey === 1 && (
                  <div>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      Insurance, in plain terms.
                    </h1>
                    <p className="mt-1 text-[13px] sm:text-[15px] leading-snug text-[#4B463F]">
                      “I don’t know” is a perfectly good answer.
                    </p>

                    <fieldset className="mt-3 border-0 p-0">
                      <legend className="text-[13.5px] sm:text-sm font-medium text-[#1D1B18]">
                        Do you know the other driver’s insurance company?
                      </legend>
                      <ChoiceList
                        options={YN_OPTIONS}
                        value={detailsDraft.knowsInsurer}
                        cols={2}
                        compact
                        onSelect={(val) =>
                          setDetailsDraft((prev) => ({ ...prev, knowsInsurer: val }))
                        }
                      />
                    </fieldset>

                    {detailsDraft.knowsInsurer === 'yes' && (
                      <div className="mt-2.5 grid gap-1">
                        <label
                          htmlFor="f_insurer"
                          className="text-[13px] sm:text-sm font-medium text-[#1D1B18]"
                        >
                          Insurance company{' '}
                          <span className="font-normal text-[#4B463F]">(optional)</span>
                        </label>
                        <input
                          id="f_insurer"
                          type="text"
                          value={detailsDraft.insurer}
                          onChange={(e) =>
                            setDetailsDraft((prev) => ({ ...prev, insurer: e.target.value }))
                          }
                          className="w-full min-h-[42px] sm:min-h-[44px] px-3.5 py-2 rounded-[10px] border border-[#D8CDBA] bg-[#FBF8F2] text-sm sm:text-base text-[#1D1B18] focus:outline-none focus:border-[#1D1B18]"
                        />
                      </div>
                    )}

                    <fieldset className="mt-3 border-0 p-0">
                      <legend className="text-[13.5px] sm:text-sm font-medium text-[#1D1B18]">
                        Do you have uninsured or underinsured motorist coverage?
                      </legend>
                      <p className="text-[11.5px] sm:text-xs text-[#4B463F] mt-0.5 leading-snug">
                        Coverage on your own policy that can apply when the other driver has little
                        or no insurance.
                      </p>
                      <ChoiceList
                        options={YNK_OPTIONS}
                        value={detailsDraft.umuim}
                        cols={3}
                        compact
                        onSelect={(val) => setDetailsDraft((prev) => ({ ...prev, umuim: val }))}
                      />
                    </fieldset>

                    <fieldset className="mt-3 border-0 p-0">
                      <legend className="text-[13.5px] sm:text-sm font-medium text-[#1D1B18]">
                        Has anyone made a settlement offer?
                      </legend>
                      <ChoiceList
                        options={YNS_OPTIONS}
                        value={detailsDraft.offer}
                        cols={3}
                        compact
                        onSelect={(val) => setDetailsDraft((prev) => ({ ...prev, offer: val }))}
                      />
                    </fieldset>
                  </div>
                )}

                {stage === 'details' && currentDetailKey === 2 && (
                  <div>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      Where were you hurt?
                    </h1>
                    <p className="mt-1 text-[13px] sm:text-[15px] leading-snug text-[#4B463F]">
                      Choose every area that applies.
                    </p>
                    <div className="mt-2">
                      <ChoiceList
                        options={INJURY_OPTIONS}
                        value={detailsDraft.injuries}
                        multi
                        cols={2}
                        onSelect={(val) => handleDetailsMultiToggle('injuries', val)}
                      />
                    </div>

                    {submitted?.care.includes('mri') && (
                      <fieldset className="mt-3 border-0 p-0">
                        <legend className="text-[13.5px] sm:text-sm font-medium text-[#1D1B18]">
                          Do you have the MRI report?
                        </legend>
                        <ChoiceList
                          options={MRI_REPORT_OPTIONS}
                          value={detailsDraft.mri}
                          cols={2}
                          onSelect={(val) => setDetailsDraft((prev) => ({ ...prev, mri: val }))}
                        />
                      </fieldset>
                    )}
                  </div>
                )}

                {stage === 'details' && currentDetailKey === 3 && (
                  <div>
                    <h1
                      ref={titleRef}
                      id="case-review-funnel-title"
                      tabIndex={-1}
                      className="font-serif text-[clamp(1.45rem,4.5vw,2.35rem)] leading-[1.08] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                    >
                      What would you like another perspective on?
                    </h1>
                    <p className="mt-1 text-[13px] sm:text-[15px] leading-snug text-[#4B463F]">
                      Choose any that apply. We won’t contact your attorney.
                    </p>
                    <div className="mt-2">
                      <ChoiceList
                        options={CONCERN_OPTIONS}
                        value={detailsDraft.concerns}
                        multi
                        cols={2}
                        onSelect={(val) => handleDetailsMultiToggle('concerns', val)}
                      />
                    </div>
                  </div>
                )}

                {validationError && (
                  <p role="alert" className="mt-2.5 text-xs sm:text-sm font-medium text-[#8C2D19]">
                    {validationError}
                  </p>
                )}

                {stage === 'main' && mainStep === 5 && (
                  <p className="mt-2.5 flex items-start gap-2 text-[11.5px] sm:text-xs leading-snug text-[#4B463F] max-w-[38em]">
                    <Lock className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#B08D57]" />
                    <span>
                      Your information is kept private and used only to review your case. We don’t
                      sell it.
                    </span>
                  </p>
                )}
              </div>

              {/* Action Bar — Anchored cleanly at bottom on mobile, inline directly under form on tablet & desktop */}
              <div className="shrink-0 mt-3 pt-2.5 border-t border-[#D8CDBA] bg-[#F5EFE4] md:border-0 md:pt-5 md:mt-0 md:bg-transparent">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={stage === 'main' ? handleMainBack : handleDetailsBack}
                    className="min-h-[42px] sm:min-h-[46px] px-4 sm:px-5 border border-[#D8CDBA] bg-[#FBF8F2] text-sm font-medium text-[#1D1B18] hover:border-[#1D1B18] transition-colors cursor-pointer shrink-0 rounded-[10px]"
                  >
                    {stage === 'main'
                      ? mainStep === 0
                        ? 'Cancel'
                        : 'Back'
                      : detailStep === 0
                      ? 'Not now'
                      : 'Back'}
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={stage === 'main' ? handleMainNext : handleDetailsNext}
                    className="flex-1 md:flex-none md:min-w-[220px] min-h-[42px] sm:min-h-[46px] px-5 sm:px-6 bg-[#1D1B18] text-[#F5EFE4] text-sm font-medium hover:bg-[#1E3530] transition-colors cursor-pointer disabled:opacity-60 rounded-[10px]"
                  >
                    {stage === 'main'
                      ? mainStep >= 5
                        ? submitting
                          ? 'Submitting…'
                          : 'Submit for review'
                        : 'Continue'
                      : detailStep >= detailIndices.length - 1
                      ? submitting
                        ? 'Saving…'
                        : 'Save details'
                      : 'Continue'}
                  </button>
                </div>
                <p className="hidden md:block lg:hidden mt-3 text-xs text-[#4B463F]">
                  {INTAKE_COMPLIANCE.free} · We never contact your current attorney.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Stage 2: Confirmation / Received Screen */}
      {stage === 'received' && submitted && (
        <div className="flex-1 flex flex-col justify-between print:hidden">
          <section className="w-full max-w-[1240px] mx-auto px-3.5 sm:px-8 lg:px-10 pt-4 sm:pt-7 pb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-14 items-start">
              <div>
                <div className="w-10 h-10 rounded-full border border-[#B08D57] flex items-center justify-center mb-3">
                  <Check className="w-4.5 h-4.5 text-[#B08D57]" />
                </div>
                <h1
                  ref={titleRef}
                  id="case-review-funnel-title"
                  tabIndex={-1}
                  className="font-serif text-[clamp(1.6rem,4.2vw,2.65rem)] leading-[1.06] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
                >
                  We received your case information.
                </h1>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4B463F]">
                  {submitted.firstName ? `Thank you, ${submitted.firstName}. ` : ''}A participating
                  attorney in your area may review it and contact you.
                </p>
                <p className="mt-1.5 text-xs text-[#4B463F] tabular-nums">
                  Reference: <strong className="text-[#1D1B18]">{submitted.id}</strong>
                </p>

                {!submitted.detailsSaved && (
                  <div className="mt-4 p-4 sm:p-5 bg-[#ECE4D5] border border-[#D8CDBA] rounded-[12px]">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#1D1B18]">
                      Want a faster review?
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#4B463F]">
                      Answer a few optional questions about insurance and your injuries. It takes
                      about two minutes.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDetailStep(0);
                        setStage('details');
                        scrollStepTop();
                      }}
                      className="mt-3 inline-flex items-center justify-center min-h-[40px] sm:min-h-[44px] px-5 bg-[#1D1B18] text-[#F5EFE4] text-xs sm:text-sm font-medium hover:bg-[#1E3530] transition-colors cursor-pointer rounded-[10px]"
                    >
                      Add details
                    </button>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#D8CDBA] bg-[#FBF8F2] text-xs font-medium text-[#1D1B18] hover:border-[#1D1B18] transition-colors cursor-pointer rounded-[8px]"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#1E3530]" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Summary copied' : 'Copy summary'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-2 px-3.5 py-2 border border-[#1D1B18] bg-[#1D1B18] text-xs font-medium text-[#F5EFE4] hover:bg-[#1E3530] transition-colors cursor-pointer rounded-[8px]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download PDF</span>
                  </button>
                </div>

                {/* Submitted answers preview */}
                <div className="mt-4 p-3.5 sm:p-4 bg-[#FBF8F2] border border-[#D8CDBA] rounded-[12px]">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#B08D57] mb-2">
                    Your submitted details
                  </p>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11.5px] sm:text-xs">
                    <div>
                      <dt className="text-[#4B463F]">Name &amp; Contact</dt>
                      <dd className="font-medium text-[#1D1B18] mt-0.5 break-words">
                        {submitted.name} · {submitted.phone}
                        {submitted.email ? ` · ${submitted.email}` : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#4B463F]">Role &amp; Location</dt>
                      <dd className="font-medium text-[#1D1B18] mt-0.5">
                        {getOptionLabel(ROLE_OPTIONS, submitted.role)} · {submitted.state}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#4B463F]">When &amp; Fault</dt>
                      <dd className="font-medium text-[#1D1B18] mt-0.5">
                        {getOptionLabel(WHEN_OPTIONS, submitted.when)} ·{' '}
                        {getOptionLabel(FAULT_OPTIONS, submitted.fault)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#4B463F]">Care &amp; Attorney</dt>
                      <dd className="font-medium text-[#1D1B18] mt-0.5">
                        {submitted.care.length > 0
                          ? submitted.care.map((c) => getOptionLabel(CARE_QUICK_OPTIONS, c)).join(', ')
                          : 'None selected'}{' '}
                        · Attorney: {getOptionLabel(REP3_OPTIONS, submitted.represented)}
                      </dd>
                    </div>
                    {buildDetailRows(submitted).map((row) => (
                      <div key={row.label}>
                        <dt className="text-[#4B463F]">{row.label}</dt>
                        <dd className="font-medium text-[#1D1B18] mt-0.5">{row.value}</dd>
                      </div>
                    ))}
                    {buildAttachedDocRows().map((doc) => (
                      <div key={doc.label}>
                        <dt className="text-[#4B463F]">Document: {doc.label}</dt>
                        <dd className="font-medium text-[#1E3530] mt-0.5 break-words">
                          {doc.files.join(', ')}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-medium text-[#1D1B18] mb-2">
                  What happens next
                </h2>
                <ol className="divide-y divide-[#D8CDBA] border-t border-b border-[#D8CDBA]">
                  {WHAT_HAPPENS_NEXT.map((item, idx) => (
                    <li key={item.title} className="py-3 sm:py-3.5 flex gap-3">
                      <span className="font-serif text-lg sm:text-xl text-[#B08D57] tabular-nums shrink-0">
                        {idx + 1}.
                      </span>
                      <div>
                        <h3 className="font-serif text-base sm:text-lg font-medium text-[#1D1B18]">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-[#4B463F]">{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          <section className="w-full bg-[#ECE4D5] border-t border-[#D8CDBA] py-6 sm:py-8">
            <div className="max-w-[1240px] mx-auto px-3.5 sm:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-center">
              <div>
                <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-medium text-[#1D1B18]">
                  Have documents? Send them securely.
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#4B463F] max-w-lg">
                  Don’t have everything? That’s okay. Send what you have. You can always add more
                  later.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 md:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setStage('documents');
                    scrollStepTop();
                  }}
                  className="min-h-[42px] px-5 bg-[#1D1B18] text-[#F5EFE4] text-xs sm:text-sm font-medium hover:bg-[#1E3530] transition-colors cursor-pointer rounded-[10px]"
                >
                  Add documents
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] px-5 border border-[#D8CDBA] bg-[#FBF8F2] text-xs sm:text-sm font-medium text-[#1D1B18] hover:border-[#1D1B18] transition-colors cursor-pointer rounded-[10px]"
                >
                  I’ll do this later
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Stage 3: Document Upload Screen */}
      {stage === 'documents' && submitted && (
        <section className="flex-1 w-full max-w-[1240px] mx-auto px-3.5 sm:px-8 lg:px-10 pt-4 sm:pt-7 pb-6 print:hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 lg:gap-14 items-start">
            <div>
              <h1
                ref={titleRef}
                id="case-review-funnel-title"
                tabIndex={-1}
                className="font-serif text-[clamp(1.6rem,4.2vw,2.65rem)] leading-[1.06] font-normal tracking-tight text-[#1D1B18] focus:outline-none"
              >
                Send what you have.
              </h1>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#4B463F]">
                Don’t have everything? That’s okay. Send what you have. You can always add more
                later.
              </p>

              <p className="mt-3 flex items-start gap-2 text-xs sm:text-sm text-[#4B463F] max-w-md">
                <Lock className="w-4 h-4 mt-0.5 shrink-0 text-[#B08D57]" />
                <span>
                  Files are sent over an encrypted connection and stored with restricted access. We
                  never ask you to email medical records.
                </span>
              </p>

              <p className="mt-2.5 text-xs sm:text-sm text-[#4B463F] max-w-md">
                For MRI, the written report is what helps first. Imaging files aren’t needed now.
              </p>
            </div>

            <div>
              <ul className="border-t border-[#D8CDBA] divide-y divide-[#D8CDBA]">
                {DOC_TYPES.map((doc) => {
                  const files = attachedDocs[doc.value] ?? [];
                  const isUploading = uploadingDocType === doc.value;
                  return (
                    <li
                      key={doc.value}
                      className="py-2 sm:py-2.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-[0.95rem] font-medium text-[#1D1B18]">{doc.label}</div>
                        {(isUploading || files.length > 0) && (
                          <div className="mt-0.5 text-xs text-[#1E3530] break-words">
                            {isUploading ? 'Uploading…' : files.join(', ')}
                          </div>
                        )}
                      </div>

                      <label className="relative inline-flex items-center gap-1.5 min-h-[38px] px-3.5 border border-[#D8CDBA] bg-[#FBF8F2] text-xs sm:text-sm font-medium text-[#1D1B18] hover:border-[#1D1B18] transition-colors cursor-pointer shrink-0 rounded-[8px]">
                        <Upload className="w-3.5 h-3.5 text-[#B08D57]" />
                        <span>Add file</span>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png,.heic,.doc,.docx"
                          multiple
                          className="sr-only"
                          onChange={(e) => {
                            void handleDocumentSelect(doc.value, e.target.files);
                            e.target.value = '';
                          }}
                        />
                      </label>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const docRows = buildAttachedDocRows();
                    if (docRows.length > 0) {
                      void sendCaseReviewNotification({
                        submissionType: 'Document List Update',
                        referenceId: submitted.id,
                        submittedAt: submitted.submittedAt,
                        name: submitted.name,
                        phone: submitted.phone,
                        email: submitted.email,
                        role: getOptionLabel(ROLE_OPTIONS, submitted.role),
                        when: getOptionLabel(WHEN_OPTIONS, submitted.when),
                        state: submitted.state,
                        fault: getOptionLabel(FAULT_OPTIONS, submitted.fault),
                        care:
                          submitted.care.length > 0
                            ? submitted.care
                                .map((c) => getOptionLabel(CARE_QUICK_OPTIONS, c))
                                .join(', ')
                            : 'Not specified',
                        represented: getOptionLabel(REP3_OPTIONS, submitted.represented),
                        language: submitted.spanish ? 'Español' : 'English',
                        detailRows: buildDetailRows(submitted),
                        documentRows: docRows,
                      });
                    }
                    setStage('received');
                    scrollStepTop();
                    showToast('Thank you. Your documents were added.');
                  }}
                  className="min-h-[42px] px-6 bg-[#1D1B18] text-[#F5EFE4] text-xs sm:text-sm font-medium hover:bg-[#1E3530] transition-colors cursor-pointer rounded-[10px]"
                >
                  Done for now
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStage('received');
                    scrollStepTop();
                  }}
                  className="min-h-[42px] px-5 border border-[#D8CDBA] bg-[#FBF8F2] text-xs sm:text-sm font-medium text-[#1D1B18] hover:border-[#1D1B18] transition-colors cursor-pointer rounded-[10px]"
                >
                  Back to confirmation
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Single-Page Print Summary Sheet (hidden on screen, sole output on paper) */}
      {submitted && (
        <article className="hidden print:block bg-white text-[#1D1B18] max-w-[7.5in] mx-auto text-[11px] leading-[1.4]">
          {/* Print Header */}
          <header className="flex items-start justify-between pb-3 border-b-2 border-[#1D1B18]">
            <div className="flex items-center gap-2.5">
              <BrandMark variant="light" size="sm" />
              <div>
                <p className="font-serif text-[20px] font-semibold leading-none text-[#1D1B18]">
                  Evaluate My Injury
                </p>
                <p className="text-[10px] uppercase tracking-[0.08em] text-[#4B463F] mt-1">
                  Case Review Submission Summary
                </p>
              </div>
            </div>
            <div className="text-right tabular-nums">
              <p className="text-[11px] font-semibold text-[#1D1B18]">
                Reference: {submitted.id}
              </p>
              <p className="text-[10px] text-[#4B463F] mt-0.5">
                Submitted: {submitted.submittedAt}
              </p>
              <p className="text-[10px] text-[#4B463F] mt-0.5">{SITE_PHONE_DISPLAY}</p>
            </div>
          </header>

          {/* Section 1: Contact Information */}
          <section className="mt-3.5 pb-3 border-b border-[#D8CDBA] break-inside-avoid">
            <h2 className="font-serif text-[14px] font-semibold text-[#1D1B18] mb-2">
              Contact Information
            </h2>
            <dl className="grid grid-cols-3 gap-x-4 gap-y-2">
              <div>
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">Name</dt>
                <dd className="font-medium text-[#1D1B18] mt-0.5">{submitted.name}</dd>
              </div>
              <div>
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">Phone</dt>
                <dd className="font-medium text-[#1D1B18] tabular-nums mt-0.5">
                  {submitted.phone}
                </dd>
              </div>
              <div>
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">Email</dt>
                <dd className="font-medium text-[#1D1B18] mt-0.5">
                  {submitted.email || 'Not provided'}
                </dd>
              </div>
              <div>
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">State</dt>
                <dd className="font-medium text-[#1D1B18] mt-0.5">{submitted.state || '—'}</dd>
              </div>
              <div>
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">
                  Preferred Language
                </dt>
                <dd className="font-medium text-[#1D1B18] mt-0.5">
                  {submitted.spanish ? 'Español' : 'English'}
                </dd>
              </div>
            </dl>
          </section>

          {/* Section 2: Case Overview */}
          <section className="mt-3.5 pb-3 border-b border-[#D8CDBA] break-inside-avoid">
            <h2 className="font-serif text-[14px] font-semibold text-[#1D1B18] mb-2">
              Accident &amp; Care Overview
            </h2>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-2">
              <div>
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">
                  Your Role in the Accident
                </dt>
                <dd className="font-medium text-[#1D1B18] mt-0.5">
                  {getOptionLabel(ROLE_OPTIONS, submitted.role)}
                </dd>
              </div>
              <div>
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">
                  When It Happened
                </dt>
                <dd className="font-medium text-[#1D1B18] mt-0.5">
                  {getOptionLabel(WHEN_OPTIONS, submitted.when)}
                </dd>
              </div>
              <div>
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">
                  Apparent Fault
                </dt>
                <dd className="font-medium text-[#1D1B18] mt-0.5">
                  {getOptionLabel(FAULT_OPTIONS, submitted.fault)}
                </dd>
              </div>
              <div>
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">
                  Attorney Representation
                </dt>
                <dd className="font-medium text-[#1D1B18] mt-0.5">
                  {getOptionLabel(REP3_OPTIONS, submitted.represented)}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">
                  Medical Care So Far
                </dt>
                <dd className="font-medium text-[#1D1B18] mt-0.5">
                  {submitted.care.length > 0
                    ? submitted.care.map((c) => getOptionLabel(CARE_QUICK_OPTIONS, c)).join(' · ')
                    : 'Not specified'}
                </dd>
              </div>
            </dl>
          </section>

          {/* Section 3: Optional Follow-up Details */}
          {buildDetailRows(submitted).length > 0 && (
            <section className="mt-3.5 pb-3 border-b border-[#D8CDBA] break-inside-avoid">
              <h2 className="font-serif text-[14px] font-semibold text-[#1D1B18] mb-2">
                Additional Details Provided
              </h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-2">
                {buildDetailRows(submitted).map((row) => (
                  <div key={row.label}>
                    <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">
                      {row.label}
                    </dt>
                    <dd className="font-medium text-[#1D1B18] mt-0.5">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Section 4: Attached Documents */}
          {buildAttachedDocRows().length > 0 && (
            <section className="mt-3.5 pb-3 border-b border-[#D8CDBA] break-inside-avoid">
              <h2 className="font-serif text-[14px] font-semibold text-[#1D1B18] mb-2">
                Documents Attached
              </h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                {buildAttachedDocRows().map((doc) => (
                  <div key={doc.label}>
                    <dt className="text-[9.5px] uppercase tracking-wider text-[#4B463F]">
                      {doc.label}
                    </dt>
                    <dd className="font-medium text-[#1D1B18] mt-0.5">{doc.files.join(', ')}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Print Footer Notice */}
          <footer className="mt-3.5 pt-2 text-[9.5px] leading-snug text-[#4B463F]">
            <p className="font-medium text-[#1D1B18]">
              Personal Record — Free and private case review ({submitted.id})
            </p>
            <p className="mt-1">
              Evaluate My Injury is not a law firm and does not provide legal advice. Submitting
              information does not create an attorney-client relationship with us or with any
              attorney. Any independent participating attorney who contacts you will identify
              themselves first, and there is no obligation to hire anyone.
            </p>
          </footer>
        </article>
      )}

      {/* Floating Toast */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 -translate-x-1/2 bottom-24 lg:bottom-8 z-[60] bg-[#1D1B18] text-[#F5EFE4] px-5 py-3 rounded-[10px] text-sm shadow-lg max-w-[calc(100%-2.5rem)] print:hidden"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}
